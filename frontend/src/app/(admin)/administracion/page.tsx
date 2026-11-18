/**
 * Administracion Page
 * Client component with auth guard (same pattern as /panel).
 * Only rol_id = 1 (Admin) can access.
 *
 * Top-level tabs are driven by ADMIN_ZONES metadata (Inicio / Header / Footer /
 * Global / Menú de Navegación). Zone tabs render a ZoneConfigForm per zone;
 * the Menú de Navegación tab (tabOnly) renders the existing MenuManager CRUD.
 * Config is loaded through the getSiteConfig() server action — the client must
 * NOT call loadSiteConfig directly (unstable_cache is server-only once re-enabled).
 */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useTenant } from '@/contexts/TenantContext';
import { Rol } from '@/lib/roles';
import { DEFAULT_SITE_CONFIG } from '@/lib/site-config';
import { ADMIN_ZONES } from '@/lib/admin-zones';
import { getSiteConfig } from '@/app/(admin)/actions/get-site-config';
import SecondaryHeader from '@/components/SecondaryHeader';
import ZoneConfigForm from '@/components/admin/ZoneConfigForm';
import MenuManager from '@/components/admin/MenuManager';
import SocialEditor from '@/components/admin/SocialEditor';
import ContentManager from '@/components/admin/ContentManager';
import UnitManager from '@/components/admin/UnitManager';
import type { SiteConfigRecord } from '@/lib/site-config.types';
import type { MenuItem } from '@/lib/menu-items.types';
import type { PaginaContenido } from '@/lib/paginas-contenido.types';

export default function AdministracionPage() {
  const router = useRouter();
  const { isDistrito, grupo, grupos, distrito } = useTenant();
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [config, setConfig] = useState<SiteConfigRecord>(DEFAULT_SITE_CONFIG);
  const [activeZoneId, setActiveZoneId] = useState<string>(ADMIN_ZONES[0].id);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [pages, setPages] = useState<PaginaContenido[]>([]);

  // Separación de Ámbitos: Distrito vs Grupo
  const [isDistritoAdmin, setIsDistritoAdmin] = useState(false);
  const [activeGrupoId, setActiveGrupoId] = useState<string | null>(null);
  const [activeGrupoName, setActiveGrupoName] = useState<string>('');

  const fetchMenuItems = async (targetGrupoId: string | null) => {
    let query = supabase.from('menu_items').select('*').order('orden');
    if (targetGrupoId) {
      query = query.or(`grupo_id.eq.${targetGrupoId},grupo_id.is.null`);
    } else {
      query = query.is('grupo_id', null);
    }
    const { data } = await query;
    if (data) setMenuItems(data as MenuItem[]);
  };

  const fetchPages = async (targetGrupoId: string | null) => {
    let query = supabase.from('paginas_contenido').select('*').order('orden');
    if (targetGrupoId) {
      query = query.eq('grupo_id', targetGrupoId);
    } else {
      query = query.is('grupo_id', null);
    }
    const { data } = await query;
    if (data) setPages(data as PaginaContenido[]);
  };

  useEffect(() => {
    async function checkAuth() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { router.push('/login'); return; }

      const { data: perfil } = await supabase
        .from('perfiles')
        .select('id, rol_id, grupo_id, nombres, apellidos')
        .eq('id', session.user.id)
        .single();

      if (!perfil) {
        await supabase.auth.signOut();
        router.push('/login');
        return;
      }

      if (perfil.rol_id !== Rol.Admin) { router.push('/panel'); return; }

      // Determinar ámbito inicial
      const userIsDistritoAdmin = perfil.grupo_id === null;
      setIsDistritoAdmin(userIsDistritoAdmin);

      let initialGrupoId: string | null = null;
      let initialGrupoNombre = '';

      if (perfil.grupo_id) {
        // Administrador de grupo: asignado a su propio grupo
        initialGrupoId = perfil.grupo_id;
        const { data: grpData } = await supabase.from('grupos').select('nombre').eq('id', perfil.grupo_id).maybeSingle();
        initialGrupoNombre = grpData?.nombre || grupo?.nombre || 'Mi Grupo';
      } else if (!isDistrito && grupo) {
        // Distrito admin navegando en un subdominio de grupo
        initialGrupoId = grupo.id;
        initialGrupoNombre = grupo.nombre;
      }

      setActiveGrupoId(initialGrupoId);
      setActiveGrupoName(initialGrupoNombre);

      try {
        const loaded = await getSiteConfig(initialGrupoId);
        setConfig(loaded);
      } catch { setConfig(DEFAULT_SITE_CONFIG); }

      await fetchMenuItems(initialGrupoId);
      await fetchPages(initialGrupoId);
      setAuthorized(true);
      setLoading(false);
    }

    checkAuth();
  }, [router, isDistrito, grupo]);

  const activeZone = ADMIN_ZONES.find((z) => z.id === activeZoneId) ?? ADMIN_ZONES[0];

  if (loading) {
    return (
      <div className="min-h-screen bg-clr1 dark:bg-dclr1 font-body transition-colors">
        <SecondaryHeader />
        <div className="max-w-[1080px] mx-auto px-4 pt-32 pb-16 text-center font-body text-clr3 italic tracking-widest uppercase text-[0.8em]">
          Cargando administración...
        </div>
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="min-h-screen bg-clr1 dark:bg-dclr1 font-body transition-colors">
      <SecondaryHeader />
      <main className="max-w-[1080px] mx-auto px-4 pt-32 pb-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black font-display text-clr4 dark:text-dclr4 uppercase tracking-tighter">
            {activeGrupoId 
              ? `Administración del Grupo: ${activeGrupoName}`
              : `Administración del Distrito: ${distrito?.nombre ? `Distrito ${distrito.nombre}` : 'Distrito Guías y Scouts'}`
            }
          </h1>
          <p className="text-sm text-clr3 font-bold uppercase tracking-widest mt-2">
            {activeGrupoId
              ? 'Configuración de identidad, colores y contenidos para tu grupo scout'
              : 'Configuración general de la plataforma distrital'
            }
          </p>

          {/* Selector de Ámbito solo para Administradores Distritales */}
          {isDistritoAdmin && grupos.length > 0 && (
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-4 bg-clr7/40 dark:bg-dclr7/40 p-4 rounded-2xl border border-clr7 dark:border-dclr7">
              <span className="text-xs font-black uppercase text-clr4 dark:text-dclr4 tracking-wider">Ámbito a Administrar:</span>
              <select
                value={activeGrupoId ?? ''}
                onChange={async (e) => {
                  const val = e.target.value ? e.target.value : null;
                  setActiveGrupoId(val);
                  const matchedGrp = grupos.find(g => g.id === val);
                  setActiveGrupoName(matchedGrp?.nombre || '');
                  setLoading(true);
                  try {
                    const loaded = await getSiteConfig(val);
                    setConfig(loaded);
                    await fetchMenuItems(val);
                    await fetchPages(val);
                  } catch {
                    setConfig(DEFAULT_SITE_CONFIG);
                  } finally {
                    setLoading(false);
                  }
                }}
                className="bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-sm px-4 py-2.5 rounded-xl border border-clr7 dark:border-dclr7 outline-none shadow-sm cursor-pointer"
              >
                <option value="">🏛️ Portal Distrital ({distrito?.nombre ? `Distrito ${distrito.nombre}` : 'Distrito'})</option>
                {grupos.map(g => (
                  <option key={g.id} value={g.id}>🏕️ Grupo: {g.nombre}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Top-level tabs: Inicio / Header / Footer / Global / Menú de Navegación */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {ADMIN_ZONES.map((zone) => (
            <button
              key={zone.id}
              onClick={() => setActiveZoneId(zone.id)}
              className={`px-5 py-2.5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
                activeZoneId === zone.id
                  ? 'bg-clr4 text-clr1 shadow-lg'
                  : 'bg-clr1 dark:bg-dclr1 text-clr3 hover:text-clr4'
              }`}
            >
              <span>{zone.icon}</span> {zone.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeZone.id === 'social' ? (
          <div className="bg-gradient-to-br from-tclr1 to-tclr2 dark:from-tdclr1 dark:to-tdclr2 rounded-[1rem] p-4 md:p-6 shadow-2xl border border-clr7 dark:border-dclr7">
            <h2 className="text-xl font-black font-display text-tclr3 dark:text-tdclr3 uppercase tracking-tighter mb-4">
              Redes Sociales
            </h2>
            <p className="text-xs text-tclr6 dark:text-tdclr6 mb-6">
              Administra las redes sociales del sitio. Los cambios se reflejan inmediatamente.
            </p>
            <SocialEditor />
          </div>
        ) : activeZone.id === 'menu' ? (
          <div className="bg-gradient-to-br from-tclr1 to-tclr2 dark:from-tdclr1 dark:to-tdclr2 rounded-[1rem] p-4 md:p-6 shadow-2xl border border-clr7 dark:border-dclr7">
            <h2 className="text-xl font-black font-display text-tclr3 dark:text-tdclr3 uppercase tracking-tighter mb-4">
              Menú de Navegación
            </h2>
            <p className="text-xs text-tclr6 dark:text-tdclr6 mb-6">
              Administra los ítems del menú lateral. Los cambios se reflejan inmediatamente en el sitio.
            </p>
            <MenuManager items={menuItems} onUpdate={() => fetchMenuItems(activeGrupoId)} />
          </div>
        ) : activeZone.id === 'contenido' ? (
          <div className="bg-gradient-to-br from-tclr1 to-tclr2 dark:from-tdclr1 dark:to-tdclr2 rounded-[1rem] p-4 md:p-6 shadow-2xl border border-clr7 dark:border-dclr7">
            <h2 className="text-xl font-black font-display text-tclr3 dark:text-tdclr3 uppercase tracking-tighter mb-4">
              Contenido de Páginas
            </h2>
            <p className="text-xs text-tclr6 dark:text-tdclr6 mb-6">
              Administra el contenido de las páginas estáticas (Acerca De / Lo Que Hacemos). Los cambios se reflejan al recargar.
            </p>
            <ContentManager pages={pages} onUpdate={() => fetchPages(activeGrupoId)} />
          </div>
        ) : activeZone.id === 'unidades' ? (
          <div className="bg-gradient-to-br from-tclr1 to-tclr2 dark:from-tdclr1 dark:to-tdclr2 rounded-[1rem] p-4 md:p-6 shadow-2xl border border-clr7 dark:border-dclr7">
            <h2 className="text-xl font-black font-display text-tclr3 dark:text-tdclr3 uppercase tracking-tighter mb-4">
              Administración de Unidades
            </h2>
            <p className="text-xs text-tclr6 dark:text-tdclr6 mb-6">
              Administra la identidad, mística, lemas, propuesta pedagógica, colores y logos de cada unidad scout.
            </p>
            <UnitManager />
          </div>
        ) : (
          <ZoneConfigForm 
            key={`${activeZone.id}-${activeGrupoId ?? 'distrito'}`} 
            zone={activeZone} 
            config={config} 
            grupoId={activeGrupoId}
          />
        )}
      </main>
    </div>
  );
}
