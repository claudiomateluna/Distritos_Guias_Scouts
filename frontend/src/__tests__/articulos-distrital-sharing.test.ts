// @vitest-environment node
import { describe, it, expect, vi } from 'vitest'
import { buildListingQuery, type BlogFilters } from '@/lib/blog-listing'

function createMockSupabase() {
  const queryObj: any = {
    filters: [] as string[],
    selectStr: '',
    fromTable: '',
    select(s: string) {
      this.selectStr = s
      return this
    },
    eq(col: string, val: any) {
      this.filters.push(`eq:${col}=${val}`)
      return this
    },
    or(condition: string) {
      this.filters.push(`or:${condition}`)
      return this
    },
    order() {
      return this
    },
    range() {
      return this
    },
    abortSignal() {
      return this
    },
  }

  const client: any = {
    from(table: string) {
      queryObj.fromTable = table
      return queryObj
    },
  }

  return { client, queryObj }
}

describe('Sindicación de Artículos Distritales (Multi-Tenant)', () => {
  const dummyFilters: BlogFilters = {
    q: '',
    category: 'todas',
    unidades: '',
    areas: '',
    tag: '',
    metaKey: '',
    metaValue: '',
    objEd: '',
  }

  it('Incluye artículos propios del grupo Y artículos distritales (grupo_id IS NULL) cuando se pasa grupoId', () => {
    const { client, queryObj } = createMockSupabase()
    const grupoId = 'g1000000-0000-0000-0000-000000000001'

    buildListingQuery(client, dummyFilters, 0, grupoId)

    expect(queryObj.fromTable).toBe('articulos')
    expect(queryObj.filters).toContain('eq:estado=publicado')
    expect(queryObj.filters).toContain(`or:grupo_id.eq.${grupoId},grupo_id.is.null`)
  })

  it('Mantiene compatibilidad hacia atrás cuando no se proporciona grupoId (sin filtro OR de grupo)', () => {
    const { client, queryObj } = createMockSupabase()

    buildListingQuery(client, dummyFilters, 0)

    expect(queryObj.fromTable).toBe('articulos')
    expect(queryObj.filters).toContain('eq:estado=publicado')
    const hasGroupFilter = queryObj.filters.some((f: string) => f.includes('grupo_id'))
    expect(hasGroupFilter).toBe(false)
  })

  it('Incluye la columna grupo_id en el select para poder renderizar la insignia distrital', () => {
    const { client, queryObj } = createMockSupabase()

    buildListingQuery(client, dummyFilters, 0, 'dummy-group')

    expect(queryObj.selectStr).toContain('grupo_id')
  })
})
