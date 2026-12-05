'use server';

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54521';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

function getAdminClient() {
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function unwrapConfigString(val: unknown): string {
  if (val === null || val === undefined) return '';
  let str = typeof val === 'string' ? val.trim() : String(val).trim();
  while (str.length >= 2 && str.startsWith('"') && str.endsWith('"')) {
    try {
      const parsed = JSON.parse(str);
      if (typeof parsed === 'string') {
        str = parsed.trim();
      } else {
        break;
      }
    } catch {
      break;
    }
  }
  return str;
}

export interface ValidarClaveResult {
  valid: boolean;
  error?: string;
  matchedGrupoId?: string;
  matchedGrupoNombre?: string;
}

/**
 * Valida la clave de autorización de registro dinámicamente:
 * 1. Contra el grupo activo (si se provee grupoId / subdominio).
 * 2. Contra todos los grupos activos federados en el distrito.
 * 3. Contra configuracion_sitio (seguridad / clave_registro).
 * 4. Fallback a NEXT_PUBLIC_REGISTRATION_KEY o '2005'.
 */
export async function validarClaveRegistroAction(
  claveIngresada: string,
  grupoId?: string | number | null
): Promise<ValidarClaveResult> {
  try {
    const cleanClave = (claveIngresada || '').trim();
    if (!cleanClave) {
      return { valid: false, error: 'La clave de autorización es requerida.' };
    }

    const supabase = getAdminClient();

    // 1. Si estamos en el contexto de un grupo específico (por subdominio)
    if (grupoId) {
      const { data: grupo } = await supabase
        .from('grupos')
        .select('id, nombre, configuracion')
        .eq('id', grupoId)
        .maybeSingle();

      const claveGrupo = unwrapConfigString(
        grupo?.configuracion?.seguridad?.clave_registro ?? grupo?.configuracion?.clave_registro
      );
      if (grupo && claveGrupo) {
        if (cleanClave === claveGrupo) {
          return { valid: true, matchedGrupoId: grupo.id, matchedGrupoNombre: grupo.nombre };
        }
      }
    }

    // 2. Si no hay grupoId o la clave no coincidió con el grupo actual,
    // comprobar si coincide con la clave de alguno de los grupos activos del distrito
    const { data: todosLosGrupos } = await supabase
      .from('grupos')
      .select('id, nombre, configuracion')
      .eq('activo', true);

    if (todosLosGrupos && todosLosGrupos.length > 0) {
      for (const g of todosLosGrupos) {
        const claveG = unwrapConfigString(
          g.configuracion?.seguridad?.clave_registro ?? g.configuracion?.clave_registro
        );
        if (claveG && cleanClave === claveG) {
          return { valid: true, matchedGrupoId: g.id, matchedGrupoNombre: g.nombre };
        }
      }
    }

    // 3. Verificar configuracion_sitio a nivel de plataforma distrital
    const { data: configEntry } = await supabase
      .from('configuracion_sitio')
      .select('valor')
      .eq('categoria', 'seguridad')
      .eq('clave', 'clave_registro')
      .maybeSingle();

    const storedClave = unwrapConfigString(configEntry?.valor);
    if (storedClave) {
      if (cleanClave === storedClave) {
        return { valid: true };
      }
    }

    // 4. Fallback a variable de entorno o clave por defecto '2005'
    const fallbackEnv = (process.env.NEXT_PUBLIC_REGISTRATION_KEY || '2005').trim();
    if (cleanClave === fallbackEnv) {
      return { valid: true };
    }

    return { valid: false, error: 'Clave incorrecta. Consulta con los dirigentes de tu grupo.' };
  } catch (err) {
    console.error('Error al validar clave de registro:', err);
    return { valid: false, error: 'Error interno al validar la clave.' };
  }
}
