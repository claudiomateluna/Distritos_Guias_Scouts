import { db } from '@/lib/db'
import { supabase } from '@/lib/supabase'
import type { CampamentoPreparacion } from '@/types/campamento-preparacion'

export interface ArchivoCampamentoInput {
  id: string
  nombre: string
  tipo_mime: string
  tamano_bytes: number
  data_url: string
}

/**
 * Guarda el contenido binario (Data URL) de un adjunto o foto en Dexie (caché offline)
 * y lo sincroniza automáticamente con Supabase (multi-tenant por grupo_id).
 */
export async function guardarArchivoCampamento(
  archivo: ArchivoCampamentoInput,
  grupoId?: string | null
): Promise<void> {
  const created_at = new Date().toISOString()
  await db.campamento_archivos.put({
    id: archivo.id,
    nombre: archivo.nombre,
    tipo_mime: archivo.tipo_mime,
    tamano_bytes: archivo.tamano_bytes,
    data_url: archivo.data_url,
    created_at
  })

  try {
    const { error } = await supabase
      .from('campamento_archivos')
      .upsert(
        {
          id: archivo.id,
          grupo_id: grupoId ?? null,
          nombre: archivo.nombre,
          tipo_mime: archivo.tipo_mime,
          tamano_bytes: archivo.tamano_bytes,
          data_url: archivo.data_url,
          created_at
        },
        { onConflict: 'id' }
      )
    if (error) {
      console.warn('Error guardando archivo de campamento en Supabase:', error.message)
    }
  } catch (err) {
    console.warn('Sin conexión para subir archivo de campamento a Supabase:', err)
  }
}

/**
 * Obtiene el Data URL de un archivo: usa el embebido si existe (registros legacy),
 * luego busca en caché local Dexie y, si no está, lo descarga desde Supabase y lo cachea.
 */
export async function obtenerDataUrlArchivo(
  id: string,
  fallbackDataUrl?: string
): Promise<string | undefined> {
  if (fallbackDataUrl) return fallbackDataUrl
  const registro = await db.campamento_archivos.get(id).catch(() => undefined)
  if (registro?.data_url) return registro.data_url

  try {
    const { data, error } = await supabase
      .from('campamento_archivos')
      .select('id, nombre, tipo_mime, tamano_bytes, data_url, created_at')
      .eq('id', id)
      .maybeSingle()

    if (!error && data?.data_url) {
      await db.campamento_archivos
        .put({
          id: data.id,
          nombre: data.nombre || 'archivo',
          tipo_mime: data.tipo_mime || 'application/octet-stream',
          tamano_bytes: Number(data.tamano_bytes) || 0,
          data_url: data.data_url,
          created_at: data.created_at || new Date().toISOString()
        })
        .catch(() => {})
      return data.data_url
    }
  } catch {
    // offline fallback
  }

  return undefined
}

/**
 * Carga múltiples Data URLs en lote para miniaturas de galería (Dexie + descarga batch desde Supabase).
 */
export async function obtenerDataUrlsBatch(ids: string[]): Promise<Record<string, string>> {
  if (ids.length === 0) return {}
  const registros = await db.campamento_archivos.bulkGet(ids).catch(() => [])
  const mapa: Record<string, string> = {}
  const faltantes: string[] = []

  ids.forEach((id, idx) => {
    const reg = registros[idx]
    if (reg?.id && reg.data_url) {
      mapa[reg.id] = reg.data_url
    } else {
      faltantes.push(id)
    }
  })

  if (faltantes.length > 0) {
    try {
      const { data, error } = await supabase
        .from('campamento_archivos')
        .select('id, nombre, tipo_mime, tamano_bytes, data_url, created_at')
        .in('id', faltantes)

      if (!error && data && data.length > 0) {
        const paraCachear = data
          .filter(d => d?.id && d?.data_url)
          .map(d => ({
            id: d.id as string,
            nombre: (d.nombre as string) || 'archivo',
            tipo_mime: (d.tipo_mime as string) || 'application/octet-stream',
            tamano_bytes: Number(d.tamano_bytes) || 0,
            data_url: d.data_url as string,
            created_at: (d.created_at as string) || new Date().toISOString()
          }))

        paraCachear.forEach(item => {
          mapa[item.id] = item.data_url
        })

        if (paraCachear.length > 0) {
          await db.campamento_archivos.bulkPut(paraCachear).catch(() => {})
        }
      }
    } catch {
      // offline fallback
    }
  }

  return mapa
}

/**
 * Sube a Supabase cualquier archivo local (fotos de terrenos o PDFs de buses)
 * referenciado por un campamento rescatado desde Dexie.
 */
export async function rescatarArchivosLocalesCampamento(
  camp: CampamentoPreparacion,
  grupoId?: string | null
): Promise<void> {
  const ids = new Set<string>()
  ;(camp.cotizaciones_lugar || []).forEach(l => {
    ;(l.fotos || []).forEach(f => {
      if (f?.id) ids.add(f.id)
    })
  })
  ;(camp.cotizaciones_bus || []).forEach(b => {
    ;(b.adjuntos || []).forEach(a => {
      if (a?.id) ids.add(a.id)
    })
  })

  if (ids.size === 0) return

  try {
    const registros = await db.campamento_archivos.bulkGet(Array.from(ids))
    const validos = registros.filter((r): r is NonNullable<typeof r> => !!r?.id && !!r?.data_url)
    if (validos.length === 0) return

    await supabase.from('campamento_archivos').upsert(
      validos.map(r => ({
        id: r.id,
        grupo_id: grupoId ?? null,
        nombre: r.nombre,
        tipo_mime: r.tipo_mime,
        tamano_bytes: r.tamano_bytes,
        data_url: r.data_url,
        created_at: r.created_at || new Date().toISOString()
      })),
      { onConflict: 'id' }
    )
  } catch (err) {
    console.warn('No se pudieron rescatar archivos locales del campamento:', err)
  }
}
