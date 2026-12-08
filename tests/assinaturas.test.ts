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

  it("permite execução pela equipe autenticada, mas não por visitantes", () => {
    const resultado = consulta(`
      SELECT has_function_privilege('authenticated', '${atual}', 'EXECUTE')::text
        || '|' || has_function_privilege('anon', '${atual}', 'EXECUTE')::text
    `);
    expect(resultado).toBe("true|false");
  });
});
