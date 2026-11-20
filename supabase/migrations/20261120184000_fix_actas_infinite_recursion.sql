-- ==============================================================================
-- Migración: Corrección de recursión infinita en políticas RLS de actas
-- Problema: Las políticas heredadas "visibility" en acta_participantes, acta_acuerdos,
--           acta_temas y acta_firmas hacían (acta_id IN (SELECT actas.id FROM actas)),
--           y al actualizar actas se evaluaba un subquery sobre acta_participantes.
--           Esto generaba un ciclo de recursión mutua: actas -> acta_participantes -> actas.
-- Solución:
--   1. Eliminar las políticas heredadas "visibility" de las 4 tablas hijas.
--   2. Crear la función SECURITY DEFINER public.es_tomador_de_notas para consultar
--      acta_participantes sin disparar evaluaciones recursivas de RLS.
--   3. Actualizar la política UPDATE de actas utilizando la función helper.
-- ==============================================================================

BEGIN;

-- 1. Eliminar políticas redundantes y circulares en las tablas hijas
DROP POLICY IF EXISTS "Participantes visibility" ON public.acta_participantes;
DROP POLICY IF EXISTS "Acuerdos visibility" ON public.acta_acuerdos;
DROP POLICY IF EXISTS "Temas visibility" ON public.acta_temas;
DROP POLICY IF EXISTS "Firmas visibility" ON public.acta_firmas;

-- 2. Crear función helper SECURITY DEFINER para verificar rol Tomador de Notas
CREATE OR REPLACE FUNCTION public.es_tomador_de_notas(p_acta_id uuid, p_user_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.acta_participantes 
    WHERE acta_id = p_acta_id 
      AND perfil_id = p_user_id 
      AND rol_en_reunion = 'Tomador de Notas'
  );
$$;

-- 3. Actualizar Actas update policy v2 usando la función helper
DROP POLICY IF EXISTS "Actas update policy v2" ON public.actas;

CREATE POLICY "Actas update policy v2" ON public.actas
FOR UPDATE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR ingresado_por = auth.uid()
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM public.perfiles WHERE perfiles.id = auth.uid()))
      OR (grupo_id IS NOT NULL AND grupo_id = (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()))
    )
  )
  OR public.es_tomador_de_notas(id, auth.uid())
)
WITH CHECK (
  (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR ingresado_por = auth.uid()
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM public.perfiles WHERE perfiles.id = auth.uid()))
      OR (grupo_id IS NOT NULL AND grupo_id = (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()))
    )
  )
  OR public.es_tomador_de_notas(id, auth.uid())
);

COMMIT;
