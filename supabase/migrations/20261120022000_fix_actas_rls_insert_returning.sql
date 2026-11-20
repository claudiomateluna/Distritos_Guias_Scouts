-- ==============================================================================
-- Migración: Fix RLS para INSERT ... RETURNING y UPDATE en tabla actas
-- Problema: Al ejecutar .insert(...).select().single(), PostgREST evalúa la política
--           SELECT sobre la fila recién creada. Como puede_ver_acta_v2(id) consultaba
--           la tabla actas dentro de su cuerpo cuando la fila aún estaba en vuelo
--           (o no encontraba la fila en el snapshot), PostgreSQL denegaba el RETURNING
--           con: "new row violates row-level security policy for table actas".
-- Solución: Evaluar (ingresado_por = auth.uid() OR rol_id = 1) directamente en la cláusula
--           USING de la política SELECT antes de invocar puede_ver_acta_v2(id).
-- ==============================================================================

BEGIN;

-- 1. Política SELECT con bypass directo para autor y admin
DROP POLICY IF EXISTS "Actas select policy" ON public.actas;

CREATE POLICY "Actas select policy" ON public.actas
FOR SELECT TO public
USING (
  ingresado_por = auth.uid()
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR puede_ver_acta_v2(id)
);

-- 2. Consolidar políticas UPDATE para actas
DROP POLICY IF EXISTS "Actas update management" ON public.actas;
DROP POLICY IF EXISTS "Actas update policy" ON public.actas;
DROP POLICY IF EXISTS "Actas update staff" ON public.actas;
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
  OR id IN (
    SELECT acta_id FROM public.acta_participantes 
    WHERE perfil_id = auth.uid() AND rol_en_reunion = 'Tomador de Notas'
  )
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
  OR id IN (
    SELECT acta_id FROM public.acta_participantes 
    WHERE perfil_id = auth.uid() AND rol_en_reunion = 'Tomador de Notas'
  )
);

COMMIT;
