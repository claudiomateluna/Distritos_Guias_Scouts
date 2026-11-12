-- Migración: Soporte multi-tenant de grupos y sindicación distrital en articulos
ALTER TABLE public.articulos
  ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_articulos_grupo_id ON public.articulos(grupo_id);
