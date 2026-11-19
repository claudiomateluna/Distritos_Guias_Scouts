'use server';

import { createClient } from '@supabase/supabase-js';
import { revalidatePath } from 'next/cache';
import type { Grupo } from '@/types';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54521';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

function getAdminClient() {
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function generarCodigoActivacion(slug: string): string {
  const prefijo = slug.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase() || 'GRP';
  const aleatorio = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `DIST-${prefijo}-${aleatorio}`;
}

/**
 * Obtiene la lista completa de grupos del distrito.
 */
export async function getGruposDistritoAction(): Promise<Grupo[]> {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('grupos')
      .select('*')
      .order('nombre');

    if (error || !data) {
      console.error('Error al listar grupos:', error);
      return [];
    }

    return data as Grupo[];
  } catch (err) {
    console.error('Excepción al listar grupos:', err);
    return [];
  }
}

/**
 * Crea un nuevo grupo scout en estado pendiente y genera su código único de activación.
 */
export async function createGrupoDistritoAction(formData: {
  nombre: string;
  subdominio: string;
}): Promise<{
  success: boolean;
  grupo?: Grupo;
  codigoActivacion?: string;
  enlaceSetup?: string;
  error?: string;
}> {
  try {
    const nombre = formData.nombre?.trim();
    const subdominio = formData.subdominio?.trim().toLowerCase().replace(/[^a-z0-9]/g, '');

    if (!nombre) return { success: false, error: 'El nombre del grupo es obligatorio.' };
    if (!subdominio || subdominio.length < 3) return { success: false, error: 'El subdominio debe tener al menos 3 caracteres alfanuméricos.' };

    const supabase = getAdminClient();

    // Obtener el distrito principal y la configuración distrital
    const { data: distrito, error: distErr } = await supabase
      .from('distritos')
      .select('id, nombre, slug, configuracion')
      .limit(1)
      .maybeSingle();

    if (distErr || !distrito) {
      return { success: false, error: 'No se encontró el distrito registrado.' };
    }

    const { data: configRows } = await supabase
      .from('configuracion_sitio')
      .select('clave, valor')
      .in('clave', ['zona', 'distrito']);

    const distZona = configRows?.find(r => r.clave === 'zona')?.valor || (distrito.configuracion as any)?.zona || 'Santiago Sur';
    const distDistrito = configRows?.find(r => r.clave === 'distrito')?.valor || distrito.nombre?.replace(/^Distrito\s+/i, '') || 'Santa Rosa';

    const codigoActivacion = generarCodigoActivacion(subdominio);
    const slug = subdominio;

    const { data: nuevoGrupo, error: insertErr } = await supabase
      .from('grupos')
      .insert({
        distrito_id: distrito.id,
        nombre,
        slug,
        subdominio,
        codigo_activacion: codigoActivacion,
        activo: false,
        configuracion: {
          nombre_corto: nombre,
          slogan: 'Siempre Listos',
          zona: distZona,
          distrito: distDistrito,
          branding: {
            nombre_grupo: nombre,
            nombre_corto: nombre,
            slogan: 'Siempre Listos',
            zona: distZona,
            distrito: distDistrito,
          },
        },
      })
      .select('*')
      .single();

    if (insertErr) {
      if (insertErr.code === '23505') {
        return { success: false, error: `El subdominio '${subdominio}' ya está en uso por otro grupo.` };
      }
      return { success: false, error: `Error al crear grupo: ${insertErr.message}` };
    }

    const rootDomain = (distrito.configuracion as any)?.dominio || process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'distrito.cl';
    const enlaceSetup = `https://${subdominio}.${rootDomain}/setup-grupo?codigo=${codigoActivacion}`;

    revalidatePath('/panel/grupos');
    revalidatePath('/grupos');

    return {
      success: true,
      grupo: nuevoGrupo as Grupo,
      codigoActivacion,
      enlaceSetup,
    };
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Error inesperado al crear el grupo.',
    };
  }
}
