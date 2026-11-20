-- Migración: Aislamiento multi-tenant en actas (Distritos y Grupos)
-- 1. Agregar grupo_id a tabla actas
ALTER TABLE public.actas 
ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_actas_grupo_id ON public.actas(grupo_id);

-- 2. Backfill para actas existentes basadas en el creador
UPDATE public.actas a
SET grupo_id = p.grupo_id
FROM public.perfiles p
WHERE a.ingresado_por = p.id
  AND a.grupo_id IS NULL
  AND a.tipo NOT IN ('Consejo de Distrito', 'Asamblea de Distrito')
  AND p.grupo_id IS NOT NULL;

-- 3. Nueva función de visibilidad multi-tenant con aislamiento estricto
CREATE OR REPLACE FUNCTION public.puede_ver_acta_v2(acta_id_param uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_user_id UUID := auth.uid();
  v_rol_id int;
  v_unidad_id int;
  v_user_grupo_id uuid;
  v_cargo_grupo text;
  v_es_equipo_distrital boolean;
  v_acta record;
  v_asistencia text;
  v_es_participante boolean;
BEGIN
  -- Si no hay usuario autenticado, denegar
  IF v_user_id IS NULL THEN RETURN FALSE; END IF;

  -- Obtener datos del usuario
  SELECT rol_id, unidad_id, grupo_id, cargo_grupo, COALESCE(es_equipo_distrital, false)
  INTO v_rol_id, v_unidad_id, v_user_grupo_id, v_cargo_grupo, v_es_equipo_distrital 
  FROM perfiles 
  WHERE id = v_user_id;
  
  -- Obtener datos del acta
  SELECT * INTO v_acta FROM actas WHERE id = acta_id_param;
  IF NOT FOUND THEN RETURN FALSE; END IF;

  -- 1. El autor / creador siempre ve su acta (para que INSERT ... RETURNING funcione)
  IF v_acta.ingresado_por = v_user_id THEN RETURN TRUE; END IF;

  -- 2. Administrador del sistema (rol_id = 1) ve todo
  IF v_rol_id = 1 THEN RETURN TRUE; END IF;

  -- 3. Obtener asistencia del usuario en esta acta si fue convocado
  SELECT asistencia INTO v_asistencia 
  FROM acta_participantes 
  WHERE acta_id = acta_id_param AND perfil_id = v_user_id;

  v_es_participante := (v_asistencia IS NOT NULL AND v_asistencia != 'No Invitado');

  -- ==========================================================
  -- CASO A: ACTA DE DISTRITO (grupo_id IS NULL o tipo distrital)
  -- ==========================================================
  IF v_acta.grupo_id IS NULL OR v_acta.tipo IN ('Consejo de Distrito', 'Asamblea de Distrito') THEN
    -- Confidencial: Solo quienes estuvieron Presente o Remoto
    IF v_acta.confidencialidad = 'Confidencial' THEN
      RETURN v_asistencia IN ('Presente', 'Remoto');
    END IF;

    -- Restringida: Solo participantes convocados (Presente, Remoto, Ausente, Justificado)
    IF v_acta.confidencialidad = 'Restringida' THEN
      RETURN v_es_participante;
    END IF;

    -- Pública: Visible para todos
    IF v_acta.confidencialidad = 'Pública' THEN
      RETURN TRUE;
    END IF;

    -- Pública Interna: Dirigentes/guiadoras (roles 2 y 3), directivos, equipo distrital o participantes de cualquier grupo
    IF v_acta.confidencialidad = 'Pública Interna' THEN
      RETURN v_es_participante 
             OR v_rol_id IN (2, 3) 
             OR v_es_equipo_distrital 
             OR v_cargo_grupo IN ('responsable_grupo', 'asistente_grupo');
    END IF;

    RETURN FALSE;
  END IF;

  -- ==========================================================
  -- CASO B: ACTA DE GRUPO (v_acta.grupo_id IS NOT NULL)
  -- ==========================================================
  -- AISLAMIENTO ESTRICTO: Si el usuario NO pertenece al mismo grupo
  IF v_user_grupo_id IS NULL OR v_user_grupo_id != v_acta.grupo_id THEN
    -- Solo si fue convocado formalmente como participante externo
    IF v_es_participante THEN
      IF v_acta.confidencialidad = 'Confidencial' THEN
        RETURN v_asistencia IN ('Presente', 'Remoto');
      ELSE
        RETURN TRUE;
      END IF;
    END IF;
    -- Si no es de este grupo y no es participante: BLOQUEADO
    RETURN FALSE;
  END IF;

  -- Si es del MISMO grupo, aplican las reglas scouts:
  IF v_acta.confidencialidad = 'Pública' THEN
    RETURN TRUE;
  END IF;

  IF v_acta.confidencialidad = 'Confidencial' THEN
    RETURN v_asistencia IN ('Presente', 'Remoto');
  END IF;

  IF v_acta.confidencialidad = 'Restringida' THEN
    RETURN v_es_participante;
  END IF;

  IF v_acta.confidencialidad = 'Pública Interna' THEN
    CASE v_acta.tipo
      WHEN 'Consejo de Unidad' THEN
        RETURN v_unidad_id = v_acta.unidad_id OR v_rol_id IN (2, 3);
      WHEN 'Reunión de Sábado' THEN
        RETURN v_rol_id IN (2, 3);
      WHEN 'Comité de Padres' THEN
        RETURN v_rol_id IN (2, 3, 4, 5, 6, 7);
      WHEN 'Reunión de Apoderados' THEN
        RETURN v_rol_id IN (2, 3, 4, 5, 6, 7, 8);
      WHEN 'Consejo de Grupo' THEN
        RETURN TRUE; -- Visible para todos los miembros del mismo grupo
      ELSE
        RETURN FALSE;
    END CASE;
  END IF;

  RETURN FALSE;
END;
$function$;
