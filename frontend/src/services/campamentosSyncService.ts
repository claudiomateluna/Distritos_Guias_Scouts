import { db } from '@/lib/db'
import { supabase } from '@/lib/supabase'
import { rescatarArchivosLocalesCampamento } from '@/utils/campamento-archivos'
import type { CampamentoPreparacion, CotizacionLugarItem } from '@/types/campamento-preparacion'
import type {
  CampamentoMenu,
  CampamentoPlantillaComida,
  CampamentoReceta
} from '@/types/campamento-menu'

function getKnownCloudIdsKey(grupoId?: string | null): string {
  return `campamentos_known_cloud_ids_${grupoId || 'distrito'}`
}

function loadKnownCloudIds(grupoId?: string | null): Set<string> {
  if (typeof window === 'undefined') return new Set()
  try {
    const raw = window.localStorage.getItem(getKnownCloudIdsKey(grupoId))
    if (!raw) return new Set()
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? new Set(parsed.filter((x): x is string => typeof x === 'string')) : new Set()
  } catch {
    return new Set()
  }
}

function saveKnownCloudIds(ids: Set<string>, grupoId?: string | null): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(getKnownCloudIdsKey(grupoId), JSON.stringify(Array.from(ids)))
  } catch {
    // ignore storage quota errors
  }
}

export function markCampamentoKnownInCloud(campId: string, grupoId?: string | null): void {
  const known = loadKnownCloudIds(grupoId)
  known.add(campId)
  saveKnownCloudIds(known, grupoId)
}

export function unmarkCampamentoKnownInCloud(campId: string, grupoId?: string | null): void {
  const known = loadKnownCloudIds(grupoId)
  known.delete(campId)
  saveKnownCloudIds(known, grupoId)
}

function isNewer(a?: string, b?: string): boolean {
  if (!a) return false
  if (!b) return true
  return new Date(a).getTime() > new Date(b).getTime()
}

export async function upsertCampamentoCloud(
  camp: CampamentoPreparacion,
  userId?: string,
  grupoId?: string | null
): Promise<boolean> {
  try {
    const payload: Record<string, unknown> = {
      id: camp.id,
      grupo_id: grupoId ?? null,
      nombre: camp.nombre || 'Sin nombre',
      fecha_inicio: camp.fecha_inicio || null,
      data: camp,
      updated_at: camp.updated_at || new Date().toISOString()
    }
    if (userId) {
      payload.created_by = userId
    }
    const { error } = await supabase
      .from('campamento_preparaciones')
      .upsert(payload, { onConflict: 'id' })
    if (error) {
      console.warn('Error guardando campamento en Supabase:', error.message)
      return false
    }
    markCampamentoKnownInCloud(camp.id, grupoId)
    return true
  } catch (err) {
    console.warn('Sin conexión para guardar campamento en Supabase:', err)
    return false
  }
}

export async function upsertMenuCloud(
  menu: CampamentoMenu,
  grupoId?: string | null
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('campamento_menus')
      .upsert(
        {
          id: menu.id,
          grupo_id: grupoId ?? null,
          actividad_id: menu.actividad_id || null,
          data: menu,
          updated_at: menu.updated_at || new Date().toISOString()
        },
        { onConflict: 'id' }
      )
    if (error) {
      console.warn('Error guardando menú en Supabase:', error.message)
      return false
    }
    return true
  } catch (err) {
    console.warn('Sin conexión para guardar menú en Supabase:', err)
    return false
  }
}

export async function upsertRecetaCloud(
  receta: CampamentoReceta,
  grupoId?: string | null
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('campamento_recetas')
      .upsert(
        {
          id: receta.id,
          grupo_id: grupoId ?? null,
          nombre: receta.nombre || null,
          categoria: receta.categoria_plato || receta.categorias_plato?.[0] || null,
          data: receta,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'id' }
      )
    if (error) {
      console.warn('Error guardando receta en Supabase:', error.message)
      return false
    }
    return true
  } catch {
    return false
  }
}

export async function deleteRecetaCloud(recetaId: string): Promise<void> {
  try {
    await supabase.from('campamento_recetas').delete().eq('id', recetaId)
  } catch {
    // offline fallback
  }
}

export async function upsertPlantillaCloud(
  plantilla: CampamentoPlantillaComida,
  grupoId?: string | null
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('campamento_plantillas')
      .upsert(
        {
          id: plantilla.id,
          grupo_id: grupoId ?? null,
          nombre: plantilla.nombre || null,
          data: plantilla,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'id' }
      )
    if (error) {
      console.warn('Error guardando plantilla en Supabase:', error.message)
      return false
    }
    return true
  } catch {
    return false
  }
}

export async function deletePlantillaCloud(plantillaId: string): Promise<void> {
  try {
    await supabase.from('campamento_plantillas').delete().eq('id', plantillaId)
  } catch {
    // offline fallback
  }
}

export async function upsertLugarHistoricoCloud(
  lugar: CotizacionLugarItem,
  grupoId?: string | null
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('campamento_lugares_historico')
      .upsert(
        {
          id: lugar.id,
          grupo_id: grupoId ?? null,
          nombre: lugar.nombre_lugar || null,
          data: lugar,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'id' }
      )
    if (error) {
      console.warn('Error guardando lugar histórico en Supabase:', error.message)
      return false
    }
    return true
  } catch {
    return false
  }
}

export async function deleteLugaresHistoricoCloud(ids: string[]): Promise<void> {
  if (ids.length === 0) return
  try {
    await supabase.from('campamento_lugares_historico').delete().in('id', ids)
  } catch {
    // offline fallback
  }
}

export async function deleteCampamentoCloud(
  campId: string,
  menuId?: string,
  grupoId?: string | null
): Promise<void> {
  try {
    await supabase.from('campamento_preparaciones').delete().eq('id', campId)
    unmarkCampamentoKnownInCloud(campId, grupoId)
    const menuIds = Array.from(new Set([menuId, `menu-${campId}`].filter(Boolean) as string[]))
    if (menuIds.length > 0) {
      await supabase.from('campamento_menus').delete().in('id', menuIds)
    }
  } catch (err) {
    console.warn('Error eliminando campamento en Supabase:', err)
  }
}

/**
 * Carga campamentos desde Supabase filtrados por ámbito (Distrito o Grupo)
 * y rescata automáticamente cualquier campamento que exista solo en el Dexie local.
 */
export async function fetchAndSyncCampamentos(
  userId?: string,
  grupoId?: string | null
): Promise<{ campamentos: CampamentoPreparacion[]; rescuedCount: number }> {
  const locales = await db.campamento_preparaciones.toArray().catch(() => [] as CampamentoPreparacion[])
  const localMap = new Map(locales.map(c => [c.id, c]))

  try {
    let query = supabase
      .from('campamento_preparaciones')
      .select('id, data, updated_at')
      .order('updated_at', { ascending: false })

    query = grupoId ? query.eq('grupo_id', grupoId) : query.is('grupo_id', null)

    const { data, error } = await query

    if (error) {
      console.warn('No se pudieron cargar campamentos desde Supabase (usando caché local):', error.message)
      return { campamentos: locales, rescuedCount: 0 }
    }

    const knownCloudIds = loadKnownCloudIds(grupoId)
    const remoteMap = new Map<string, CampamentoPreparacion>()
    for (const row of data || []) {
      const camp = row.data as CampamentoPreparacion
      if (camp?.id) {
        remoteMap.set(camp.id, { ...camp, updated_at: row.updated_at || camp.updated_at })
        knownCloudIds.add(camp.id)
      }
    }

    let rescuedCount = 0
    for (const localCamp of locales) {
      const remoteCamp = remoteMap.get(localCamp.id)
      if (!remoteCamp) {
        if (knownCloudIds.has(localCamp.id)) {
          knownCloudIds.delete(localCamp.id)
          continue
        }
        const ok = await upsertCampamentoCloud(localCamp, userId, grupoId)
        remoteMap.set(localCamp.id, localCamp)
        if (ok) {
          knownCloudIds.add(localCamp.id)
          rescuedCount++

          const localMenu =
            (localCamp.menu_id ? await db.campamento_menus.get(localCamp.menu_id) : undefined) ||
            (await db.campamento_menus.where('actividad_id').equals(localCamp.id).first()) ||
            (await db.campamento_menus.get(`menu-${localCamp.id}`))
          if (localMenu) {
            await upsertMenuCloud(localMenu, grupoId)
          }
          await rescatarArchivosLocalesCampamento(localCamp, grupoId)
        }
      } else if (isNewer(localCamp.updated_at, remoteCamp.updated_at)) {
        const ok = await upsertCampamentoCloud(localCamp, userId, grupoId)
        if (ok) {
          remoteMap.set(localCamp.id, localCamp)
          await rescatarArchivosLocalesCampamento(localCamp, grupoId)
        }
      }
    }

    saveKnownCloudIds(knownCloudIds, grupoId)

    const merged = Array.from(remoteMap.values()).sort((a, b) =>
      (b.updated_at || '').localeCompare(a.updated_at || '')
    )

    if (merged.length > 0) {
      await db.campamento_preparaciones.bulkPut(merged).catch(() => {})
    }
    for (const localId of localMap.keys()) {
      if (!remoteMap.has(localId)) {
        await db.campamento_preparaciones.delete(localId).catch(() => {})
      }
    }

    return { campamentos: merged, rescuedCount }
  } catch (err) {
    console.warn('Error de red al sincronizar campamentos (usando caché local):', err)
    return { campamentos: locales, rescuedCount: 0 }
  }
}

export async function fetchAndSyncMenu(
  actividadId: string,
  menuId?: string,
  grupoId?: string | null
): Promise<CampamentoMenu | undefined> {
  const localMenu =
    (menuId ? await db.campamento_menus.get(menuId).catch(() => undefined) : undefined) ||
    (await db.campamento_menus.where('actividad_id').equals(actividadId).first().catch(() => undefined)) ||
    (await db.campamento_menus.get(`menu-${actividadId}`).catch(() => undefined))

  try {
    const candidateIds = Array.from(new Set([menuId, `menu-${actividadId}`].filter(Boolean) as string[]))
    let query = supabase
      .from('campamento_menus')
      .select('id, data, updated_at')
      .or(`actividad_id.eq.${actividadId},id.in.(${candidateIds.join(',')})`)
      .order('updated_at', { ascending: false })
      .limit(1)

    query = grupoId ? query.eq('grupo_id', grupoId) : query.is('grupo_id', null)

    const { data, error } = await query

    if (!error && data && data.length > 0) {
      const remoteMenu = data[0].data as CampamentoMenu
      if (localMenu && isNewer(localMenu.updated_at, data[0].updated_at)) {
        await upsertMenuCloud(localMenu, grupoId)
        return localMenu
      }
      await db.campamento_menus.put(remoteMenu).catch(() => {})
      return remoteMenu
    }

    if (!error && localMenu) {
      await upsertMenuCloud(localMenu, grupoId)
    }
  } catch {
    // offline fallback
  }

  return localMenu
}

export async function fetchAndSyncRecetas(grupoId?: string | null): Promise<CampamentoReceta[]> {
  const locales = await db.campamento_recetas.toArray().catch(() => [] as CampamentoReceta[])
  try {
    let query = supabase.from('campamento_recetas').select('id, data')
    query = grupoId ? query.eq('grupo_id', grupoId) : query.is('grupo_id', null)
    const { data, error } = await query
    if (error) return locales

    const map = new Map<string, CampamentoReceta>()
    for (const row of data || []) {
      const r = row.data as CampamentoReceta
      if (r?.id) map.set(r.id, r)
    }

    for (const loc of locales) {
      if (!map.has(loc.id) && !loc.id.startsWith('rec-')) {
        await upsertRecetaCloud(loc, grupoId)
        map.set(loc.id, loc)
      }
    }

    const merged = Array.from(map.values())
    if (merged.length > 0) {
      await db.campamento_recetas.bulkPut(merged).catch(() => {})
      return merged
    }
  } catch {
    // offline fallback
  }
  return locales
}

export async function fetchAndSyncPlantillas(grupoId?: string | null): Promise<CampamentoPlantillaComida[]> {
  const locales = await db.campamento_plantillas.toArray().catch(() => [] as CampamentoPlantillaComida[])
  try {
    let query = supabase.from('campamento_plantillas').select('id, data')
    query = grupoId ? query.eq('grupo_id', grupoId) : query.is('grupo_id', null)
    const { data, error } = await query
    if (error) return locales

    const map = new Map<string, CampamentoPlantillaComida>()
    for (const row of data || []) {
      const p = row.data as CampamentoPlantillaComida
      if (p?.id) map.set(p.id, p)
    }

    for (const loc of locales) {
      if (!map.has(loc.id) && !loc.id.startsWith('plt-')) {
        await upsertPlantillaCloud(loc, grupoId)
        map.set(loc.id, loc)
      }
    }

    const merged = Array.from(map.values())
    if (merged.length > 0) {
      await db.campamento_plantillas.bulkPut(merged).catch(() => {})
      return merged
    }
  } catch {
    // offline fallback
  }
  return locales
}

export async function fetchAndSyncLugaresHistorico(grupoId?: string | null): Promise<CotizacionLugarItem[]> {
  const locales = await db.campamento_lugares_historico.toArray().catch(() => [] as CotizacionLugarItem[])
  try {
    let query = supabase.from('campamento_lugares_historico').select('id, data')
    query = grupoId ? query.eq('grupo_id', grupoId) : query.is('grupo_id', null)
    const { data, error } = await query
    if (error) return locales

    const map = new Map<string, CotizacionLugarItem>()
    for (const row of data || []) {
      const l = row.data as CotizacionLugarItem
      if (l?.id) map.set(l.id, l)
    }

    for (const loc of locales) {
      if (!map.has(loc.id)) {
        await upsertLugarHistoricoCloud(loc, grupoId)
        map.set(loc.id, loc)
      }
    }

    const merged = Array.from(map.values())
    if (merged.length > 0) {
      await db.campamento_lugares_historico.bulkPut(merged).catch(() => {})
      return merged
    }
  } catch {
    // offline fallback
  }
  return locales
}
