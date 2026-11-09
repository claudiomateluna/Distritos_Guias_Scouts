// @vitest-environment node
import { describe, it, expect } from 'vitest'
import { validarRut } from '@/lib/validation-utils'

function generarCodigoActivacion(slug: string): string {
  const prefijo = slug.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase() || 'GRP'
  const aleatorio = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `DIST-${prefijo}-${aleatorio}`
}

function validarCodigoFormato(codigo: string): boolean {
  return /^DIST-[A-Z]{3}-[A-Z0-9]{4}$/.test(codigo.trim().toUpperCase())
}

describe('Asistentes de Configuración y Códigos de Activación', () => {
  it('Genera códigos de activación con formato predecible DIST-XXX-XXXX', () => {
    const code1 = generarCodigoActivacion('sanfrancisco')
    expect(code1.startsWith('DIST-SAN-')).toBe(true)
    expect(validarCodigoFormato(code1)).toBe(true)

    const code2 = generarCodigoActivacion('nuamana')
    expect(code2.startsWith('DIST-NUA-')).toBe(true)
    expect(validarCodigoFormato(code2)).toBe(true)
  })

  it('Rechaza códigos mal formados o vacíos', () => {
    expect(validarCodigoFormato('')).toBe(false)
    expect(validarCodigoFormato('12345')).toBe(false)
    expect(validarCodigoFormato('DIST-12-ABC')).toBe(false)
  })

  it('Valida correctamente el RUT de la jefatura para el alta inicial', () => {
    expect(validarRut('11111111-1')).toBe(true)
    expect(validarRut('12345678-5')).toBe(true)
    expect(validarRut('12345678-9')).toBe(false) // DV incorrecto
    expect(validarRut('invalid')).toBe(false)
  })
})
