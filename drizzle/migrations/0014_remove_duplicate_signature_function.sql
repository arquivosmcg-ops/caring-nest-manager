DO $$
BEGIN
  IF to_regprocedure('public.registrar_assinatura(text,uuid,text,text,jsonb,text,jsonb)') IS NULL THEN
    RAISE EXCEPTION 'A versão atual de registrar_assinatura precisa existir antes de remover a versão antiga';
  END IF;
END
$$;

DROP FUNCTION public.registrar_assinatura(text, uuid, text, text, jsonb, text);

REVOKE ALL ON FUNCTION public.registrar_assinatura(text, uuid, text, text, jsonb, text, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.registrar_assinatura(text, uuid, text, text, jsonb, text, jsonb) TO authenticated, service_role;

NOTIFY pgrst, 'reload schema';