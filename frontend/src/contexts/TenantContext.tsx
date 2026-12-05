'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Distrito, Grupo } from '@/types'
import { supabase } from '@/lib/supabase'
import { getFontCssFamily, DEFAULT_FONT_DISPLAY, DEFAULT_FONT_BODY } from '@/lib/fonts-catalog'

interface TenantContextType {
  isDistrito: boolean
  subdomain: string | null
  distrito: Distrito | null
  grupo: Grupo | null
  grupos: Grupo[]
  loading: boolean
}

const TenantContext = createContext<TenantContextType>({
  isDistrito: true,
  subdomain: null,
  distrito: null,
  grupo: null,
  grupos: [],
  loading: true,
})

export function TenantProvider({
  children,
  initialSubdomain,
}: {
  children: React.ReactNode
  initialSubdomain?: string | null
}) {
  const [subdomain, setSubdomain] = useState<string | null>(initialSubdomain || null)
  const [distrito, setDistrito] = useState<Distrito | null>(null)
  const [grupo, setGrupo] = useState<Grupo | null>(null)
  const [grupos, setGrupos] = useState<Grupo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let detectedSubdomain: string | null = initialSubdomain || null

    if (!detectedSubdomain && typeof window !== 'undefined') {
      const hostname = window.location.hostname
      const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000'
      const rootHost = rootDomain.split(':')[0]

      if (hostname.endsWith('.localhost')) {
        detectedSubdomain = hostname.replace('.localhost', '')
      } else if (hostname.endsWith(`.${rootHost}`)) {
        detectedSubdomain = hostname.replace(`.${rootHost}`, '')
      }

      if (detectedSubdomain === 'www' || detectedSubdomain === '') {
        detectedSubdomain = null
      }

      if (!detectedSubdomain) {
        const params = new URLSearchParams(window.location.search)
        const qg = params.get('grupo')
        if (qg) {
          detectedSubdomain = qg
        }
      }
    }

    setSubdomain(detectedSubdomain)

    async function loadTenantData() {
      try {
        const { data: distData } = await supabase
          .from('distritos')
          .select('*')
          .limit(1)
          .maybeSingle()

        if (distData) {
          setDistrito(distData)
        }

        const { data: gruposData } = await supabase
          .from('grupos')
          .select('*')
          .eq('activo', true)
          .order('nombre')

        if (gruposData) {
          setGrupos(gruposData)
        }

        if (detectedSubdomain && gruposData) {
          const matchedGrupo = gruposData.find(
            (g) => g.subdominio.toLowerCase() === detectedSubdomain?.toLowerCase() ||
                   g.slug.toLowerCase() === detectedSubdomain?.toLowerCase()
          ) || null
          setGrupo(matchedGrupo)
        } else {
          setGrupo(null)
        }
      } catch (err) {
        console.error('Error cargando datos de tenant:', err)
      } finally {
        setLoading(false)
      }
    }

    loadTenantData()
  }, [initialSubdomain])

  const isDistrito = !subdomain || !grupo

  // Sincronización dinámica de <title> en el cliente para multi-tenant (subdominios y ?grupo=)
  useEffect(() => {
    if (typeof document === 'undefined' || loading) return

    if (!isDistrito && grupo) {
      const grpConfig = (grupo.configuracion || {}) as Record<string, any>;
      const groupTitle = grpConfig.seo?.title || `${grupo.nombre} - ${grpConfig.slogan || (grupo as any).lema || 'Guías y Scouts'}`;
      document.title = groupTitle;

      const grpBranding = grpConfig.branding || {};
      if (grpBranding.font_display) {
        const displayCss = getFontCssFamily(grpBranding.font_display, DEFAULT_FONT_DISPLAY);
        document.documentElement.style.setProperty('--font-display', displayCss);
        document.documentElement.style.setProperty('--font-slab', displayCss);
      }
      if (grpBranding.font_body) {
        const bodyCss = getFontCssFamily(grpBranding.font_body, DEFAULT_FONT_BODY);
        document.documentElement.style.setProperty('--font-body', bodyCss);
      }
    } else if (isDistrito && distrito) {
      const distConfig = (distrito.configuracion || {});
      if (distConfig.seo?.title) {
        document.title = distConfig.seo.title;
      }
    }
  }, [isDistrito, grupo, distrito, loading]);

  return (
    <TenantContext.Provider
      value={{
        isDistrito,
        subdomain,
        distrito,
        grupo,
        grupos,
        loading,
      }}
    >
      {children}
    </TenantContext.Provider>
  )
}

export const useTenant = () => useContext(TenantContext)
