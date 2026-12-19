-- Run with a privileged test connection, substituting test_user_id with a temporary
-- approved nurse's UUID. Everything is rolled back, including successful signatures.
-- psql -v test_user_id=<temporary nurse UUID> -f tests/assinaturas-lote.integration.sql
BEGIN;
SELECT set_config('request.jwt.claims', json_build_object('sub', :'test_user_id', 'role', 'authenticated')::text, true);
DO $test$
DECLARE
  u uuid := auth.uid();
  residentes uuid[];
  cuidado uuid;
  docs jsonb;
  ids uuid[];
  falhou boolean := false;
  n integer;
  dia date := '2099-01-15';
BEGIN
  SELECT array_agg(id ORDER BY id) INTO residentes
  FROM (SELECT id FROM public.residentes WHERE ativo ORDER BY id LIMIT 2) r;
  SELECT id INTO cuidado FROM public.plano_cuidados
  WHERE ativo AND residente_id IS NULL AND 'manha' = ANY(turnos_aplicaveis)
  ORDER BY numero LIMIT 1;
  IF cardinality(residentes) <> 2 OR cuidado IS NULL THEN
    RAISE EXCEPTION 'Test requires two active residents and a morning care plan';
  END IF;
  PERFORM public.definir_pin_assinatura('1234');
  docs := jsonb_build_array(
    jsonb_build_object('documento_id',residentes[1],'hash',repeat('a',64),'documento_ref',
      jsonb_build_object('residente_id',residentes[1],'data',dia,'turno','manha')),
    jsonb_build_object('documento_id',residentes[2],'hash',repeat('b',64),'documento_ref',
      jsonb_build_object('residente_id',residentes[2],'data',dia,'turno','manha')));
  INSERT INTO public.registros_cuidados(residente_id,cuidado_id,data,turno,responsavel_id)
  VALUES(residentes[1],cuidado,dia,'manha',u);
  BEGIN
    PERFORM public.registrar_assinaturas_prescricao_enfermagem_lote(docs,'1234','pin');
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM <> 'Não há cuidados salvos para uma das residentes do lote' THEN RAISE; END IF;
    falhou := true;
  END;
  IF NOT falhou THEN RAISE EXCEPTION 'Incomplete batch was not rejected'; END IF;
  SELECT count(*) INTO n FROM public.assinaturas
  WHERE usuario_id=u AND documento_ref->>'data'=dia::text;
  IF n <> 0 THEN RAISE EXCEPTION 'Partial signature persisted'; END IF;
  INSERT INTO public.registros_cuidados(residente_id,cuidado_id,data,turno,responsavel_id)
  VALUES(residentes[2],cuidado,dia,'manha',u);
  ids := public.registrar_assinaturas_prescricao_enfermagem_lote(docs,'1234','pin');
  IF cardinality(ids) <> 2 THEN RAISE EXCEPTION 'Expected two signatures'; END IF;
  SELECT count(*) INTO n FROM public.assinaturas WHERE id=ANY(ids) AND usuario_id=u AND metodo='pin';
  IF n <> 2 THEN RAISE EXCEPTION 'Individual authorship not preserved'; END IF;
  SELECT count(*) INTO n FROM public.auditoria_prontuario
  WHERE user_id=u AND entidade='prescricao_enfermagem_turno' AND detalhes->'ref'->>'data'=dia::text;
  IF n <> 2 THEN RAISE EXCEPTION 'Expected two audit entries'; END IF;
  ids := public.registrar_assinaturas_prescricao_enfermagem_lote(docs,'1234','pin');
  IF cardinality(ids) <> 0 THEN RAISE EXCEPTION 'Retry duplicated signatures'; END IF;
  falhou := false;
  BEGIN
    PERFORM public.registrar_assinaturas_prescricao_enfermagem_lote(
      jsonb_set(docs,'{1,documento_ref,turno}','"tarde"'),'1234','pin');
  EXCEPTION WHEN OTHERS THEN
    IF SQLERRM <> 'Todos os documentos do lote devem ter a mesma data e o mesmo turno' THEN RAISE; END IF;
    falhou := true;
  END;
  IF NOT falhou THEN RAISE EXCEPTION 'Mixed shifts were not rejected'; END IF;
END;
$test$;
ROLLBACK;