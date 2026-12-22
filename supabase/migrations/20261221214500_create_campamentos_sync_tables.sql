-- Tablas sincronizadas en Supabase para el módulo de Planificación de Campamentos (Multi-tenant: Distrito y Grupos)
-- grupo_id NULL = ámbito Distrital; grupo_id UUID = ámbito de un Grupo específico.

CREATE TABLE IF NOT EXISTS public.campamento_preparaciones (
  id TEXT PRIMARY KEY,
  grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  fecha_inicio TEXT,
  data JSONB NOT NULL,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.campamento_menus (
  id TEXT PRIMARY KEY,
  grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE,
  actividad_id TEXT,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.campamento_recetas (
  id TEXT PRIMARY KEY,
  grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE,
  nombre TEXT,
  categoria TEXT,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.campamento_plantillas (
  id TEXT PRIMARY KEY,
  grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE,
  nombre TEXT,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.campamento_lugares_historico (
  id TEXT PRIMARY KEY,
  grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE,
  nombre TEXT,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.campamento_archivos (
  id TEXT PRIMARY KEY,
  grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  tipo_mime TEXT NOT NULL,
  tamano_bytes BIGINT NOT NULL DEFAULT 0,
  data_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_campamento_preparaciones_grupo_updated ON public.campamento_preparaciones (grupo_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_campamento_menus_grupo_actividad ON public.campamento_menus (grupo_id, actividad_id);
CREATE INDEX IF NOT EXISTS idx_campamento_recetas_grupo ON public.campamento_recetas (grupo_id);
CREATE INDEX IF NOT EXISTS idx_campamento_plantillas_grupo ON public.campamento_plantillas (grupo_id);
CREATE INDEX IF NOT EXISTS idx_campamento_lugares_grupo ON public.campamento_lugares_historico (grupo_id);
CREATE INDEX IF NOT EXISTS idx_campamento_archivos_grupo ON public.campamento_archivos (grupo_id);

-- Habilitar RLS
ALTER TABLE public.campamento_preparaciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campamento_menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campamento_recetas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campamento_plantillas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campamento_lugares_historico ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campamento_archivos ENABLE ROW LEVEL SECURITY;

-- Políticas para campamento_preparaciones
DROP POLICY IF EXISTS "campamento_preparaciones_select" ON public.campamento_preparaciones;
DROP POLICY IF EXISTS "campamento_preparaciones_insert" ON public.campamento_preparaciones;
DROP POLICY IF EXISTS "campamento_preparaciones_update" ON public.campamento_preparaciones;
DROP POLICY IF EXISTS "campamento_preparaciones_delete" ON public.campamento_preparaciones;

CREATE POLICY "campamento_preparaciones_select" ON public.campamento_preparaciones
FOR SELECT USING (
  auth.role() = 'authenticated' AND EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND (
      perfiles.grupo_id IS NULL
      OR campamento_preparaciones.grupo_id IS NULL
      OR perfiles.grupo_id = campamento_preparaciones.grupo_id
    )
  )
);

CREATE POLICY "campamento_preparaciones_insert" ON public.campamento_preparaciones
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_preparaciones.grupo_id
    )
  )
);

CREATE POLICY "campamento_preparaciones_update" ON public.campamento_preparaciones
FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_preparaciones.grupo_id
    )
  )
);

CREATE POLICY "campamento_preparaciones_delete" ON public.campamento_preparaciones
FOR DELETE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id = 1
    AND (
      perfiles.grupo_id IS NULL
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_preparaciones.grupo_id
    )
  )
);

-- Políticas para campamento_menus
DROP POLICY IF EXISTS "campamento_menus_select" ON public.campamento_menus;
DROP POLICY IF EXISTS "campamento_menus_insert" ON public.campamento_menus;
DROP POLICY IF EXISTS "campamento_menus_update" ON public.campamento_menus;
DROP POLICY IF EXISTS "campamento_menus_delete" ON public.campamento_menus;

CREATE POLICY "campamento_menus_select" ON public.campamento_menus
FOR SELECT USING (
  auth.role() = 'authenticated' AND EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND (
      perfiles.grupo_id IS NULL
      OR campamento_menus.grupo_id IS NULL
      OR perfiles.grupo_id = campamento_menus.grupo_id
    )
  )
);

CREATE POLICY "campamento_menus_insert" ON public.campamento_menus
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_menus.grupo_id
    )
  )
);

CREATE POLICY "campamento_menus_update" ON public.campamento_menus
FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_menus.grupo_id
    )
  )
);

CREATE POLICY "campamento_menus_delete" ON public.campamento_menus
FOR DELETE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_menus.grupo_id
    )
  )
);

-- Políticas para campamento_recetas
DROP POLICY IF EXISTS "campamento_recetas_select" ON public.campamento_recetas;
DROP POLICY IF EXISTS "campamento_recetas_insert" ON public.campamento_recetas;
DROP POLICY IF EXISTS "campamento_recetas_update" ON public.campamento_recetas;
DROP POLICY IF EXISTS "campamento_recetas_delete" ON public.campamento_recetas;

CREATE POLICY "campamento_recetas_select" ON public.campamento_recetas
FOR SELECT USING (
  auth.role() = 'authenticated' AND EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND (
      perfiles.grupo_id IS NULL
      OR campamento_recetas.grupo_id IS NULL
      OR perfiles.grupo_id = campamento_recetas.grupo_id
    )
  )
);

CREATE POLICY "campamento_recetas_insert" ON public.campamento_recetas
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_recetas.grupo_id
    )
  )
);

CREATE POLICY "campamento_recetas_update" ON public.campamento_recetas
FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_recetas.grupo_id
    )
  )
);

CREATE POLICY "campamento_recetas_delete" ON public.campamento_recetas
FOR DELETE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_recetas.grupo_id
    )
  )
);

-- Políticas para campamento_plantillas
DROP POLICY IF EXISTS "campamento_plantillas_select" ON public.campamento_plantillas;
DROP POLICY IF EXISTS "campamento_plantillas_insert" ON public.campamento_plantillas;
DROP POLICY IF EXISTS "campamento_plantillas_update" ON public.campamento_plantillas;
DROP POLICY IF EXISTS "campamento_plantillas_delete" ON public.campamento_plantillas;

CREATE POLICY "campamento_plantillas_select" ON public.campamento_plantillas
FOR SELECT USING (
  auth.role() = 'authenticated' AND EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND (
      perfiles.grupo_id IS NULL
      OR campamento_plantillas.grupo_id IS NULL
      OR perfiles.grupo_id = campamento_plantillas.grupo_id
    )
  )
);

CREATE POLICY "campamento_plantillas_insert" ON public.campamento_plantillas
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_plantillas.grupo_id
    )
  )
);

CREATE POLICY "campamento_plantillas_update" ON public.campamento_plantillas
FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_plantillas.grupo_id
    )
  )
);

CREATE POLICY "campamento_plantillas_delete" ON public.campamento_plantillas
FOR DELETE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_plantillas.grupo_id
    )
  )
);

-- Políticas para campamento_lugares_historico
DROP POLICY IF EXISTS "campamento_lugares_historico_select" ON public.campamento_lugares_historico;
DROP POLICY IF EXISTS "campamento_lugares_historico_insert" ON public.campamento_lugares_historico;
DROP POLICY IF EXISTS "campamento_lugares_historico_update" ON public.campamento_lugares_historico;
DROP POLICY IF EXISTS "campamento_lugares_historico_delete" ON public.campamento_lugares_historico;

CREATE POLICY "campamento_lugares_historico_select" ON public.campamento_lugares_historico
FOR SELECT USING (
  auth.role() = 'authenticated' AND EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND (
      perfiles.grupo_id IS NULL
      OR campamento_lugares_historico.grupo_id IS NULL
      OR perfiles.grupo_id = campamento_lugares_historico.grupo_id
    )
  )
);

CREATE POLICY "campamento_lugares_historico_insert" ON public.campamento_lugares_historico
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_lugares_historico.grupo_id
    )
  )
);

CREATE POLICY "campamento_lugares_historico_update" ON public.campamento_lugares_historico
FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_lugares_historico.grupo_id
    )
  )
);

CREATE POLICY "campamento_lugares_historico_delete" ON public.campamento_lugares_historico
FOR DELETE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_lugares_historico.grupo_id
    )
  )
);

-- Políticas para campamento_archivos
DROP POLICY IF EXISTS "campamento_archivos_select" ON public.campamento_archivos;
DROP POLICY IF EXISTS "campamento_archivos_insert" ON public.campamento_archivos;
DROP POLICY IF EXISTS "campamento_archivos_update" ON public.campamento_archivos;
DROP POLICY IF EXISTS "campamento_archivos_delete" ON public.campamento_archivos;

CREATE POLICY "campamento_archivos_select" ON public.campamento_archivos
FOR SELECT USING (
  auth.role() = 'authenticated' AND EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND (
      perfiles.grupo_id IS NULL
      OR campamento_archivos.grupo_id IS NULL
      OR perfiles.grupo_id = campamento_archivos.grupo_id
    )
  )
);

CREATE POLICY "campamento_archivos_insert" ON public.campamento_archivos
FOR INSERT WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_archivos.grupo_id
    )
  )
);

CREATE POLICY "campamento_archivos_update" ON public.campamento_archivos
FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3, 4, 5, 6, 7, 8)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_archivos.grupo_id
    )
  )
);

CREATE POLICY "campamento_archivos_delete" ON public.campamento_archivos
FOR DELETE USING (
  EXISTS (
    SELECT 1 FROM public.perfiles
    WHERE perfiles.id = auth.uid()
    AND perfiles.rol_id IN (1, 2, 3)
    AND (
      (perfiles.rol_id = 1 AND perfiles.grupo_id IS NULL)
      OR perfiles.grupo_id IS NOT DISTINCT FROM campamento_archivos.grupo_id
    )
  )
);

-- Otorgar permisos a los roles estándar de PostgREST / Supabase
GRANT SELECT, INSERT, UPDATE, DELETE ON public.campamento_preparaciones TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.campamento_menus TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.campamento_recetas TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.campamento_plantillas TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.campamento_lugares_historico TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.campamento_archivos TO authenticated;
