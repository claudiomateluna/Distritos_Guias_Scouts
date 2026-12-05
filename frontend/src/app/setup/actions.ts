'use server';

import { createClient } from '@supabase/supabase-js';
import { revalidateTag, revalidatePath } from 'next/cache';
import { validarRut, normalizeRut, validarEmail, validarTelefonoChileno } from '@/lib/validation-utils';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54521';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

function getAdminClient() {
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export interface FirstRunStatus {
  isFirstRun: boolean;
  distritoCount: number;
  adminCount: number;
}

export interface SetupDistrictFormData {
  nombreDistrito: string;
  slugDistrito: string;
  region: string;
  zona: string;
  sloganDistrital: string;
  misionDistrital: string;
  lemaDistrital?: string;
  dominioRaiz: string;
  emailContacto: string;
  adminNombres: string;
  adminApellidos: string;
  adminRut: string;
  adminEmail: string;
  adminPassword: string;
  adminTelefono: string;
  cargoDistrital: string;
}

/**
 * Consulta si el sistema se encuentra en estado de Primer Uso Distrital (0 distritos o 0 administradores distritales).
 */
export async function checkIsFirstRun(): Promise<FirstRunStatus> {
  try {
    const supabase = getAdminClient();

    const { count: distCount } = await supabase
      .from('distritos')
      .select('*', { count: 'exact', head: true });

    const { count: adminCount } = await supabase
      .from('perfiles')
      .select('*', { count: 'exact', head: true })
      .eq('rol_id', 1)
      .is('grupo_id', null);

    const dCount = distCount || 0;
    const aCount = adminCount || 0;

    return {
      isFirstRun: dCount === 0 || aCount === 0,
      distritoCount: dCount,
      adminCount: aCount,
    };
  } catch (err) {
    console.error('Excepción al consultar primer uso distrital:', err);
    return { isFirstRun: false, distritoCount: 1, adminCount: 1 };
  }
}

/**
 * Procesa y finaliza el Asistente de Configuración Inicial del Distrito.
 */
export async function completeDistrictSetupAction(data: SetupDistrictFormData): Promise<{
  success: boolean;
  error?: string;
  authRut?: string;
}> {
  try {
    const { isFirstRun } = await checkIsFirstRun();
    if (!isFirstRun) {
      return {
        success: false,
        error: 'El distrito ya fue configurado previamente. El asistente inicial está deshabilitado por seguridad.',
      };
    }

    if (!data.nombreDistrito?.trim()) {
      return { success: false, error: 'El nombre del distrito es obligatorio.' };
    }
    if (!data.adminRut || !validarRut(data.adminRut)) {
      return { success: false, error: 'El R.U.T. de la jefatura distrital no es válido.' };
    }
    if (!data.adminEmail || !validarEmail(data.adminEmail)) {
      return { success: false, error: 'El correo electrónico de la jefatura distrital no tiene un formato válido.' };
    }
    if (data.emailContacto && !validarEmail(data.emailContacto)) {
      return { success: false, error: 'El correo de contacto institucional no tiene un formato válido.' };
    }
    if (data.adminTelefono && !validarTelefonoChileno(data.adminTelefono)) {
      return { success: false, error: 'El teléfono de contacto debe tener 9 dígitos (+56 9 XXXX XXXX).' };
    }
    if (!data.adminPassword || data.adminPassword.length < 6) {
      return { success: false, error: 'La contraseña debe tener al menos 6 caracteres.' };
    }

    const supabase = getAdminClient();
    const cleanRut = normalizeRut(data.adminRut) || data.adminRut.trim().toUpperCase().replace(/\./g, '');
    const cleanSlug = data.slugDistrito?.trim() || data.nombreDistrito.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, '-');

    const sloganVal = (data.sloganDistrital || 'Siempre Guia - Siempre Scout').trim();
    const misionVal = (data.misionDistrital || data.lemaDistrital || 'Coordinando la acción educativa y el servicio scout de nuestros grupos.').trim();

    // 1. Crear Distrito en public.distritos
    const { data: distritoData, error: distritoError } = await supabase
      .from('distritos')
      .insert({
        nombre: data.nombreDistrito.trim(),
        slug: cleanSlug,
        region: data.region?.trim() || 'Región Metropolitana',
        lema: sloganVal,
        logo_url: '/agsch.svg',
        configuracion: {
          dominio: data.dominioRaiz?.trim() || 'distrito.cl',
          email_contacto: data.emailContacto?.trim() || data.adminEmail.trim(),
          zona: data.zona?.trim() || 'Zona Scout',
          slogan: sloganVal,
          mision: misionVal,
        },
      })
      .select('id')
      .single();

    if (distritoError) {
      console.error('Error al insertar distrito:', distritoError);
      return { success: false, error: `Error al crear distrito: ${distritoError.message}` };
    }

    // 2. Crear Superadministrador en auth.users
    const authDomain = process.env.NEXT_PUBLIC_AUTH_DOMAIN || data.dominioRaiz || 'distrito.internal';
    const authInternalEmail = `${cleanRut.toLowerCase()}@${authDomain}`;

    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: authInternalEmail,
      password: data.adminPassword,
      email_confirm: true,
      user_metadata: {
        nombres: data.adminNombres.trim(),
        apellidos: data.adminApellidos.trim(),
        real_email: data.adminEmail.trim().toLowerCase(),
      },
    });

    if (authError || !authData.user) {
      console.error('Error al crear usuario auth distrital:', authError);
      await supabase.from('distritos').delete().eq('id', distritoData.id);
      return { success: false, error: authError?.message || 'No se pudo crear la cuenta del administrador distrital.' };
    }

    const userId = authData.user.id;

    // 3. Crear Perfil en public.perfiles con atributos distritales
    const { error: perfilError } = await supabase.from('perfiles').upsert({
      id: userId,
      nombres: data.adminNombres.trim(),
      apellidos: data.adminApellidos.trim(),
      rut: cleanRut,
      email: data.adminEmail.trim().toLowerCase(),
      telefono: data.adminTelefono?.trim() || '+56900000000',
      religion: 'Laica / No profesa',
      sexo: 'No especifica',
      fecha_nacimiento: '1985-01-01',
      direccion: 'Sede Distrital',
      comuna: data.zona || 'Santiago',
      rol_id: 1, // Superadmin
      grupo_id: null, // Pertenece al Distrito Apex
      es_equipo_distrital: true,
      cargo_distrital: data.cargoDistrital?.trim() || 'Director de Distrito',
      estado: 'aprobado',
    });

    if (perfilError) {
      console.error('Error al guardar perfil admin distrital:', perfilError);
      await supabase.auth.admin.deleteUser(userId);
      await supabase.from('distritos').delete().eq('id', distritoData.id);
      return { success: false, error: `Error al crear perfil distrital: ${perfilError.message}` };
    }

    // 4. Guardar configuración distrital en public.configuracion_sitio (grupo_id = NULL)
    const brandingEntries = [
      { categoria: 'branding', clave: 'pretitulo', valor: 'Distrito Guías y Scouts', descripcion: 'Texto sobre el nombre institucional' },
      { categoria: 'branding', clave: 'nombre_grupo', valor: data.nombreDistrito.trim(), descripcion: 'Nombre del Distrito' },
      { categoria: 'branding', clave: 'nombre_corto', valor: data.nombreDistrito.trim(), descripcion: 'Nombre corto distrital' },
      { categoria: 'branding', clave: 'slogan', valor: sloganVal, descripcion: 'Slogan del encabezado' },
      { categoria: 'branding', clave: 'mision', valor: misionVal, descripcion: 'Misión distrital' },
      { categoria: 'branding', clave: 'lema', valor: sloganVal, descripcion: 'Lema distrital (compatibilidad)' },
      { categoria: 'branding', clave: 'zona', valor: (data.zona || 'Zona').trim(), descripcion: 'Zona oficial' },
      { categoria: 'branding', clave: 'distrito', valor: data.nombreDistrito.trim(), descripcion: 'Distrito oficial' },
      { categoria: 'seo', clave: 'title', valor: `${data.nombreDistrito.trim()} - Asociación de Guías y Scouts de Chile`, descripcion: 'Título SEO Distrital' },
      { categoria: 'seo', clave: 'description', valor: `Portal oficial del ${data.nombreDistrito.trim()}. ${misionVal}`, descripcion: 'Descripción SEO' },
    ];

    for (const entry of brandingEntries) {
      await supabase.from('configuracion_sitio').upsert(
        {
          categoria: entry.categoria,
          clave: entry.clave,
          valor: JSON.stringify(entry.valor),
          descripcion: entry.descripcion,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'categoria,clave' }
      );
    }

    try {
      revalidateTag('site-config', { expire: 60 });
      revalidatePath('/', 'layout');
    } catch {
      // safe
    }

    return {
      success: true,
      authRut: cleanRut,
    };
  } catch (err: unknown) {
    console.error('Excepción general en completeDistrictSetupAction:', err);
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Error inesperado al inicializar el distrito.',
    };
  }
}
