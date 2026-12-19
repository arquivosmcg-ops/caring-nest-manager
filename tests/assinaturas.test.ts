import { execSync } from "node:child_process";
import { describe, expect, it } from "vitest";

function consulta(sql: string): string {
  const comando = sql.replace(/\s+/g, " ").trim();
  return execSync(`psql -At -c ${JSON.stringify(comando)}`, { encoding: "utf8" }).trim();
}

const atual = "public.registrar_assinatura(text,uuid,text,text,jsonb,text,jsonb)";
const antiga = "public.registrar_assinatura(text,uuid,text,text,jsonb,text)";

describe("Registro de assinaturas", () => {
  it("mantém apenas a versão atual, sem sobrecarga ambígua", () => {
    const resultado = consulta(`
      SELECT count(*)::text
      FROM pg_proc p
      JOIN pg_namespace n ON n.oid = p.pronamespace
      WHERE n.nspname = 'public' AND p.proname = 'registrar_assinatura'
    `);
    expect(resultado).toBe("1");
    expect(consulta(`SELECT to_regprocedure('${atual}') IS NOT NULL`)).toBe("t");
    expect(consulta(`SELECT to_regprocedure('${antiga}') IS NULL`)).toBe("t");
  });

  it("mantém o campo de certificado usado por ICP-Brasil e gov.br", () => {
    const resultado = consulta(`
      SELECT proargnames[7]::text
      FROM pg_proc
      WHERE oid = to_regprocedure('${atual}')
    `);
    expect(resultado).toBe("_certificado");
  });

  it("aceita os tipos de documento clínico enviados pelas telas", () => {
    const resultado = consulta(`
      SELECT pg_get_constraintdef(oid)
      FROM pg_constraint
      WHERE conrelid = 'public.assinaturas'::regclass
        AND conname = 'assinaturas_documento_tipo_check'
    `);
    for (const tipo of ["sae", "cuidado_diario", "turno", "prescricao_enfermagem_turno", "evolucao_multi", "conduta_medica", "receituario"]) {
      expect(resultado).toContain(`'${tipo}'::text`);
    }
  });

  it("restringe o turno da prescrição de enfermagem à enfermagem", () => {
    const resultado = consulta(`
      SELECT pg_get_functiondef(oid)
      FROM pg_proc
      WHERE oid = to_regprocedure('${atual}')
    `);
    expect(resultado).toContain("IN ('sae','cuidado_diario','turno','prescricao_enfermagem_turno')");
    expect(resultado).toContain("NOT IN ('enfermeiro','tecnico_enfermagem')");
  });

  it("permite execução pela equipe autenticada, mas não por visitantes", () => {
    const resultado = consulta(`
      SELECT has_function_privilege('authenticated', '${atual}', 'EXECUTE')::text
        || '|' || has_function_privilege('anon', '${atual}', 'EXECUTE')::text
    `);
    expect(resultado).toBe("true|false");
  });
});

describe("Assinatura em lote da prescrição de enfermagem", () => {
  const funcaoLote =
    "public.registrar_assinaturas_prescricao_enfermagem_lote(jsonb,text,text)";

  function definicaoLote(): string {
    return consulta(`
      SELECT pg_get_functiondef(oid)
      FROM pg_proc
      WHERE oid = to_regprocedure('${funcaoLote}')
    `);
  }

  it("permite execução pela equipe autenticada, mas não por visitantes", () => {
    const resultado = consulta(`
      SELECT has_function_privilege('authenticated', '${funcaoLote}', 'EXECUTE')::text
        || '|' || has_function_privilege('anon', '${funcaoLote}', 'EXECUTE')::text
    `);
    expect(resultado).toBe("true|false");
  });

  it("restringe o lote a enfermeiros e técnicos de enfermagem", () => {
    const definicao = definicaoLote();
    expect(definicao).toContain("categoria_assinatura IN ('enfermeiro', 'tecnico_enfermagem')");
  });

  it("exige aprovação e acesso clínico além da categoria de assinatura", () => {
    const definicao = definicaoLote();
    expect(definicao).toContain("private.is_staff(_uid)");
    expect(definicao).toContain("aprovado = true AND status_aprovacao = 'aprovado'");
  });

  it("serializa lotes simultâneos antes de verificar assinaturas existentes", () => {
    const definicao = definicaoLote();
    expect(definicao).toContain("pg_advisory_xact_lock");
    expect(definicao.indexOf("pg_advisory_xact_lock")).toBeLessThan(definicao.indexOf("FROM public.assinaturas"));
  });

  it("exige que todos os documentos tenham a mesma data e o mesmo turno", () => {
    const definicao = definicaoLote();
    expect(definicao).toContain(
      "Todos os documentos do lote devem ter a mesma data e o mesmo turno",
    );
  });

  it("exige cuidados salvos para cada residente do lote", () => {
    const definicao = definicaoLote();
    expect(definicao).toContain("FROM public.registros_cuidados");
    expect(definicao).toContain("Não há cuidados salvos para uma das residentes do lote");
  });

  it("não repete uma prescrição que já foi assinada", () => {
    const definicao = definicaoLote();
    expect(definicao).toContain("FROM public.assinaturas");
    expect(definicao).toContain("CONTINUE");
  });

  it("registra cada documento pela função individual, preservando sua auditoria", () => {
    const definicao = definicaoLote();
    expect(definicao).toContain("_id := public.registrar_assinatura(");
    expect(definicao).toContain("'prescricao_enfermagem_turno'");
  });
});
