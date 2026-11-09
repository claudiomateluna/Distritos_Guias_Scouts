// @vitest-environment node
import { describe, it, expect } from 'vitest'

interface TabDef {
  key: string
  label: string
  isDistritoOnly?: boolean
  isGroupOnly?: boolean
  alwaysShow?: boolean
}

const tabs: TabDef[] = [
  { key: 'ficha', label: 'Ficha', alwaysShow: true },
  { key: 'grupos', label: 'Grupos', isDistritoOnly: true },
  { key: 'unidad', label: 'Unidad', isGroupOnly: true },
  { key: 'usuarios', label: 'Miembros', isGroupOnly: true },
  { key: 'actas', label: 'Actas' },
  { key: 'tesoreria', label: 'Tesoreria' },
  { key: 'ciclo', label: 'Ciclo', isGroupOnly: true },
  { key: 'articulos', label: 'Articulos' },
  { key: 'tally', label: 'Bitacora', isGroupOnly: true },
  { key: 'progresion', label: 'Progresion', alwaysShow: true, isGroupOnly: true },
  { key: 'inventario', label: 'Inventario' },
  { key: 'campamentos', label: 'Campamentos', isGroupOnly: true },
]

function filterTabsForContext(isDistrito: boolean) {
  return tabs.filter((tab) => {
    if (tab.isDistritoOnly && !isDistrito) return false
    if (tab.isGroupOnly && isDistrito) return false
    return true
  }).map((t) => t.key)
}

describe('Contexto Dual del Panel (Distrito vs Grupo)', () => {
  it('En modo Distrito muestra gestión de grupos y oculta pestañas exclusivas de ramas locales', () => {
    const visible = filterTabsForContext(true)

    expect(visible).toContain('grupos')
    expect(visible).toContain('actas')
    expect(visible).toContain('tesoreria')
    expect(visible).toContain('inventario')
    expect(visible).toContain('articulos')
    expect(visible).toContain('ficha')

    // Ocultas en Distrito Apex
    expect(visible).not.toContain('unidad')
    expect(visible).not.toContain('ciclo')
    expect(visible).not.toContain('tally')
    expect(visible).not.toContain('campamentos')
  })

  it('En modo Grupo muestra las unidades, ciclo, bitácora y oculta la gestión distrital de grupos', () => {
    const visible = filterTabsForContext(false)

    expect(visible).not.toContain('grupos')

    // Visibles en subdominio de Grupo
    expect(visible).toContain('ficha')
    expect(visible).toContain('unidad')
    expect(visible).toContain('usuarios')
    expect(visible).toContain('actas')
    expect(visible).toContain('tesoreria')
    expect(visible).toContain('ciclo')
    expect(visible).toContain('tally')
    expect(visible).toContain('progresion')
    expect(visible).toContain('inventario')
    expect(visible).toContain('campamentos')
  })
})
