-- ==============================================================================
-- Migración: Aislamiento Multi-Tenant Integral para Distritos_Guias_Scouts
-- Módulos: Actividades/Campamentos, Inventario, Tesorería, Ciclos y Bitácoras
-- ==============================================================================

BEGIN;

-- ------------------------------------------------------------------------------
-- 1. ACTIVIDADES PROGRAMADAS (Campamentos / Salidas)
-- ------------------------------------------------------------------------------
ALTER TABLE public.actividades_programadas 
ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_actividades_programadas_grupo_id ON public.actividades_programadas(grupo_id);

-- Backfill por creador
UPDATE public.actividades_programadas a
SET grupo_id = p.grupo_id
FROM public.perfiles p
WHERE a.creado_por = p.id AND a.grupo_id IS NULL AND p.grupo_id IS NOT NULL;

-- Políticas RLS
DROP POLICY IF EXISTS "Actividades programadas public read" ON public.actividades_programadas;
DROP POLICY IF EXISTS "Manage own or leader activities" ON public.actividades_programadas;
DROP POLICY IF EXISTS "Actividades programadas select" ON public.actividades_programadas;
DROP POLICY IF EXISTS "Actividades programadas insert" ON public.actividades_programadas;
DROP POLICY IF EXISTS "Actividades programadas update" ON public.actividades_programadas;
DROP POLICY IF EXISTS "Actividades programadas delete" ON public.actividades_programadas;

CREATE POLICY "Actividades programadas select" ON public.actividades_programadas
FOR SELECT TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (grupo_id IS NULL) -- Actividad Distrital visible para todo el distrito
  OR
  (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
);

CREATE POLICY "Actividades programadas insert" ON public.actividades_programadas
FOR INSERT TO authenticated
WITH CHECK (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) OR perfiles.cargo_grupo IN ('responsable_grupo', 'asistente_grupo') FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
);

CREATE POLICY "Actividades programadas update" ON public.actividades_programadas
FOR UPDATE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (creado_por = auth.uid())
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
);

CREATE POLICY "Actividades programadas delete" ON public.actividades_programadas
FOR DELETE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (creado_por = auth.uid())
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid())
  )
);

-- ------------------------------------------------------------------------------
-- 2. INVENTARIO
-- ------------------------------------------------------------------------------
ALTER TABLE public.inventario 
ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_inventario_grupo_id ON public.inventario(grupo_id);

-- Backfill por responsable
UPDATE public.inventario i
SET grupo_id = p.grupo_id
FROM public.perfiles p
WHERE i.responsable_id = p.id AND i.grupo_id IS NULL AND p.grupo_id IS NOT NULL;

-- Políticas RLS
DROP POLICY IF EXISTS "Inventario manage" ON public.inventario;
DROP POLICY IF EXISTS "Inventario visibility" ON public.inventario;
DROP POLICY IF EXISTS "Inventario select" ON public.inventario;
DROP POLICY IF EXISTS "Inventario write" ON public.inventario;

CREATE POLICY "Inventario select" ON public.inventario
FOR SELECT TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (grupo_id IS NULL AND (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3))
  OR
  (
    grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid())
    AND (
      (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
      OR unidad_id IS NULL
      OR unidad_id = (SELECT perfiles.unidad_id FROM perfiles WHERE perfiles.id = auth.uid())
    )
  )
);

CREATE POLICY "Inventario write" ON public.inventario
FOR ALL TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
)
WITH CHECK (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
);

-- ------------------------------------------------------------------------------
-- 3. TESORERÍA (Movimientos, Comprobantes, Rendiciones)
-- ------------------------------------------------------------------------------
ALTER TABLE public.tesoreria_movimientos 
ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_tesoreria_movimientos_grupo_id ON public.tesoreria_movimientos(grupo_id);

ALTER TABLE public.tesoreria_comprobantes 
ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_tesoreria_comprobantes_grupo_id ON public.tesoreria_comprobantes(grupo_id);

ALTER TABLE public.tesoreria_rendiciones 
ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_tesoreria_rendiciones_grupo_id ON public.tesoreria_rendiciones(grupo_id);

-- Backfill tesorería
UPDATE public.tesoreria_movimientos m
SET grupo_id = p.grupo_id
FROM public.perfiles p
WHERE m.registrado_por = p.id AND m.grupo_id IS NULL AND p.grupo_id IS NOT NULL;

UPDATE public.tesoreria_comprobantes c
SET grupo_id = p.grupo_id
FROM public.perfiles p
WHERE c.hecho_por = p.id AND c.grupo_id IS NULL AND p.grupo_id IS NOT NULL;

-- Políticas RLS Movimientos
DROP POLICY IF EXISTS "Movimientos staff access final" ON public.tesoreria_movimientos;
DROP POLICY IF EXISTS "Movimientos multitenant staff access" ON public.tesoreria_movimientos;

CREATE POLICY "Movimientos multitenant staff access" ON public.tesoreria_movimientos
FOR ALL TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3, 5)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
)
WITH CHECK (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3, 5)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
);

-- Políticas RLS Comprobantes
DROP POLICY IF EXISTS "Comprobantes staff access" ON public.tesoreria_comprobantes;
DROP POLICY IF EXISTS "Comprobantes multitenant staff access" ON public.tesoreria_comprobantes;

CREATE POLICY "Comprobantes multitenant staff access" ON public.tesoreria_comprobantes
FOR ALL TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3, 5)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
)
WITH CHECK (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3, 5)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
);

-- Políticas RLS Rendiciones
DROP POLICY IF EXISTS "Rendiciones staff access" ON public.tesoreria_rendiciones;
DROP POLICY IF EXISTS "Rendiciones multitenant staff access" ON public.tesoreria_rendiciones;

CREATE POLICY "Rendiciones multitenant staff access" ON public.tesoreria_rendiciones
FOR ALL TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3, 5)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
)
WITH CHECK (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3, 5)
    AND (
      (grupo_id IS NULL AND (SELECT COALESCE(perfiles.es_equipo_distrital, false) FROM perfiles WHERE perfiles.id = auth.uid()))
      OR
      (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
    )
  )
);

-- ------------------------------------------------------------------------------
-- 4. CICLOS DE UNIDAD
-- ------------------------------------------------------------------------------
ALTER TABLE public.ciclos_unidad 
ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_ciclos_unidad_grupo_id ON public.ciclos_unidad(grupo_id);

-- Backfill por creador
UPDATE public.ciclos_unidad c
SET grupo_id = p.grupo_id
FROM public.perfiles p
WHERE c.creado_por = p.id AND c.grupo_id IS NULL AND p.grupo_id IS NOT NULL;

-- Políticas RLS Ciclos
DROP POLICY IF EXISTS "Lectura de ciclos" ON public.ciclos_unidad;
DROP POLICY IF EXISTS "Dirigentes pueden crear ciclos" ON public.ciclos_unidad;
DROP POLICY IF EXISTS "Dirigentes pueden actualizar ciclos" ON public.ciclos_unidad;
DROP POLICY IF EXISTS "Solo creador o admin puede borrar ciclos" ON public.ciclos_unidad;

CREATE POLICY "Ciclos multitenant select" ON public.ciclos_unidad
FOR SELECT TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
);

CREATE POLICY "Ciclos multitenant insert" ON public.ciclos_unidad
FOR INSERT TO authenticated
WITH CHECK (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
  )
);

CREATE POLICY "Ciclos multitenant update" ON public.ciclos_unidad
FOR UPDATE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
  )
);

CREATE POLICY "Ciclos multitenant delete" ON public.ciclos_unidad
FOR DELETE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (creado_por = auth.uid())
  OR
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) IN (2, 3)
    AND (grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
  )
);

-- ------------------------------------------------------------------------------
-- 5. BITÁCORAS DE UNIDAD
-- ------------------------------------------------------------------------------
ALTER TABLE public.bitacoras_unidad 
ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_bitacoras_unidad_grupo_id ON public.bitacoras_unidad(grupo_id);

-- Backfill por autor
UPDATE public.bitacoras_unidad b
SET grupo_id = p.grupo_id
FROM public.perfiles p
WHERE b.autor_id = p.id AND b.grupo_id IS NULL AND p.grupo_id IS NOT NULL;

-- Políticas RLS Bitácoras
DROP POLICY IF EXISTS "Lectura selectiva de bitácoras" ON public.bitacoras_unidad;
DROP POLICY IF EXISTS "NNJ y Admins pueden crear entradas" ON public.bitacoras_unidad;
DROP POLICY IF EXISTS "Solo autor o admin actualiza" ON public.bitacoras_unidad;
DROP POLICY IF EXISTS "Solo autor o admin elimina" ON public.bitacoras_unidad;

CREATE POLICY "Bitacoras multitenant select" ON public.bitacoras_unidad
FOR SELECT TO authenticated
USING (
  (
    (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
    OR
    (
      grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid())
      AND (
        unidad_id = (SELECT perfiles.unidad_id FROM perfiles WHERE perfiles.id = auth.uid())
        OR EXISTS (
          SELECT 1 FROM perfiles_unidades pu
          WHERE pu.perfil_id = auth.uid() AND pu.unidad_id = bitacoras_unidad.unidad_id
        )
      )
    )
  )
  AND (
    (NOT excluir_dirigentes) 
    OR (excluir_dirigentes AND (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) > 8)
  )
);

CREATE POLICY "Bitacoras multitenant insert" ON public.bitacoras_unidad
FOR INSERT TO authenticated
WITH CHECK (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (
    auth.uid() = autor_id
    AND grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid())
    AND (
      unidad_id = (SELECT perfiles.unidad_id FROM perfiles WHERE perfiles.id = auth.uid())
      OR EXISTS (
        SELECT 1 FROM perfiles_unidades pu
        WHERE pu.perfil_id = auth.uid() AND pu.unidad_id = bitacoras_unidad.unidad_id
      )
    )
  )
);

CREATE POLICY "Bitacoras multitenant update" ON public.bitacoras_unidad
FOR UPDATE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (auth.uid() = autor_id AND grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
);

CREATE POLICY "Bitacoras multitenant delete" ON public.bitacoras_unidad
FOR DELETE TO authenticated
USING (
  (SELECT perfiles.rol_id FROM perfiles WHERE perfiles.id = auth.uid()) = 1
  OR
  (auth.uid() = autor_id AND grupo_id = (SELECT perfiles.grupo_id FROM perfiles WHERE perfiles.id = auth.uid()))
);

COMMIT;
