CREATE FUNCTION private.limpar_implantacao_20261222() RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path='' AS $fn$
DECLARE tabelas text;
BEGIN
SELECT string_agg(format('public.%I',c.relname),', ' ORDER BY c.relname) INTO tabelas FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relkind='r' AND c.relname NOT IN ('admin_config','categorias_profissionais');
EXECUTE 'TRUNCATE TABLE ' || tabelas;
INSERT INTO public.config_evolucao(id) VALUES(true);
INSERT INTO public.config_fraldas(id) VALUES(true);
INSERT INTO public.config_visitas(id) VALUES(true);
INSERT INTO public.escala_config(id) VALUES(true);
INSERT INTO public.financeiro_config(id) VALUES(true);
DELETE FROM public.financeiro_auditoria WHERE id IS NOT NULL;
DELETE FROM auth.users WHERE id IS NOT NULL;
END
$fn$;
REVOKE ALL ON FUNCTION private.limpar_implantacao_20261222() FROM PUBLIC, anon, authenticated, service_role;