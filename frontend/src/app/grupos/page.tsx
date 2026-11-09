'use client';

import { useTenant } from '@/contexts/TenantContext';
import SecondaryHeader from '@/components/SecondaryHeader';
import Link from 'next/link';

export default function DirectoriGruposPage() {
  const { distrito, grupos, loading } = useTenant();
  const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';
  const isLocal = rootDomain.includes('localhost');

  return (
    <div className="min-h-screen bg-clr1 dark:bg-dclr1 font-body transition-colors">
      <SecondaryHeader />

      <main className="max-w-6xl mx-auto px-6 py-28 space-y-12">
        {/* Encabezado Principal */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block p-4 rounded-full bg-clr4/10 text-clr4 dark:text-dclr4 text-4xl mb-2">
            ⚜️
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-display text-clr4 dark:text-dclr4 uppercase tracking-tight">
            Nuestros Grupos Scouts
          </h1>
          <p className="text-[0.95em] text-clr2 dark:text-dclr2 opacity-80 leading-relaxed font-medium">
            Conoce a los grupos de Guías y Scouts federados en el {distrito?.nombre || 'Distrito'}.
            Cada grupo cuenta con su propia identidad, colores de pañolín, local de reunión y equipo de dirigentes dedicados a la educación de niños, niñas y jóvenes.
          </p>
        </div>

        {/* Listado de Grupos */}
        {loading ? (
          <div className="p-16 text-center text-clr4 font-bold text-lg animate-pulse">
            Cargando directorio de grupos...
          </div>
        ) : grupos.length === 0 ? (
          <div className="p-16 text-center rounded-3xl bg-clr1 dark:bg-dclr1 border border-dashed border-clr7 dark:border-dclr7 max-w-xl mx-auto space-y-3">
            <span className="text-5xl block">🏕️</span>
            <h3 className="text-xl font-black text-clr4 dark:text-dclr4 uppercase">
              Aún no hay grupos registrados
            </h3>
            <p className="text-[0.85em] opacity-75">
              El distrito está listo para dar de alta a sus grupos scouts.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {grupos.map((g) => {
              const targetUrl = isLocal
                ? `http://${g.subdominio}.localhost:3000`
                : `https://${g.subdominio}.${rootDomain}`;

              const cfg = (g.configuracion || {}) as any;
              const colorPrimario = cfg?.colores?.primario || '#001558';
              const colorSecundario = cfg?.colores?.secundario || '#feb135';

              return (
                <div
                  key={g.id}
                  id={g.slug}
                  className="rounded-3xl bg-clr1 dark:bg-dclr1 border border-clr7 dark:border-dclr7 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="p-8 space-y-6">
                    {/* Header con Pañolín / Colores */}
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1">
                        <span className="text-[0.7em] font-black uppercase tracking-widest text-clr4 dark:text-dclr4 opacity-75 block mb-1">
                          Grupo Scout Federado
                        </span>
                        <h2 className="text-2xl font-black font-display text-clr4 dark:text-dclr4 leading-tight">
                          {g.nombre}
                        </h2>
                        {cfg?.slogan && (
                          <p className="text-[0.8em] font-bold italic opacity-75 mt-1">
                            &quot;{cfg.slogan}&quot;
                          </p>
                        )}
                      </div>

                      {/* Insignia de Colores */}
                      <div className="flex gap-1.5 p-2 rounded-2xl bg-clr7/40 dark:bg-dclr7/40 border border-clr7 dark:border-dclr7 flex-shrink-0" title="Colores del Pañolín">
                        <div
                          className="w-5 h-8 rounded-lg shadow-sm"
                          style={{ backgroundColor: colorPrimario }}
                        />
                        <div
                          className="w-5 h-8 rounded-lg shadow-sm"
                          style={{ backgroundColor: colorSecundario }}
                        />
                      </div>
                    </div>

                    {/* Dirección y Horarios */}
                    <div className="space-y-2 text-[0.85em]">
                      <div className="flex items-start gap-2.5">
                        <span className="text-base flex-shrink-0">📍</span>
                        <span className="font-medium opacity-90">
                          {g.direccion_local || 'Local de Reunión Central'}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <span className="text-base flex-shrink-0">⏰</span>
                        <span className="font-medium opacity-90">
                          {g.horarios_funcionamiento || 'Sábados de 15:30 a 18:30 hrs'}
                        </span>
                      </div>
                    </div>

                    {/* Reseña Histórica */}
                    {g.historia_resumen && (
                      <p className="text-[0.85em] opacity-75 leading-relaxed italic border-l-2 border-clr4/40 pl-3">
                        {g.historia_resumen}
                      </p>
                    )}
                  </div>

                  {/* Acciones */}
                  <div className="p-6 bg-clr7/20 dark:bg-dclr7/20 border-t border-clr7 dark:border-dclr7 flex flex-col sm:flex-row gap-3">
                    <a
                      href={targetUrl}
                      className="flex-1 py-3 px-6 rounded-xl bg-clr4 dark:bg-dclr4 text-clr1 dark:text-dclr1 font-black uppercase text-[0.8em] tracking-wider text-center hover:opacity-90 transition-all shadow-md"
                    >
                      Entrar al Sitio del Grupo ➔
                    </a>
                    <a
                      href={`${targetUrl}/login`}
                      className="py-3 px-5 rounded-xl border border-clr7 dark:border-dclr7 font-bold uppercase text-[0.8em] text-center hover:bg-clr7/40 transition-all"
                    >
                      Acceso Miembros
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
