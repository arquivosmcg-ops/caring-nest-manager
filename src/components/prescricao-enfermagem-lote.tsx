import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Files, Loader2, PenLine } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { hashDocumento } from "@/lib/assinatura";
import {
  TURNO_LABEL,
  TURNOS,
  type CuidadoPlano,
  type RegistroCuidado,
  type Turno,
} from "@/lib/prescricao-enfermagem";
import {
  AssinaturaDialog,
  type CredencialAssinatura,
} from "@/components/assinatura-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ResidenteResumo = {
  id: string;
  nome_completo: string;
};

type DocumentoLote = {
  residenteId: string;
  nomeResidente: string;
  quantidade: number;
  conteudo: {
    tipo: "prescricao_enfermagem_turno";
    residente_id: string;
    data: string;
    turno: Turno;
    cuidados: Array<{
      numero: number;
      descricao: string;
      observacao: string | null;
    }>;
  };
};

export function AssinaturaLotePrescricaoEnfermagem({
  residentes,
  data,
  turno,
  onDataChange,
  onTurnoChange,
}: {
  residentes: ResidenteResumo[];
  data: string;
  turno: Turno;
  onDataChange: (data: string) => void;
  onTurnoChange: (turno: Turno) => void;
}) {
  const qc = useQueryClient();
  const [aberto, setAberto] = useState(false);
  const [assinaturaAberta, setAssinaturaAberta] = useState(false);
  const [loteConfirmado, setLoteConfirmado] = useState<DocumentoLote[]>([]);

  const registros = useQuery({
    queryKey: ["lote-presc-enf-registros", data, turno],
    enabled: aberto,
    queryFn: async () => {
      const todos: RegistroCuidado[] = [];
      for (;;) {
        const { data: rows, error } = await supabase
          .from("registros_cuidados").select("*").eq("data", data).eq("turno", turno)
          .order("id").range(todos.length, todos.length + 199);
        if (error) throw error;
        if (!rows?.length) break;
        todos.push(...(rows as unknown as RegistroCuidado[]));
      }
      return todos;
    },
  });

  const planos = useQuery({
    queryKey: ["lote-presc-enf-planos"],
    enabled: aberto,
    queryFn: async () => {
      const todos: CuidadoPlano[] = [];
      for (;;) {
        const { data: rows, error } = await supabase
          .from("plano_cuidados").select("*").eq("ativo", true)
          .order("numero").order("id").range(todos.length, todos.length + 199);
        if (error) throw error;
        if (!rows?.length) break;
        todos.push(...(rows as unknown as CuidadoPlano[]));
      }
      return todos;
    },
  });

  const assinaturas = useQuery({
    queryKey: ["lote-presc-enf-assinaturas", data, turno],
    enabled: aberto,
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from("assinaturas")
        .select("documento_id, documento_ref")
        .eq("documento_tipo", "prescricao_enfermagem_turno")
        .contains("documento_ref", { data, turno });
      if (error) throw error;
      return rows ?? [];
    },
  });

  const documentos = useMemo<DocumentoLote[]>(() => {
    const nomes = new Map(residentes.map((r) => [r.id, r.nome_completo]));
    const planosData = planos.data ?? [];
    const assinadas = new Set((assinaturas.data ?? []).map((a) => a.documento_id));
    const grupos = new Map<string, RegistroCuidado[]>();

    for (const registro of registros.data ?? []) {
      if (!nomes.has(registro.residente_id) || assinadas.has(registro.residente_id)) continue;
      const grupo = grupos.get(registro.residente_id) ?? [];
      grupo.push(registro);
      grupos.set(registro.residente_id, grupo);
    }

    return [...grupos.entries()]
      .map(([residenteId, registrosResidente]) => {
        const proprios = planosData.filter((c) => c.residente_id === residenteId);
        const plano = (proprios.length > 0
          ? proprios
          : planosData.filter((c) => c.residente_id === null)
        ).filter((c) => c.turnos_aplicaveis.includes(turno));
        const porId = new Map(planosData.map((c) => [c.id, c]));
        const cuidados = registrosResidente
          .map((registro) => ({ registro, cuidado: porId.get(registro.cuidado_id) }))
          .filter((item) => item.cuidado && plano.some((c) => c.id === item.cuidado?.id))
          .sort((a, b) => (a.cuidado?.numero ?? 0) - (b.cuidado?.numero ?? 0))
          .map(({ registro, cuidado }) => ({
            numero: cuidado!.numero,
            descricao: cuidado!.descricao,
            observacao: registro.observacao?.trim() || null,
          }));

        return {
          residenteId,
          nomeResidente: nomes.get(residenteId)!,
          quantidade: cuidados.length,
          conteudo: {
            tipo: "prescricao_enfermagem_turno" as const,
            residente_id: residenteId,
            data,
            turno,
            cuidados,
          },
        };
      })
      .filter((documento) => documento.quantidade > 0)
      .sort((a, b) => a.nomeResidente.localeCompare(b.nomeResidente, "pt-BR"));
  }, [assinaturas.data, data, planos.data, registros.data, residentes, turno]);

  const assinarLote = useMutation({
    mutationFn: async (cred: CredencialAssinatura) => {
      const itens = [];
      for (const documento of loteConfirmado) {
        const hash = await hashDocumento(documento.conteudo);
        const certificado = cred.assinarCertificado
          ? await cred.assinarCertificado(hash)
          : null;
        itens.push({
          documento_id: documento.residenteId,
          hash,
          documento_ref: { residente_id: documento.residenteId, data: documento.conteudo.data, turno: documento.conteudo.turno },
          certificado,
        });
      }

      const { data: ids, error } = await supabase.rpc(
        "registrar_assinaturas_prescricao_enfermagem_lote",
        {
          _documentos: itens,
          _pin: cred.pin ?? "",
          _metodo: cred.metodo,
        },
      );
      if (error) throw error;
      return ids?.length ?? 0;
    },
    onSuccess: async (quantidade) => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["assinaturas-presc-enf"] }),
        qc.invalidateQueries({ queryKey: ["lote-presc-enf-assinaturas"] }),
      ]);
      if (quantidade > 0) {
        toast.success(
          `${quantidade} ${quantidade === 1 ? "documento assinado" : "documentos assinados"} com sucesso`,
        );
      } else {
        toast.info("Os documentos deste turno já haviam sido assinados");
      }
      setAberto(false);
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const carregando = registros.isFetching || planos.isFetching || assinaturas.isFetching;
  const erro = registros.error || planos.error || assinaturas.error;

  return (
    <>
      <Button variant="outline" onClick={() => setAberto(true)}>
        <Files className="size-4 mr-1" /> Assinar turno em lote
      </Button>

      <Dialog open={aberto} onOpenChange={setAberto}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Assinar prescrições do turno em lote</DialogTitle>
            <DialogDescription>
              Reúne todas as residentes com cuidados salvos e ainda não assinados. Cada prescrição
              terá sua própria assinatura e auditoria.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-muted/30 p-3">
            <div>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Data
              </p>
              <Input
                aria-label="Data do lote"
                type="date"
                value={data}
                onChange={(event) => onDataChange(event.target.value)}
                className="w-44"
              />
            </div>
            <div>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Turno
              </p>
              <div className="flex gap-1.5">
                {TURNOS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onTurnoChange(item)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                      turno === item
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {TURNO_LABEL[item]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {carregando ? (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" /> Buscando prescrições pendentes…
            </div>
          ) : erro ? (
            <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
              Não foi possível carregar o lote: {(erro as Error).message}
            </p>
          ) : documentos.length === 0 ? (
            <div className="rounded-lg border border-border bg-muted/30 p-6 text-center">
              <CheckCircle2 className="mx-auto size-7 text-muted-foreground" />
              <p className="mt-2 text-sm font-semibold">Nenhuma prescrição pendente neste turno</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Só entram no lote os cuidados já salvos. Prescrições já assinadas não são repetidas.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">
                  {documentos.length} {documentos.length === 1 ? "residente" : "residentes"} para
                  assinar
                </p>
                <p className="text-xs text-muted-foreground">
                  {documentos.reduce((total, documento) => total + documento.quantidade, 0)} cuidados
                  registrados
                </p>
              </div>
              <div className="max-h-72 space-y-2 overflow-y-auto rounded-lg border border-border p-2">
                {documentos.map((documento) => (
                  <div
                    key={documento.residenteId}
                    className="flex items-center justify-between gap-3 rounded-md bg-muted/30 px-3 py-2"
                  >
                    <p className="text-sm font-medium">{documento.nomeResidente}</p>
                    <p className="shrink-0 text-xs text-muted-foreground">
                      {documento.quantidade} {documento.quantidade === 1 ? "cuidado" : "cuidados"}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                Confira a lista. Na próxima etapa, uma única confirmação de identidade assinará
                todos os documentos; se houver falha, o lote não será salvo pela metade.
              </p>
              <div className="flex justify-end">
                <Button
                  onClick={() => {
                    setLoteConfirmado(documentos);
                    setAberto(false);
                    setAssinaturaAberta(true);
                  }}
                  disabled={assinarLote.isPending}
                >
                  <PenLine className="size-4 mr-1" />
                  {assinarLote.isPending
                    ? "Assinando…"
                    : `Assinar ${documentos.length} ${documentos.length === 1 ? "documento" : "documentos"}`}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AssinaturaDialog
        open={assinaturaAberta}
        onOpenChange={setAssinaturaAberta}
        titulo={`Assinar ${loteConfirmado.length} ${loteConfirmado.length === 1 ? "documento" : "documentos"}`}
        descricao={`Confirme sua identidade para assinar todas as prescrições de ${new Date(`${data}T00:00:00`).toLocaleDateString("pt-BR")} — ${TURNO_LABEL[turno]}.`}
        onConfirmar={async (cred) => {
          await assinarLote.mutateAsync(cred);
        }}
      />
    </>
  );
}
