'use server';

import { createClient } from '@supabase/supabase-js';
import { revalidatePath } from 'next/cache';
import { isDistritoAdmin } from '@/lib/roles';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54521';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

function getAdminClient() {
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export interface StaffDistritalItem {
  id: string;
  nombres: string;
  apellidos: string;
  rut: string;
  email: string | null;
  telefono: string | null;
  rol_id: number | null;
  grupo_id: string | null;
  cargo_distrital: string | null;
  es_equipo_distrital: boolean;
  grupo?: {
    id: string;
    nombre: string;
    subdominio: string;
  } | null;
  roles?: {
    id: number;
    name: string;
  } | null;
}

export interface DirigenteDisponibleItem {
  id: string;
  nombres: string;
  apellidos: string;
  rut: string;
  email: string | null;
  rol_id: number | null;
  grupo_id: string | null;
  cargo_distrital: string | null;
  es_equipo_distrital: boolean;
  grupo?: {
    id: string;
    nombre: string;
    subdominio: string;
  } | null;
  roles?: {
    id: number;
    name: string;
  } | null;
}

/**
 * Obtiene la lista actual de miembros del Staff Distrital.
 */
export async function getStaffDistritalAction(): Promise<StaffDistritalItem[]> {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('perfiles')
      .select('id, nombres, apellidos, rut, email, telefono, rol_id, grupo_id, cargo_distrital, es_equipo_distrital, grupo:grupos(id, nombre, subdominio), roles(id, name)')
      .or('es_equipo_distrital.eq.true,cargo_distrital.not.is.null')
      .order('nombres');

    if (error || !data) {
      console.error('Error al obtener staff distrital:', error);
      return [];
    }

    return data as unknown as StaffDistritalItem[];
  } catch (err) {
    console.error('Excepción al listar staff distrital:', err);
    return [];
  }
}

/**
 * Obtiene los dirigentes y guiadoras disponibles en los grupos del distrito para designar.
 */
export async function getDirigentesDisponiblesAction(grupoId?: string | null): Promise<DirigenteDisponibleItem[]> {
  try {
    const supabase = getAdminClient();
    let query = supabase
      .from('perfiles')
      .select('id, nombres, apellidos, rut, email, rol_id, grupo_id, cargo_distrital, es_equipo_distrital, grupo:grupos(id, nombre, subdominio), roles(id, name)')
      .in('rol_id', [1, 2, 3]) // Administradores de grupo, dirigentes y guiadoras
      .order('nombres');

    if (grupoId) {
      query = query.eq('grupo_id', grupoId);
    }

    const { data, error } = await query;
    if (error || !data) {
      console.error('Error al listar dirigentes disponibles:', error);
      return [];
    }

    return data as unknown as DirigenteDisponibleItem[];
  } catch (err) {
    console.error('Excepción al listar dirigentes:', err);
    return [];
  }
}

/**
 * Designa o actualiza el cargo distrital de un dirigente.
 */
export async function designarStaffDistritalAction(input: {
  userId: string;
  targetPerfilId: string;
  cargoDistrital: string;
  esEquipoDistrital: boolean;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = getAdminClient();

    // Validar que el solicitante sea Administrador Distrital
    const { data: solicitante } = await supabase
      .from('perfiles')
      .select('rol_id, grupo_id')
      .eq('id', input.userId)
      .maybeSingle();

    if (!solicitante || !isDistritoAdmin(solicitante)) {
      return { success: false, error: 'No tienes permisos de Administrador Distrital para designar staff.' };
    }

    const cargoLimpio = input.cargoDistrital?.trim();
    if (!cargoLimpio) {
      return { success: false, error: 'Debes especificar el cargo distrital.' };
    }

    const { error: updateErr } = await supabase
      .from('perfiles')
      .update({
        cargo_distrital: cargoLimpio,
        es_equipo_distrital: input.esEquipoDistrital,
        updated_at: new Date().toISOString(),
      })
      .eq('id', input.targetPerfilId);

    if (updateErr) {
      console.error('Error al actualizar cargo distrital:', updateErr);
      return { success: false, error: 'Error al actualizar el perfil en base de datos.' };
    }

    revalidatePath('/panel/staff');
    return { success: true };
  } catch (err) {
    console.error('Excepción al designar staff:', err);
    return { success: false, error: 'Ocurrió un error inesperado al procesar la designación.' };
  }
}

/**
 * Remueve a un dirigente del staff distrital.
 */
export async function removerStaffDistritalAction(input: {
  userId: string;
  targetPerfilId: string;
}): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = getAdminClient();

    const { data: solicitante } = await supabase
      .from('perfiles')
      .select('rol_id, grupo_id')
      .eq('id', input.userId)
      .maybeSingle();

    if (!solicitante || !isDistritoAdmin(solicitante)) {
      return { success: false, error: 'No tienes permisos de Administrador Distrital para remover miembros del staff.' };
    }

    const { error: updateErr } = await supabase
      .from('perfiles')
      .update({
        cargo_distrital: null,
        es_equipo_distrital: false,
        updated_at: new Date().toISOString(),
      })
      .eq('id', input.targetPerfilId);

    if (updateErr) {
      console.error('Error al remover staff distrital:', updateErr);
      return { success: false, error: 'Error al actualizar el perfil en base de datos.' };
    }

    revalidatePath('/panel/staff');
    return { success: true };
  } catch (err) {
    console.error('Excepción al remover staff:', err);
    return { success: false, error: 'Ocurrió un error inesperado.' };
  }
}
