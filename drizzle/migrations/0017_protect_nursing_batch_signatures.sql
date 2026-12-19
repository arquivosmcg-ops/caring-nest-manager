CREATE OR REPLACE FUNCTION public.registrar_assinaturas_prescricao_enfermagem_lote(_documentos jsonb, _pin text DEFAULT NULL, _metodo text DEFAULT 'pin')
RETURNS uuid[] LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'extensions' AS $function$
DECLARE
 _uid uuid := auth.uid(); _doc jsonb; _ref jsonb; _data_ref text; _turno_ref text; _id uuid;
 _ids uuid[] := ARRAY[]::uuid[];
BEGIN
 IF _uid IS NULL THEN RAISE EXCEPTION 'Sessão inválida'; END IF;
 IF NOT private.is_staff(_uid) OR NOT EXISTS (
   SELECT 1 FROM public.profiles WHERE id = _uid AND aprovado = true AND status_aprovacao = 'aprovado'
   AND categoria_assinatura IN ('enfermeiro', 'tecnico_enfermagem')
 ) THEN RAISE EXCEPTION 'Apenas a equipe aprovada de enfermagem pode assinar estes documentos'; END IF;
 IF _documentos IS NULL OR jsonb_typeof(_documentos) IS DISTINCT FROM 'array' THEN
   RAISE EXCEPTION 'O lote deve conter uma lista de documentos';
 END IF;
 IF jsonb_array_length(_documentos) = 0 OR jsonb_array_length(_documentos) > 100 THEN
   RAISE EXCEPTION 'O lote deve conter entre 1 e 100 documentos';
 END IF;
 FOR _doc IN SELECT value FROM jsonb_array_elements(_documentos) ORDER BY value->>'documento_id'
 LOOP
   _ref := _doc->'documento_ref';
   IF jsonb_typeof(_doc) IS DISTINCT FROM 'object' OR jsonb_typeof(_ref) IS DISTINCT FROM 'object'
     OR COALESCE(_doc->>'documento_id','') = '' OR COALESCE(_doc->>'hash','') = ''
     OR COALESCE(_ref->>'residente_id','') = '' OR COALESCE(_ref->>'data','') = ''
     OR COALESCE(_ref->>'turno','') NOT IN ('manha','tarde','noite')
   THEN RAISE EXCEPTION 'Documento do lote inválido'; END IF;
   IF (_doc->>'documento_id')::uuid <> (_ref->>'residente_id')::uuid THEN
     RAISE EXCEPTION 'Residente divergente no documento do lote';
   END IF;
   IF _data_ref IS NULL THEN _data_ref := _ref->>'data'; _turno_ref := _ref->>'turno';
   ELSIF _data_ref <> _ref->>'data' OR _turno_ref <> _ref->>'turno' THEN
     RAISE EXCEPTION 'Todos os documentos do lote devem ter a mesma data e o mesmo turno';
   END IF;
   PERFORM pg_advisory_xact_lock(hashtextextended('assinatura-lote-enfermagem:' || (_doc->>'documento_id') || ':' || (_ref->>'data') || ':' || (_ref->>'turno'), 0));
   IF NOT EXISTS (SELECT 1 FROM public.residentes WHERE id = (_doc->>'documento_id')::uuid AND ativo) THEN
     RAISE EXCEPTION 'Residente não disponível para assinatura em lote';
   END IF;
   PERFORM 1 FROM public.registros_cuidados r WHERE r.residente_id = (_doc->>'documento_id')::uuid
     AND r.data = (_ref->>'data')::date AND r.turno = (_ref->>'turno')::public.shift FOR UPDATE;
   IF NOT FOUND THEN RAISE EXCEPTION 'Não há cuidados salvos para uma das residentes do lote'; END IF;
   IF EXISTS (SELECT 1 FROM public.assinaturas a WHERE a.documento_tipo = 'prescricao_enfermagem_turno'
     AND a.documento_id = (_doc->>'documento_id')::uuid AND a.documento_ref->>'data' = _ref->>'data'
     AND a.documento_ref->>'turno' = _ref->>'turno') THEN CONTINUE; END IF;
   _id := public.registrar_assinatura('prescricao_enfermagem_turno', (_doc->>'documento_id')::uuid,
      _doc->>'hash', _pin, _ref, _metodo, _doc->'certificado');
   _ids := array_append(_ids, _id);
 END LOOP;
 RETURN _ids;
END;
$function$;
REVOKE ALL ON FUNCTION public.registrar_assinaturas_prescricao_enfermagem_lote(jsonb,text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.registrar_assinaturas_prescricao_enfermagem_lote(jsonb,text,text) TO authenticated, service_role;
NOTIFY pgrst, 'reload schema';