-- Agregar rol_id = 15 (golondrina / Bandada) a articulos_insert_policy

DROP POLICY IF EXISTS "articulos_insert_policy" ON public.articulos;
CREATE POLICY "articulos_insert_policy" ON public.articulos
FOR INSERT TO authenticated
WITH CHECK (
  (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3, 9, 10, 11, 12, 13, 15)
    AND (
      (articulos.grupo_id IS NULL AND (
        (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
        OR (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM public.perfiles WHERE perfiles.id = auth.uid())
      ))
      OR
      (articulos.grupo_id = (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()))
    )
  )
);
