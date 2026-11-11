-- Multi-Tenant CMS Pages & Clean Slate
-- 1. Soporte de grupo_id en paginas_contenido y menu_items
ALTER TABLE public.paginas_contenido 
  ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_paginas_contenido_grupo_id ON public.paginas_contenido(grupo_id);

-- Ajustar constraint único en paginas_contenido para permitir slugs por tenant
ALTER TABLE public.paginas_contenido DROP CONSTRAINT IF EXISTS paginas_contenido_categoria_slug_key;
DROP INDEX IF EXISTS idx_paginas_contenido_cat_slug_grupo;
CREATE UNIQUE INDEX idx_paginas_contenido_cat_slug_grupo 
  ON public.paginas_contenido (categoria, slug, COALESCE(grupo_id, '00000000-0000-0000-0000-000000000000'::uuid));

ALTER TABLE public.menu_items 
  ADD COLUMN IF NOT EXISTS grupo_id UUID REFERENCES public.grupos(id) ON DELETE CASCADE;

CREATE INDEX IF NOT EXISTS idx_menu_items_grupo_id ON public.menu_items(grupo_id);

-- 2. Limpieza de subpáginas residuales de Nua Mana
DELETE FROM public.paginas_contenido WHERE es_padre = false;

-- 3. Dejar las páginas padre en blanco
UPDATE public.paginas_contenido
SET contenido = NULL,
    descripcion = CASE 
      WHEN categoria = 'acerca-de' THEN 'Información institucional'
      ELSE 'Actividades y metodología'
    END,
    imagen = '/agsch.svg',
    updated_at = NOW()
WHERE es_padre = true;

-- 4. Limpieza de sub-ítems fijos de Nua Mana en menu_items
DELETE FROM public.menu_items 
WHERE parent_id IN ('a0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000003');

-- 5. Asignar href directo a las raíces 'Acerca de' y 'Lo que hacemos'
UPDATE public.menu_items
SET href = '/acerca-de'
WHERE id = 'a0000000-0000-0000-0000-000000000002';

UPDATE public.menu_items
SET href = '/lo-que-hacemos'
WHERE id = 'a0000000-0000-0000-0000-000000000003';
