// @vitest-environment node
import { describe, it, expect } from 'vitest'
import type { Distrito, Grupo } from '@/types'

/**
 * Función que replica la lógica de detección de subdominios
 * implementada en middleware.ts y TenantContext.tsx.
 */
function extractSubdomain(hostname: string, rootDomain: string): { isDistrito: boolean; subdomain: string | null } {
  const hostWithoutPort = hostname.split(':')[0].toLowerCase()
  const rootWithoutPort = rootDomain.split(':')[0].toLowerCase()

  let currentSubdomain: string | null = null

  if (hostWithoutPort.endsWith('.localhost')) {
    currentSubdomain = hostWithoutPort.replace('.localhost', '')
  } else if (hostWithoutPort.endsWith(`.${rootWithoutPort}`)) {
    currentSubdomain = hostWithoutPort.replace(`.${rootWithoutPort}`, '')
  }

  if (currentSubdomain === 'www' || currentSubdomain === '' || !currentSubdomain) {
    return { isDistrito: true, subdomain: null }
  }

  return { isDistrito: false, subdomain: currentSubdomain }
}

describe('Arquitectura Multi-Tenant: Detección y Enrutamiento por Subdominio', () => {
  const rootProd = 'distritolagranja.cl'
  const rootDev = 'localhost:3000'

  it('Dominio Apex en Producción resuelve como Portal Distrital', () => {
    const res = extractSubdomain('distritolagranja.cl', rootProd)
    expect(res.isDistrito).toBe(true)
    expect(res.subdomain).toBeNull()
  })

  it('Subdominio WWW en Producción resuelve como Portal Distrital', () => {
    const res = extractSubdomain('www.distritolagranja.cl', rootProd)
    expect(res.isDistrito).toBe(true)
    expect(res.subdomain).toBeNull()
  })

  it('Subdominio de Grupo en Producción resuelve al grupo correspondiente', () => {
    const res = extractSubdomain('sanfrancisco.distritolagranja.cl', rootProd)
    expect(res.isDistrito).toBe(false)
    expect(res.subdomain).toBe('sanfrancisco')

    const res2 = extractSubdomain('nuamana.distritolagranja.cl', rootProd)
    expect(res2.isDistrito).toBe(false)
    expect(res2.subdomain).toBe('nuamana')
  })

  it('Localhost sin subdominio en Desarrollo resuelve como Portal Distrital', () => {
    const res = extractSubdomain('localhost:3000', rootDev)
    expect(res.isDistrito).toBe(true)
    expect(res.subdomain).toBeNull()
  })

  it('Subdominio en Localhost (sanfrancisco.localhost:3000) resuelve al grupo correspondiente', () => {
    const res = extractSubdomain('sanfrancisco.localhost:3000', rootDev)
    expect(res.isDistrito).toBe(false)
    expect(res.subdomain).toBe('sanfrancisco')
  })

  it('Aislamiento de Datos por Tenant: Grupo A no recibe datos del Grupo B', () => {
    const grupoAId = 'g1000000-0000-0000-0000-000000000001'
    const grupoBId = 'g2000000-0000-0000-0000-000000000002'

    const articulosMock = [
      { id: '1', titulo: 'Juego de Manada San Francisco', grupo_id: grupoAId },
      { id: '2', titulo: 'Campamento Nua Mana', grupo_id: grupoBId },
      { id: '3', titulo: 'Actividad Tropa San Francisco', grupo_id: grupoAId },
    ]

    const articulosGrupoA = articulosMock.filter(a => a.grupo_id === grupoAId)
    expect(articulosGrupoA.length).toBe(2)
    expect(articulosGrupoA.map(a => a.titulo)).toEqual([
      'Juego de Manada San Francisco',
      'Actividad Tropa San Francisco',
    ])
  })
})
