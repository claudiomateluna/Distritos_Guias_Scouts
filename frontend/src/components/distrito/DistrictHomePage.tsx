'use client'

import React from 'react'
import Link from 'next/link'
import SecondaryHeader from '@/components/SecondaryHeader'
import { useTenant } from '@/contexts/TenantContext'
import { useSiteConfigSafe } from '@/contexts/site-config-context'

export default function DistrictHomePage() {
  const { distrito, grupos, loading } = useTenant()
  const config = useSiteConfigSafe()

  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000'
  const protocol = typeof window !== 'undefined' && window.location.protocol ? window.location.protocol : 'http:'

  return (
    <div className="min-h-screen bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 transition-colors">
      <SecondaryHeader />

      <main className="w-full">
        {/* Hero Distrital */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-[0.8em] font-extrabold uppercase tracking-widest bg-clr4/10 dark:bg-dclr4/10 text-clr4 dark:text-dclr4 border border-clr4/20 dark:border-dclr4/20 mb-6">
            ⚜️ Portal Institucional Distrital
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight max-w-4xl mx-auto leading-tight font-display text-clr2 dark:text-dclr2">
            {config?.branding.nombre_corto || distrito?.nombre || 'Distrito de Guías y Scouts'}
          </h1>
          <p className="mt-6 text-lg max-w-2xl mx-auto text-clr3 dark:text-dclr3 font-medium">
            {config?.branding.mision ||
              ((distrito?.configuracion as any)?.mision) ||
              distrito?.lema ||
              'Coordinando la acción educativa, el método scout y el servicio de nuestros grupos en la comunidad.'}
          </p>
        </section>

        {/* Directorio de Grupos */}
        <section className="py-16 bg-clr7/40 dark:bg-dclr1/60 border-y border-clr7 dark:border-dclr7">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2 className="text-3xl font-black uppercase tracking-tight text-clr2 dark:text-dclr2">
                Nuestros Grupos Guía Scout
              </h2>
              <p className="mt-3 text-[0.9em] text-clr3 dark:text-dclr3">
                Selecciona tu grupo para acceder a su portal web, bitácoras de unidad, nómina y gestión digital.
              </p>
            </div>

            {loading ? (
              <div className="p-16 text-center text-sm font-bold uppercase tracking-widest text-clr3 dark:text-dclr3">
                Cargando directorio de grupos...
              </div>
            ) : grupos.length === 0 ? (
              <div className="p-12 text-center border-2 border-dashed border-clr7 dark:border-dclr7 rounded-3xl max-w-lg mx-auto bg-tclr1 dark:bg-tdclr1">
                <span className="text-4xl block mb-2">🏕️</span>
                <p className="text-sm font-semibold text-clr3 dark:text-dclr3">
                  Aún no hay grupos registrados en este distrito.
                </p>
                <div className="mt-6">
                  <Link
                    href="/panel/grupos"
                    className="inline-block px-5 py-2.5 rounded-xl bg-clr4 dark:bg-dclr4 text-white text-[0.8em] font-extrabold uppercase tracking-wider shadow-md hover:brightness-110 transition-all"
                  >
                    Dar de alta primer grupo ➔
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {grupos.map((grp) => {
                  const groupUrl = `${protocol}//${grp.subdominio}.${rootDomain}`
                  return (
                    <div
                      key={grp.id}
                      className="bg-tclr1 dark:bg-tdclr1 border border-clr7 dark:border-dclr7 hover:border-clr4 dark:hover:border-dclr4 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-14 h-14 rounded-2xl bg-clr4/10 dark:bg-dclr4/10 flex items-center justify-center text-2xl font-black text-clr4 dark:text-dclr4 border border-clr7 dark:border-dclr7 shrink-0">
                            ⚜️
                          </div>
                          <div>
                            <span className="text-[0.75em] font-bold uppercase tracking-wider text-clr4 dark:text-dclr5 block">
                              Grupo Scout
                            </span>
                            <h3 className="text-lg font-bold text-clr2 dark:text-dclr2 group-hover:text-clr4 dark:group-hover:text-dclr4 transition-colors">
                              {grp.nombre}
                            </h3>
                          </div>
                        </div>
                        <p className="text-[0.85em] text-clr3 dark:text-dclr3 mb-6 line-clamp-2">
                          {grp.historia_resumen || 'Portal autónomo del grupo, actividades de rama, autorizaciones y fichas de progresión.'}
                        </p>
                        {grp.direccion_local && (
                          <p className="text-[0.8em] text-clr3 dark:text-dclr3 mb-2 flex items-center gap-2">
                            <span>📍</span> <span className="line-clamp-1">{grp.direccion_local}</span>
                          </p>
                        )}
                        {grp.horarios_funcionamiento && (
                          <p className="text-[0.8em] text-clr3 dark:text-dclr3 mb-6 flex items-center gap-2">
                            <span>⏰</span> <span className="line-clamp-1">{grp.horarios_funcionamiento}</span>
                          </p>
                        )}
                      </div>

                      <div className="pt-4 border-t border-clr7 dark:border-dclr7 flex items-center justify-between gap-3">
                        <a
                          href={groupUrl}
                          className="flex-1 text-center py-2.5 px-4 bg-clr4 hover:bg-clr4/90 dark:bg-dclr4 dark:hover:bg-dclr4/90 text-white text-[0.8em] font-extrabold uppercase tracking-wider rounded-xl shadow-md transition-all"
                        >
                          Entrar al Grupo ➔
                        </a>
                        <a
                          href={`${groupUrl}/login`}
                          className="py-2.5 px-3 bg-clr7 hover:bg-clr8 dark:bg-dclr7 dark:hover:bg-dclr8 text-clr2 dark:text-dclr2 text-[0.8em] font-bold uppercase rounded-xl transition-all"
                          title="Acceso al Panel"
                        >
                          Panel
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        {/* Sección Equipo y Comisiones */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-tclr1 dark:bg-tdclr1 border border-clr7 dark:border-dclr7 shadow-sm">
              <span className="text-3xl block mb-3">📋</span>
              <h3 className="text-lg font-bold uppercase tracking-wide mb-2 text-clr2 dark:text-dclr2">Comisiones de Rama</h3>
              <p className="text-[0.85em] text-clr3 dark:text-dclr3">
                Acompañamiento pedagógico y formativo en Manada, Bandada, Compañía, Tropa, Avanzada y Clan.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-tclr1 dark:bg-tdclr1 border border-clr7 dark:border-dclr7 shadow-sm">
              <span className="text-3xl block mb-3">🗺️</span>
              <h3 className="text-lg font-bold uppercase tracking-wide mb-2 text-clr2 dark:text-dclr2">Eventos Distritales</h3>
              <p className="text-[0.85em] text-clr3 dark:text-dclr3">
                Coordinación de salidas conjuntas, campamentos distritales y celebraciones del Escultismo.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-tclr1 dark:bg-tdclr1 border border-clr7 dark:border-dclr7 shadow-sm">
              <span className="text-3xl block mb-3">🛡️</span>
              <h3 className="text-lg font-bold uppercase tracking-wide mb-2 text-clr2 dark:text-dclr2">Protección y Seguros</h3>
              <p className="text-[0.85em] text-clr3 dark:text-dclr3">
                Supervisión de cobertura Mapfre y validación oficial de directivas según estatutos AGSCh.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
