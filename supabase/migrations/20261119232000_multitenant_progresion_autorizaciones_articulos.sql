-- ==============================================================================
-- Migración: Aislamiento Multi-Tenant para Progresión, Autorizaciones,
--            Asistencia de Actividades y Artículos (Distritos_Guias_Scouts)
-- ==============================================================================

BEGIN;

-- ------------------------------------------------------------------------------
-- 1. ÍNDICES DE RENDIMIENTO PARA TENANT LOOKUPS
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_autorizaciones_actividades_perfil_id 
  ON public.autorizaciones_actividades(perfil_id);

CREATE INDEX IF NOT EXISTS idx_autorizaciones_actividades_actividad_id 
  ON public.autorizaciones_actividades(actividad_id);

CREATE INDEX IF NOT EXISTS idx_asistencia_actividades_perfil_id 
  ON public.asistencia_actividades(perfil_id);

CREATE INDEX IF NOT EXISTS idx_articulos_grupo_id 
  ON public.articulos(grupo_id);


-- ------------------------------------------------------------------------------
-- 2. AUTORIZACIONES DE ACTIVIDADES (Campamentos / Salidas)
-- ------------------------------------------------------------------------------
ALTER TABLE public.autorizaciones_actividades ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admin puede todo en autorizaciones" ON public.autorizaciones_actividades;
DROP POLICY IF EXISTS "Gestión de autorizaciones propias o de pupilos" ON public.autorizaciones_actividades;
DROP POLICY IF EXISTS "Insertar autorizaciones propias o de pupilos" ON public.autorizaciones_actividades;
DROP POLICY IF EXISTS "Ver autorizaciones propias, de pupilos o de unidad" ON public.autorizaciones_actividades;
DROP POLICY IF EXISTS "autorizaciones_select_policy" ON public.autorizaciones_actividades;
DROP POLICY IF EXISTS "autorizaciones_insert_policy" ON public.autorizaciones_actividades;
DROP POLICY IF EXISTS "autorizaciones_update_policy" ON public.autorizaciones_actividades;
DROP POLICY IF EXISTS "autorizaciones_delete_policy" ON public.autorizaciones_actividades;

-- SELECT: Beneficiario, firmante, apoderado, o dirigentes del mismo grupo y unidad (o distrital/admin)
CREATE POLICY "autorizaciones_select_policy" ON public.autorizaciones_actividades
FOR SELECT TO authenticated
USING (
  auth.uid() = perfil_id
  OR auth.uid() = firmado_por_id
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    auth.uid() = (
      SELECT p_target.apoderado_id 
      FROM public.perfiles p_target 
      WHERE p_target.id = autorizaciones_actividades.perfil_id
    )
  )
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      -- Dirigente de la misma unidad y grupo
      (
        (SELECT perfiles.unidad_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
        (SELECT p_target.unidad_id FROM public.perfiles p_target WHERE p_target.id = autorizaciones_actividades.perfil_id)
        AND
        (
          (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
          OR
          (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
          (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = autorizaciones_actividades.perfil_id)
        )
      )
      OR
      -- O dirigente distrital con rol en la actividad
      (
        (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
        OR
        (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM public.perfiles WHERE perfiles.id = auth.uid())
      )
    )
  )
);

-- INSERT: Usuario para sí mismo, apoderado para pupilo, dirigente de grupo para su miembro, o admin
CREATE POLICY "autorizaciones_insert_policy" ON public.autorizaciones_actividades
FOR INSERT TO authenticated
WITH CHECK (
  auth.uid() = perfil_id
  OR auth.uid() = firmado_por_id
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    auth.uid() = (
      SELECT p_target.apoderado_id 
      FROM public.perfiles p_target 
      WHERE p_target.id = autorizaciones_actividades.perfil_id
    )
  )
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = autorizaciones_actividades.perfil_id)
    )
  )
);

-- UPDATE: Firmante, apoderado, dirigente del grupo del miembro o admin
CREATE POLICY "autorizaciones_update_policy" ON public.autorizaciones_actividades
FOR UPDATE TO authenticated
USING (
  auth.uid() = perfil_id
  OR auth.uid() = firmado_por_id
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    auth.uid() = (
      SELECT p_target.apoderado_id 
      FROM public.perfiles p_target 
      WHERE p_target.id = autorizaciones_actividades.perfil_id
    )
  )
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = autorizaciones_actividades.perfil_id)
    )
  )
);

-- DELETE: Solo admin o dirigente del mismo grupo
CREATE POLICY "autorizaciones_delete_policy" ON public.autorizaciones_actividades
FOR DELETE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = autorizaciones_actividades.perfil_id)
    )
  )
);


-- ------------------------------------------------------------------------------
-- 3. ASISTENCIA DE ACTIVIDADES (Ciclos / Salidas)
-- ------------------------------------------------------------------------------
ALTER TABLE public.asistencia_actividades ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Cualquiera gestiona asistencia" ON public.asistencia_actividades;
DROP POLICY IF EXISTS "Lectura de asistencia" ON public.asistencia_actividades;
DROP POLICY IF EXISTS "asistencia_actividades_select" ON public.asistencia_actividades;
DROP POLICY IF EXISTS "asistencia_actividades_all" ON public.asistencia_actividades;

-- SELECT: Propia, de pupilo, de miembros del mismo grupo (dirigente) o distrital/admin
CREATE POLICY "asistencia_actividades_select" ON public.asistencia_actividades
FOR SELECT TO authenticated
USING (
  perfil_id = auth.uid()
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    auth.uid() = (
      SELECT p_target.apoderado_id 
      FROM public.perfiles p_target 
      WHERE p_target.id = asistencia_actividades.perfil_id
    )
  )
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = asistencia_actividades.perfil_id)
    )
  )
);

-- INSERT / UPDATE / DELETE: Dirigentes del mismo grupo del miembro, distritales o admin
CREATE POLICY "asistencia_actividades_all" ON public.asistencia_actividades
FOR ALL TO authenticated
USING (
  (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = asistencia_actividades.perfil_id)
    )
  )
)
WITH CHECK (
  (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = asistencia_actividades.perfil_id)
    )
  )
);


-- ------------------------------------------------------------------------------
-- 4. PROGRESIÓN DE BENEFICIARIOS (progresion_avance)
-- ------------------------------------------------------------------------------
ALTER TABLE public.progresion_avance ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Progresion avance access" ON public.progresion_avance;
DROP POLICY IF EXISTS "progresion_avance_select" ON public.progresion_avance;
DROP POLICY IF EXISTS "progresion_avance_insert" ON public.progresion_avance;
DROP POLICY IF EXISTS "progresion_avance_update" ON public.progresion_avance;
DROP POLICY IF EXISTS "progresion_avance_delete" ON public.progresion_avance;

-- SELECT: Joven, apoderado, dirigentes del mismo grupo, o distrital/admin
CREATE POLICY "progresion_avance_select" ON public.progresion_avance
FOR SELECT TO authenticated
USING (
  perfil_id = auth.uid()
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    auth.uid() = (
      SELECT p_target.apoderado_id 
      FROM public.perfiles p_target 
      WHERE p_target.id = progresion_avance.perfil_id
    )
  )
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = progresion_avance.perfil_id)
    )
  )
);

-- INSERT: Auto-postulación, apoderado, dirigentes del mismo grupo o admin
CREATE POLICY "progresion_avance_insert" ON public.progresion_avance
FOR INSERT TO authenticated
WITH CHECK (
  perfil_id = auth.uid()
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    auth.uid() = (
      SELECT p_target.apoderado_id 
      FROM public.perfiles p_target 
      WHERE p_target.id = progresion_avance.perfil_id
    )
  )
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = progresion_avance.perfil_id)
    )
  )
);

-- UPDATE: Joven (auto-evaluación), apoderado, dirigentes del mismo grupo o admin
CREATE POLICY "progresion_avance_update" ON public.progresion_avance
FOR UPDATE TO authenticated
USING (
  perfil_id = auth.uid()
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    auth.uid() = (
      SELECT p_target.apoderado_id 
      FROM public.perfiles p_target 
      WHERE p_target.id = progresion_avance.perfil_id
    )
  )
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = progresion_avance.perfil_id)
    )
  )
);

-- DELETE: Solo dirigentes del mismo grupo, distritales o admin
CREATE POLICY "progresion_avance_delete" ON public.progresion_avance
FOR DELETE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
      OR
      (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 
      (SELECT p_target.grupo_id FROM public.perfiles p_target WHERE p_target.id = progresion_avance.perfil_id)
    )
  )
);


-- ------------------------------------------------------------------------------
-- 5. ARTÍCULOS (Biblioteca, Fichas, Blog y Borradores)
-- ------------------------------------------------------------------------------
ALTER TABLE public.articulos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Articulos delete policy" ON public.articulos;
DROP POLICY IF EXISTS "Articulos insert policy" ON public.articulos;
DROP POLICY IF EXISTS "Articulos public read" ON public.articulos;
DROP POLICY IF EXISTS "Articulos update policy" ON public.articulos;
DROP POLICY IF EXISTS "articulos_select_policy" ON public.articulos;
DROP POLICY IF EXISTS "articulos_insert_policy" ON public.articulos;
DROP POLICY IF EXISTS "articulos_update_policy" ON public.articulos;
DROP POLICY IF EXISTS "articulos_delete_policy" ON public.articulos;

-- SELECT: Artículos publicados son públicos; borradores aislados por autor, grupo o rol distrital/admin
CREATE POLICY "articulos_select_policy" ON public.articulos
FOR SELECT TO public
USING (
  (estado = 'publicado')
  OR (
    auth.uid() IS NOT NULL
    AND (
      autor_id = auth.uid()
      OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
      OR (
        (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
        AND (
          (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
          OR (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM public.perfiles WHERE perfiles.id = auth.uid())
          OR (articulos.grupo_id IS NOT NULL AND articulos.grupo_id = (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()))
        )
      )
    )
  )
);

-- INSERT: Creador con rol habilitado
CREATE POLICY "articulos_insert_policy" ON public.articulos
FOR INSERT TO authenticated
WITH CHECK (
  (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3, 9, 10, 11, 12, 13)
    AND (
      -- Si especifica grupo, debe ser su propio grupo o ser distrital/admin
      (articulos.grupo_id IS NULL AND (
        (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
        OR (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM public.perfiles WHERE perfiles.id = auth.uid())
      ))
      OR
      (articulos.grupo_id = (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()))
    )
  )
);

-- UPDATE: Autor, admin, equipo distrital para artículos distritales, o dirigentes del mismo grupo
CREATE POLICY "articulos_update_policy" ON public.articulos
FOR UPDATE TO authenticated
USING (
  autor_id = auth.uid()
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (
        articulos.grupo_id IS NULL 
        AND (
          (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
          OR (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM public.perfiles WHERE perfiles.id = auth.uid())
        )
      )
      OR
      (
        articulos.grupo_id IS NOT NULL 
        AND articulos.grupo_id = (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid())
      )
    )
  )
);

-- DELETE: Autor, admin, equipo distrital para artículos distritales, o dirigentes del mismo grupo
CREATE POLICY "articulos_delete_policy" ON public.articulos
FOR DELETE TO authenticated
USING (
  autor_id = auth.uid()
  OR (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) = 1
  OR (
    (SELECT perfiles.rol_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (
        articulos.grupo_id IS NULL 
        AND (
          (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid()) IS NULL
          OR (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM public.perfiles WHERE perfiles.id = auth.uid())
        )
      )
      OR
      (
        articulos.grupo_id IS NOT NULL 
        AND articulos.grupo_id = (SELECT perfiles.grupo_id FROM public.perfiles WHERE perfiles.id = auth.uid())
      )
    )
  )
);

COMMIT;
