-- ==============================================================================
-- SEED DATA: DISTRITOS GUIAS SCOUTS (MULTI-TENANT)
-- ==============================================================================

-- 1. Distrito Inicial
INSERT INTO public.distritos (id, nombre, slug, region, logo_url, lema, configuracion)
VALUES (
    'd1000000-0000-0000-0000-000000000001',
    'Distrito La Granja',
    'la-granja',
    'Región Metropolitana',
    '/agsch.svg',
    'Coordinando la acción educativa, el método scout y el servicio de nuestros grupos en la comunidad.',
    '{"dominio": "distritolagranja.cl", "email_contacto": "contacto@distritolagranja.cl"}'::jsonb
) ON CONFLICT (id) DO NOTHING;

-- 2. Grupos Guía Scout Iniciales
INSERT INTO public.grupos (id, distrito_id, nombre, slug, subdominio, activo, configuracion)
VALUES 
(
    'g1000000-0000-0000-0000-000000000001',
    'd1000000-0000-0000-0000-000000000001',
    'Grupo Guía Scout San Francisco',
    'san-francisco',
    'sanfrancisco',
    true,
    '{"nombre_corto": "San Francisco", "slogan": "Paz y Bien", "colores": {"primario": "#001558", "secundario": "#feb135"}}'::jsonb
),
(
    'g2000000-0000-0000-0000-000000000002',
    'd1000000-0000-0000-0000-000000000001',
    'Grupo Guías y Scouts Nua Mana',
    'nua-mana',
    'nuamana',
    true,
    '{"nombre_corto": "Nua Mana", "slogan": "Una Nueva Aventura", "colores": {"primario": "#cb3327", "secundario": "#fac620"}}'::jsonb
) ON CONFLICT (id) DO NOTHING;
