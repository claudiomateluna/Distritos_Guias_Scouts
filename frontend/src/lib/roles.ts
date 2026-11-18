/**
 * Roles y permisos centralizados para Grupo Scout Nua Mana.
 *
 * ANTES: magic numbers dispersos en 101+ ubicaciones.
 * AHORA: una sola fuente de verdad.
 *
 * Para migrar un archivo existente:
 * 1. Reemplazar `[1, 2, 3].includes(perfil.rol_id)` → `isDirectivo(perfil)`
 * 2. Reemplazar `[9, 10, 11, 12, 13].includes(...)` → `isNNJ(perfil)`
 * 3. Reemplazar `rol_id === 1` → `hasRole(perfil, Rol.Admin)`
 * 4. Reemplazar `rol_id <= 8` → `canSeeTreasury(perfil)`
 */

// ── IDs de rol ──────────────────────────────────────────────────────────────

export enum Rol {
  Admin = 1,
  Dirigente = 2,
  Guiadora = 3,
  DirectivaPadres4 = 4,
  DirectivaPadres5 = 5,
  DirectivaPadres6 = 6,
  DirectivaPadres7 = 7,
  Apoderado = 8,
  NNJ1 = 9,
  NNJ2 = 10,
  NNJ3 = 11,
  NNJ4 = 12,
  NNJ5 = 13,
  Restringido = 14,
  NNJ6 = 15,
  Golondrina = 15,
}

// ── Helpers de verificación de rol ──────────────────────────────────────────

/** Verifica si un perfil tiene un rol específico. */
export function hasRole(perfil: { rol_id: number | null }, rol: Rol): boolean {
  return perfil.rol_id === rol
}

/** Verifica si un perfil tiene alguno de los roles indicados. */
export function hasAnyRole(perfil: { rol_id: number | null }, roles: Rol[]): boolean {
  return roles.includes(perfil.rol_id as Rol)
}

// ── Grupos de permisos (reemplazan los includes mágicos) ───────────────────

/**
 * Admin + Dirigente + Guiadora.
 * Pueden ver: unidad, grupo, actas, inventario, ciclo, artículos, tally.
 */
export function isDirectivo(perfil: { rol_id: number | null }): boolean {
  return hasAnyRole(perfil, [Rol.Admin, Rol.Dirigente, Rol.Guiadora])
}

/**
 * Niños, Niñas y Jóvenes (roles 9-13).
 * Ven: ciclo, artículos, tally, progresión propia.
 */
export function isNNJ(perfil: { rol_id: number | null }): boolean {
  return hasAnyRole(perfil, [
    Rol.NNJ1, Rol.NNJ2, Rol.NNJ3, Rol.NNJ4, Rol.NNJ5, Rol.NNJ6,
  ])
}

/** Es Golondrina (rol 15). */
export function isGolondrina(perfil: { rol_id: number | null }): boolean {
  return perfil.rol_id === Rol.Golondrina
}

/** Dirigente o Guiadora (roles 2-3). */
export function isDirigenteOrGuiadora(perfil: { rol_id: number | null }): boolean {
  return hasAnyRole(perfil, [Rol.Dirigente, Rol.Guiadora])
}

/** Directiva de Padres (roles 4-7). */
export function isDirectivaPadres(perfil: { rol_id: number | null }): boolean {
  return hasAnyRole(perfil, [
    Rol.DirectivaPadres4, Rol.DirectivaPadres5,
    Rol.DirectivaPadres6, Rol.DirectivaPadres7,
  ])
}

/**
 * Adultos que pueden ver pupilos (roles 2-8).
 * Incluye Dirigentes, Guiadoras, Directiva y Apoderados.
 */
export function isAdultoConPupilos(perfil: { rol_id: number | null }): boolean {
  return hasAnyRole(perfil, [
    Rol.Dirigente, Rol.Guiadora,
    Rol.DirectivaPadres4, Rol.DirectivaPadres5,
    Rol.DirectivaPadres6, Rol.DirectivaPadres7,
    Rol.Apoderado,
  ])
}

/** NNJ con agenda (roles 12-13 — beneficiaries mayores). */
export function isNNJConAgenda(perfil: { rol_id: number | null }): boolean {
  return hasAnyRole(perfil, [Rol.NNJ4, Rol.NNJ5])
}

// ── Permisos de funcionalidad ──────────────────────────────────────────────

/** Puede ver el modulo de Tesoreria (roles <= 8). */
export function canSeeTreasury(perfil: { rol_id: number | null }): boolean {
  return (perfil.rol_id ?? 0) <= Rol.Apoderado
}

/** Puede crear/editar en Tesoreria (roles <= 7). */
export function canActionTreasury(perfil: { rol_id: number | null }): boolean {
  return (perfil.rol_id ?? 0) <= Rol.DirectivaPadres7
}

/** No tiene restricciones de pestanas (excluido: role 14). */
export function canSeeAllTabs(perfil: { rol_id: number | null }): boolean {
  return perfil.rol_id !== Rol.Restringido
}

/** Es Administrador (rol 1). */
export function isAdmin(perfil: { rol_id: number | null }): boolean {
  return perfil.rol_id === Rol.Admin
}

/** Es Apoderado (rol 8). */
export function isApoderado(perfil: { rol_id: number | null }): boolean {
  return perfil.rol_id === Rol.Apoderado
}

/** Verifica si un perfil tiene estado 'inactivo'. */
export function isInactive(perfil: { estado?: string | null }): boolean {
  return perfil?.estado === 'inactivo'
}

/**
 * Puede ver la progresion de otro miembro.
 * Directivos (1-3) siempre. Apoderados (8) solo de sus pupilos.
 * NNJ (9-13) y Restringido (14) ven solo la suya.
 */
export function canViewOthersProgression(perfil: { rol_id: number | null }): boolean {
  return isDirectivo(perfil) || isApoderado(perfil)
}

/**
 * Puede sincronizar datos offline (preparar campamento).
 * Solo Directivos.
 */
export function canSyncOffline(perfil: { rol_id: number | null }): boolean {
  return isDirectivo(perfil)
}

/**
 * Puede programar actividades.
 * Solo Directivos.
 */
export function canProgramActivity(perfil: { rol_id: number | null }): boolean {
  return isDirectivo(perfil)
}

/**
 * Puede eliminar usuarios.
 * Solo Admin.
 */
export function canDeleteUser(perfil: { rol_id: number | null }): boolean {
  return isAdmin(perfil)
}

/**
 * Puede ver miembros del grupo completo.
 * Solo Directivos.
 */
export function canSeeGroupMembers(perfil: { rol_id: number | null }): boolean {
  return isDirectivo(perfil)
}

/**
 * Puede ver articulos propios (NNJ) o todos (Directivo).
 */
export function canSeeAllArticles(perfil: { rol_id: number | null }): boolean {
  return isDirectivo(perfil)
}

/**
 * Puede cerrar recaudaciones.
 * Solo roles <= 7 (no Apoderados ni NNJ).
 */
export function canCloseRecaudacion(perfil: { rol_id: number | null }): boolean {
  return canActionTreasury(perfil)
}

/**
 * Puede gestionar inventario (crear, editar, eliminar).
 * Solo Directivos.
 */
export function canManageInventory(perfil: { rol_id: number | null }): boolean {
  return isDirectivo(perfil)
}

/**
 * Puede crear actas.
 * Solo Directivos (roles 1-3).
 */
export function canCreateActa(perfil: { rol_id: number | null }): boolean {
  return isDirectivo(perfil)
}

// ── Multi-Tenant y Matriz Distrito vs Grupo ────────────────────────────────

/**
 * Administrador de Distrito: rol Admin (1) sin grupo específico (grupo_id null).
 * Solo administra el sitio superior del distrito y no tiene acceso privado a cada grupo.
 */
export function isDistritoAdmin(perfil: { rol_id: number | null; grupo_id?: string | null }): boolean {
  return perfil.rol_id === Rol.Admin && !perfil.grupo_id
}

/**
 * Administrador de Grupo: rol Admin (1) asignado a un grupo específico.
 * Solo administra el sitio de su grupo, no otros grupos ni el distrito.
 */
export function isGrupoAdmin(perfil: { rol_id: number | null; grupo_id?: string | null }, grupoId?: string | null): boolean {
  if (perfil.rol_id !== Rol.Admin || !perfil.grupo_id) return false
  return !grupoId || perfil.grupo_id === grupoId
}

/**
 * Staff Distrital: Dirigentes y guiadoras (o directores) con asignación en el equipo distrital.
 * En el distrito pueden ingresar información (actas, tesorería, artículos, inventario distrital).
 */
export function isStaffDistrital(perfil: {
  rol_id: number | null
  es_equipo_distrital?: boolean | null
  cargo_distrital?: string | null
  grupo_id?: string | null
}): boolean {
  return Boolean(perfil.es_equipo_distrital || perfil.cargo_distrital || isDistritoAdmin(perfil))
}

/**
 * Valida si el usuario puede administrar el CMS (/administracion) según su rol y ámbito:
 * - Admin Distrital (grupo_id null): solo administra el distrito (no grupos privados ajenos).
 * - Admin de Grupo (grupo_id != null): administra su propio grupo (tanto por URL directa como en su subdominio, pero nunca grupos ajenos).
 */
export function canManageCMS(
  perfil: { rol_id: number | null; grupo_id?: string | null },
  isDistrito: boolean,
  currentGrupoId?: string | null
): boolean {
  if (perfil.rol_id !== Rol.Admin) return false
  if (perfil.grupo_id) {
    if (!isDistrito && currentGrupoId && currentGrupoId !== perfil.grupo_id) {
      return false
    }
    return true
  }
  return isDistrito
}

/**
 * Valida si el usuario puede crear/accionar en Tesorería según el ámbito:
 * - En Distrito: Solo Staff Distrital.
 * - En Grupo: Directivos del grupo.
 */
export function canActionTreasuryInTenant(
  perfil: { rol_id: number | null; grupo_id?: string | null; es_equipo_distrital?: boolean | null; cargo_distrital?: string | null },
  isDistrito: boolean,
  currentGrupoId?: string | null
): boolean {
  if (isDistrito) {
    return isStaffDistrital(perfil)
  }
  return canActionTreasury(perfil) && (!currentGrupoId || perfil.grupo_id === currentGrupoId)
}

/**
 * Valida si el usuario puede crear Actas según el ámbito:
 * - En Distrito: Solo Staff Distrital.
 * - En Grupo: Directivos del grupo.
 */
export function canCreateActaInTenant(
  perfil: { rol_id: number | null; grupo_id?: string | null; es_equipo_distrital?: boolean | null; cargo_distrital?: string | null },
  isDistrito: boolean,
  currentGrupoId?: string | null
): boolean {
  if (isDistrito) {
    return isStaffDistrital(perfil)
  }
  return isDirectivo(perfil) && (!currentGrupoId || perfil.grupo_id === currentGrupoId)
}

/**
 * Valida si el usuario puede gestionar Inventario según el ámbito:
 * - En Distrito: Solo Staff Distrital.
 * - En Grupo: Directivos del grupo.
 */
export function canManageInventoryInTenant(
  perfil: { rol_id: number | null; grupo_id?: string | null; es_equipo_distrital?: boolean | null; cargo_distrital?: string | null },
  isDistrito: boolean,
  currentGrupoId?: string | null
): boolean {
  if (isDistrito) {
    return isStaffDistrital(perfil)
  }
  return isDirectivo(perfil) && (!currentGrupoId || perfil.grupo_id === currentGrupoId)
}

/**
 * Valida si un artículo puede publicarse directamente:
 * - En Distrito: Solo Staff Distrital. Dirigentes y guiadoras no staff quedan como 'borrador'.
 * - En Grupo: Directivos del grupo.
 */
export function canPublishDirectArticle(
  perfil: { rol_id: number | null; grupo_id?: string | null; es_equipo_distrital?: boolean | null; cargo_distrital?: string | null },
  isDistrito: boolean,
  currentGrupoId?: string | null
): boolean {
  if (isDistrito) {
    return isStaffDistrital(perfil)
  }
  return isDirectivo(perfil) && (!currentGrupoId || perfil.grupo_id === currentGrupoId)
}

/**
 * Obtiene el array de IDs de rol para un grupo de permisos.
 * Util para queries Supabase: `.in('rol_id', getRoleIds('directivos'))`
 */
export function getRoleIds(group: 'directivos' | 'nnj' | 'directivaPadres' | 'adultos' | 'dirigentes'): number[] {
  switch (group) {
    case 'directivos':
      return [Rol.Admin, Rol.Dirigente, Rol.Guiadora]
    case 'nnj':
      return [Rol.NNJ1, Rol.NNJ2, Rol.NNJ3, Rol.NNJ4, Rol.NNJ5, Rol.NNJ6]
    case 'directivaPadres':
      return [Rol.DirectivaPadres4, Rol.DirectivaPadres5, Rol.DirectivaPadres6, Rol.DirectivaPadres7]
    case 'adultos':
      return [Rol.Dirigente, Rol.Guiadora, Rol.DirectivaPadres4, Rol.DirectivaPadres5, Rol.DirectivaPadres6, Rol.DirectivaPadres7, Rol.Apoderado]
    case 'dirigentes':
      return [Rol.Dirigente, Rol.Guiadora]
  }
}
