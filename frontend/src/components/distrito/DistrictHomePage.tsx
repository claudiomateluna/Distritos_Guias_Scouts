'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useTenant } from '@/contexts/TenantContext'

export default function DistrictHomePage() {
  const { distrito, grupos, loading } = useTenant()

  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000'
  const protocol = typeof window !== 'undefined' && window.location.protocol ? window.location.protocol : 'http:'

  return (
    <div className="min-h-screen bg-pclr1 dark:bg-pdclr1 text-pclr2 dark:text-pdclr2 flex flex-col justify-between">
      {/* Cabecera Distrital */}
      <header className="border-b border-pclr13 dark:border-pdclr13 bg-pclr2/50 dark:bg-pdclr2/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12">
              <Image
                src={distrito?.logo_url || '/agsch.svg'}
                alt="Logo AGSCh / Distrito"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <span className="text-[0.8em] font-bold uppercase tracking-widest text-[#cb3327] block">
                Asociación de Guías y Scouts de Chile
              </span>
              <h1 className="text-xl font-black uppercase tracking-tight text-pclr2 dark:text-pdclr2">
                {distrito?.nombre || 'Distrito Guía Scout'}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-[0.85em] font-bold uppercase tracking-wider bg-pclr6 text-pclr12 rounded-xl shadow-md hover:brightness-110 transition-all"
            >
              Acceso Dirigentes
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Distrital */}
      <main className="flex-1">
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-[0.8em] font-extrabold uppercase tracking-widest bg-pclr3 dark:bg-pdclr3 text-[#cb3327] mb-6">
            ⚜️ Portal Institucional Distrital
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight max-w-4xl mx-auto leading-tight">
            Construyendo un Mundo Mejor en Comunidad
          </h2>
          <p className="mt-6 text-lg max-w-2xl mx-auto opacity-75 font-medium">
            {distrito?.lema ||
              'Coordinando la acción educativa, el método scout y el servicio de nuestros grupos en la comunidad.'}
          </p>
        </section>

        {/* Directorio de Grupos */}
        <section className="py-16 bg-pclr2/30 dark:bg-pdclr2/30 border-y border-pclr13 dark:border-pdclr13">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h3 className="text-3xl font-black uppercase tracking-tight">
                Nuestros Grupos Guía Scout
              </h3>
              <p className="mt-3 text-[0.9em] opacity-70">
                Selecciona tu grupo para acceder a su portal web, bitácoras de unidad, nómina y gestión digital.
              </p>
            </div>

            {loading ? (
              <div className="p-16 text-center text-sm font-bold uppercase tracking-widest opacity-50">
                Cargando directorio de grupos...
              </div>
            ) : grupos.length === 0 ? (
              <div className="p-12 text-center border-2 border-dashed border-pclr13 dark:border-pdclr13 rounded-3xl max-w-lg mx-auto">
                <span className="text-4xl block mb-2">🏕️</span>
                <p className="text-sm font-semibold opacity-60">
                  Aún no hay grupos registrados en este distrito.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {grupos.map((grp) => {
                  const groupUrl = `${protocol}//${grp.subdominio}.${rootDomain}`
                  return (
                    <div
                      key={grp.id}
                      className="bg-pclr1 dark:bg-pdclr1 border border-pclr13 dark:border-pdclr13 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-14 h-14 rounded-2xl bg-pclr3 dark:bg-pdclr3 flex items-center justify-center text-2xl font-black text-[#cb3327] border border-pclr13 dark:border-pdclr13 shrink-0">
                            ⚜️
                          </div>
                          <div>
                            <span className="text-[0.75em] font-bold uppercase tracking-wider text-[#cb3327] block">
                              Grupo Scout
                            </span>
                            <h4 className="text-lg font-bold text-pclr2 dark:text-pdclr2">
                              {grp.nombre}
                            </h4>
                          </div>
                        </div>
                        <p className="text-[0.85em] opacity-70 mb-6 line-clamp-2">
                          Portal autónomo del grupo, actividades de rama, autorizaciones y fichas de progresión.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-pclr13 dark:border-pdclr13 flex items-center justify-between gap-3">
                        <a
                          href={groupUrl}
                          className="flex-1 text-center py-2.5 px-4 bg-[#cb3327] hover:bg-[#b02a1f] text-white text-[0.8em] font-extrabold uppercase tracking-wider rounded-xl shadow-md transition-all"
                        >
                          Entrar al Grupo ➔
                        </a>
                        <a
                          href={`${groupUrl}/login`}
                          className="py-2.5 px-3 bg-pclr3 dark:bg-pdclr3 text-pclr2 dark:text-pdclr2 text-[0.8em] font-bold uppercase rounded-xl hover:bg-pclr13 transition-all"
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
            <div className="p-8 rounded-3xl bg-pclr2/40 dark:bg-pdclr2/40 border border-pclr13 dark:border-pdclr13">
              <span className="text-3xl block mb-3">📋</span>
              <h4 className="text-lg font-bold uppercase tracking-wide mb-2">Comisiones de Rama</h4>
              <p className="text-[0.85em] opacity-75">
                Acompañamiento pedagógico y formativo en Manada, Bandada, Compañía, Tropa, Avanzada y Clan.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-pclr2/40 dark:bg-pdclr2/40 border border-pclr13 dark:border-pdclr13">
              <span className="text-3xl block mb-3">🗺️</span>
              <h4 className="text-lg font-bold uppercase tracking-wide mb-2">Eventos Distritales</h4>
              <p className="text-[0.85em] opacity-75">
                Coordinación de salidas conjuntas, campamentos distritales y celebraciones del Escultismo.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-pclr2/40 dark:bg-pdclr2/40 border border-pclr13 dark:border-pdclr13">
              <span className="text-3xl block mb-3">🛡️</span>
              <h4 className="text-lg font-bold uppercase tracking-wide mb-2">Protección y Seguros</h4>
              <p className="text-[0.85em] opacity-75">
                Supervisión de cobertura Mapfre y validación oficial de directivas según estatutos AGSCh.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página Distrital */}
      <footer className="border-t border-pclr13 dark:border-pdclr13 py-8 px-4 text-center text-[0.8em] opacity-60">
        <p>
          {distrito?.nombre || 'Distrito Guía Scout'} • Asociación de Guías y Scouts de Chile • Plataforma Multi-Tenant
        </p>
      </footer>
    </div>
  )
}
