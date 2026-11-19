'use server';

import { createClient } from '@supabase/supabase-js';
import { revalidateTag, revalidatePath } from 'next/cache';
import { validarRut } from '@/lib/validation-utils';
import type { Grupo } from '@/types';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54521';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

function getAdminClient() {
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export interface SetupGroupFormData {
  codigoActivacion: string;
  nombreOficial: string;
  nombreCorto: string;
  slogan: string;
  colorPrimario: string;
  colorSecundario: string;
  direccionLocal: string;
  comuna?: string;
  zona?: string;
  distrito?: string;
  horariosFuncionamiento: string;
  historiaResumen: string;
  unidadesActivas: Array<{ id: number; nombre: string; activa: boolean }>;
  adminNombres: string;
  adminApellidos: string;
  adminRut: string;
  adminEmail: string;
  adminPassword: string;
  adminTelefono: string;
  claveRegistro: string;
}

/**
 * Valida un código de activación de grupo y retorna la información inicial del grupo si es válido.
 */
export async function validateGroupCodeAction(codigo: string): Promise<{
  valid: boolean;
  grupo?: Grupo | null;
  error?: string;
}> {
  try {
    const cleanCode = codigo?.trim().toUpperCase();
    if (!cleanCode) {
      return { valid: false, error: 'Ingresa un código de activación válido.' };
    }

    const supabase = getAdminClient();
    const { data: grupo, error } = await supabase
      .from('grupos')
      .select('*')
      .eq('codigo_activacion', cleanCode)
      .maybeSingle();

    if (error || !grupo) {
      return { valid: false, error: 'Código de activación inválido o inexistente.' };
    }

    if (grupo.activado_en) {
      return { valid: false, error: 'Este grupo ya fue activado y configurado previamente.' };
    }

    return { valid: true, grupo };
  } catch (err: unknown) {
    return { valid: false, error: err instanceof Error ? err.message : 'Error al validar el código.' };
  }
}

/**
 * Procesa la activación inicial del grupo scout.
 */
export async function completeGroupSetupAction(data: SetupGroupFormData): Promise<{
  success: boolean;
  error?: string;
  subdominio?: string;
}> {
  try {
    const { valid, grupo, error: codeErr } = await validateGroupCodeAction(data.codigoActivacion);
    if (!valid || !grupo) {
      return { success: false, error: codeErr || 'Código de activación inválido.' };
    }

    if (!data.nombreOficial?.trim()) {
      return { success: false, error: 'El nombre oficial del grupo es obligatorio.' };
    }
    if (!data.adminRut || !validarRut(data.adminRut)) {
      return { success: false, error: 'El R.U.T. de la jefatura de grupo no es válido.' };
    }
    if (!data.adminEmail || !data.adminEmail.includes('@')) {
      return { success: false, error: 'El correo electrónico es inválido.' };
    }
    if (!data.adminPassword || data.adminPassword.length < 6) {
      return { success: false, error: 'La contraseña debe tener al menos 6 caracteres.' };
    }

    const supabase = getAdminClient();
    const cleanRut = data.adminRut.trim().toUpperCase().replace(/\./g, '');

    // 1. Crear usuario en auth.users
    const { data: distData } = await supabase.from('distritos').select('configuracion').limit(1).maybeSingle();
    const distConfigDomain = (distData?.configuracion as any)?.dominio;
    const authDomain = process.env.NEXT_PUBLIC_AUTH_DOMAIN || (distConfigDomain && !distConfigDomain.includes(':') ? distConfigDomain : 'distrito.cl');
    const authEmail = `${cleanRut.toLowerCase()}@${authDomain}`;

    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: authEmail,
      password: data.adminPassword,
      email_confirm: true,
      user_metadata: {
        nombres: data.adminNombres.trim(),
        apellidos: data.adminApellidos.trim(),
        real_email: data.adminEmail.trim().toLowerCase(),
      },
    });

    if (authError || !authData.user) {
      console.error('Error al crear auth para jefatura de grupo:', authError);
      return { success: false, error: authError?.message || 'No se pudo crear el usuario de jefatura.' };
    }

    const userId = authData.user.id;

    const distZona = (grupo.configuracion as any)?.branding?.zona || (grupo.configuracion as any)?.zona || 'Santiago Sur';
    const distDistrito = (grupo.configuracion as any)?.branding?.distrito || (grupo.configuracion as any)?.distrito || 'Santa Rosa';
    const zonaFinal = data.zona || distZona;
    const distritoFinal = data.distrito || distDistrito;

    // 2. Crear perfil en public.perfiles con grupo_id y cargo_grupo = 'responsable_grupo'
    const { error: perfilErr } = await supabase.from('perfiles').upsert({
      id: userId,
      nombres: data.adminNombres.trim(),
      apellidos: data.adminApellidos.trim(),
      rut: cleanRut,
      email: data.adminEmail.trim().toLowerCase(),
      telefono: data.adminTelefono?.trim() || '+56900000000',
      religion: 'Laica / No profesa',
      sexo: 'No especifica',
      fecha_nacimiento: '1990-01-01',
      direccion: data.direccionLocal || 'Local del Grupo',
      comuna: data.comuna || 'La Granja',
      nombre_grupo: data.nombreOficial.trim(),
      zona: zonaFinal,
      distrito: distritoFinal,
      rol_id: 1, // Administrador de Grupo
      grupo_id: grupo.id,
      cargo_grupo: 'responsable_grupo',
      estado: 'aprobado',
    });

    if (perfilErr) {
      console.error('Error al crear perfil de jefatura:', perfilErr);
      await supabase.auth.admin.deleteUser(userId);
      return { success: false, error: `Error al crear perfil: ${perfilErr.message}` };
    }

    // 3. Actualizar información del grupo en public.grupos
    const currentBranding = ((grupo.configuracion as any)?.branding || {}) as Record<string, any>;
    const grupoConfig = {
      ...(grupo.configuracion || {}),
      nombre_corto: data.nombreCorto || data.nombreOficial,
      slogan: data.slogan || 'Siempre Listos',
      zona: zonaFinal,
      distrito: distritoFinal,
      branding: {
        ...currentBranding,
        nombre_grupo: data.nombreOficial.trim(),
        nombre_corto: data.nombreCorto || data.nombreOficial,
        slogan: data.slogan || 'Siempre Listos',
        zona: zonaFinal,
        distrito: distritoFinal,
      },
      colores: {
        primario: data.colorPrimario || '#001558',
        secundario: data.colorSecundario || '#feb135',
      },
      unidades: data.unidadesActivas || [],
      clave_registro: data.claveRegistro || '2005',
    };

    const { error: groupUpdateErr } = await supabase
      .from('grupos')
      .update({
        nombre: data.nombreOficial.trim(),
        direccion_local: data.direccionLocal?.trim() || null,
        horarios_funcionamiento: data.horariosFuncionamiento?.trim() || null,
        historia_resumen: data.historiaResumen?.trim() || null,
        activo: true,
        activado_en: new Date().toISOString(),
        configuracion: grupoConfig,
      })
      .eq('id', grupo.id);

    if (groupUpdateErr) {
      console.error('Error al actualizar grupo:', groupUpdateErr);
      return { success: false, error: `Error al activar grupo: ${groupUpdateErr.message}` };
    }

    try {
      revalidateTag('site-config', { expire: 60 });
      revalidatePath('/', 'layout');
    } catch {
      // safe
    }

    return {
      success: true,
      subdominio: grupo.subdominio,
    };
  } catch (err: unknown) {
    console.error('Excepción general en completeGroupSetupAction:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Error al procesar la configuración del grupo.',
    };
  }
}
