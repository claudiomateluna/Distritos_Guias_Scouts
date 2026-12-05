'use server';

/**
 * Server Action: Get Site Config (public read)
 * Returns the site configuration.
 * If grupoId is provided, merges that group's configuration from public.grupos.
 */

import { loadSiteConfig } from '@/lib/site-config';
import type { SiteConfigRecord } from '@/lib/site-config.types';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export async function getSiteConfig(grupoId?: string | null): Promise<SiteConfigRecord> {
  const baseConfig = await loadSiteConfig();
  if (!grupoId) {
    return baseConfig;
  }

  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
    const { data: grp } = await supabase
      .from('grupos')
      .select('*')
      .eq('id', grupoId)
      .maybeSingle();

    if (!grp) return baseConfig;

    const grpConfig = (grp.configuracion || {}) as Record<string, any>;
    const merged: SiteConfigRecord = {
      ...baseConfig,
      branding: {
        ...baseConfig.branding,
        nombre_grupo: grp.nombre || baseConfig.branding.nombre_grupo,
        nombre_corto: grpConfig.nombre_corto || grp.nombre || baseConfig.branding.nombre_corto,
        slogan: grpConfig.slogan || baseConfig.branding.slogan,
        mision: grp.historia_resumen || grpConfig.mision || baseConfig.branding.mision,
        zona: grpConfig.branding?.zona || grpConfig.zona || baseConfig.branding.zona,
        distrito: grpConfig.branding?.distrito || grpConfig.distrito || baseConfig.branding.distrito,
        ...(grpConfig.branding || {}),
      },
      contact: {
        ...baseConfig.contact,
        direccion: grp.direccion_local || baseConfig.contact.direccion,
        ...(grpConfig.contact || {}),
      },
      seguridad: {
        ...baseConfig.seguridad,
        clave_registro: grpConfig.seguridad?.clave_registro || grpConfig.clave_registro || baseConfig.seguridad.clave_registro,
      },
      ...(grpConfig.theme_colors ? { theme_colors: { ...baseConfig.theme_colors, ...grpConfig.theme_colors } } : {}),
      ...(grpConfig.header_colors ? { header_colors: { ...baseConfig.header_colors, ...grpConfig.header_colors } } : {}),
      ...(grpConfig.secondary_header_colors ? { secondary_header_colors: { ...baseConfig.secondary_header_colors, ...grpConfig.secondary_header_colors } } : {}),
    };
    return merged;
  } catch (err) {
    console.error('[getSiteConfig] Error loading group config:', err);
    return baseConfig;
  }
}
