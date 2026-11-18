'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useDashboardContext } from '@/contexts/DashboardContext';
import { useTenant } from '@/contexts/TenantContext';
import {
  getStaffDistritalAction,
  getDirigentesDisponiblesAction,
  designarStaffDistritalAction,
  removerStaffDistritalAction,
  type StaffDistritalItem,
  type DirigenteDisponibleItem,
} from './actions';
import { toast } from 'sonner';

const CARGOS_SUGERIDOS = [
  'Director de Distrito',
  'Subdirector de Distrito',
  'Comisionado de Programa de Jóvenes',
  'Comisionada de Rama Guía',
  'Comisionado de Rama Scout',
  'Comisionado de Rama Lobatos',
  'Comisionada de Rama Golondrinas',
  'Comisionado de Rama Pioneros',
  'Comisionado de Rama Rovers',
  'Tesorero Distrital',
  'Secretario Distrital',
  'Encargado de Inventario y Materiales',
  'Encargado de Comunicaciones y Redes',
  'Encargado de Crecimiento y Expansión',
];

export default function PanelStaffDistritalPage() {
  const router = useRouter();
  const { perfil, isDistritoAdmin, loading: ctxLoading } = useDashboardContext();
  const { isDistrito, distrito, grupos } = useTenant();

  const [staffList, setStaffList] = useState<StaffDistritalItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal de Designación / Edición
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTarget, setEditingTarget] = useState<StaffDistritalItem | null>(null);
  const [filtroGrupoId, setFiltroGrupoId] = useState<string>('');
  const [dirigentesDisponibles, setDirigentesDisponibles] = useState<DirigenteDisponibleItem[]>([]);
  const [selectedDirigenteId, setSelectedDirigenteId] = useState<string>('');
  const [cargoDistrital, setCargoDistrital] = useState<string>('');
  const [esEquipoDistrital, setEsEquipoDistrital] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState(false);

  // Modal de Confirmación de Remoción
  const [removingId, setRemovingId] = useState<string | null>(null);

  const fetchStaff = useCallback(async () => {
    setLoading(true);
    const data = await getStaffDistritalAction();
    setStaffList(data);
    setLoading(false);
  }, []);

  const fetchDirigentes = useCallback(async (grupoId?: string) => {
    const data = await getDirigentesDisponiblesAction(grupoId || null);
    setDirigentesDisponibles(data);
  }, []);

  useEffect(() => {
    if (!ctxLoading) {
      if (!isDistrito || !isDistritoAdmin) {
        router.replace('/panel');
        return;
      }
      fetchStaff();
    }
  }, [ctxLoading, isDistrito, isDistritoAdmin, router, fetchStaff]);

  useEffect(() => {
    if (modalOpen && !editingTarget) {
      fetchDirigentes(filtroGrupoId);
    }
  }, [modalOpen, filtroGrupoId, editingTarget, fetchDirigentes]);

  const handleOpenNuevaDesignacion = () => {
    setEditingTarget(null);
    setSelectedDirigenteId('');
    setCargoDistrital('');
    setEsEquipoDistrital(true);
    setFiltroGrupoId('');
    setModalOpen(true);
  };

  const handleOpenEditar = (item: StaffDistritalItem) => {
    setEditingTarget(item);
    setSelectedDirigenteId(item.id);
    setCargoDistrital(item.cargo_distrital || '');
    setEsEquipoDistrital(item.es_equipo_distrital);
    setModalOpen(true);
  };

  const handleGuardarDesignacion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!perfil) return;
    if (!selectedDirigenteId) {
      toast.error('Selecciona un dirigente o guiadora.');
      return;
    }
    if (!cargoDistrital.trim()) {
      toast.error('Indica el cargo distrital a asignar.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await designarStaffDistritalAction({
        userId: perfil.id,
        targetPerfilId: selectedDirigenteId,
        cargoDistrital: cargoDistrital.trim(),
        esEquipoDistrital,
      });

      if (res.success) {
        toast.success(editingTarget ? '¡Cargo distrital actualizado!' : '¡Miembro del Staff designado con éxito!');
        setModalOpen(false);
        fetchStaff();
      } else {
        toast.error(res.error || 'No se pudo guardar la designación.');
      }
    } catch {
      toast.error('Ocurrió un error al procesar la solicitud.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemover = async (targetId: string) => {
    if (!perfil) return;
    setSubmitting(true);
    try {
      const res = await removerStaffDistritalAction({
        userId: perfil.id,
        targetPerfilId: targetId,
      });
      if (res.success) {
        toast.success('Miembro removido del Staff Distrital.');
        setRemovingId(null);
        fetchStaff();
      } else {
        toast.error(res.error || 'Error al remover miembro.');
      }
    } catch {
      toast.error('Ocurrió un error inesperado.');
    } finally {
      setSubmitting(false);
    }
  };

  if (ctxLoading || loading) {
    return (
      <div className="p-20 text-center font-body text-pclr7 dark:text-pdclr7 italic tracking-widest uppercase text-[0.8em]">
        Cargando equipo distrital...
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-pclr1 dark:bg-pdclr1 p-6 rounded-2xl border border-pclr13 dark:border-pdclr13">
        <div>
          <h2 className="text-xl font-black uppercase text-pclr4 dark:text-pdclr4 flex items-center gap-2">
            <span>⚜️</span> Staff y Equipo Distrital ({distrito?.nombre ? `Distrito ${distrito.nombre}` : 'Distrito'})
          </h2>
          <p className="text-[0.85em] text-pclr4 dark:text-pdclr4 opacity-80 mt-1 font-medium">
            Designa a los dirigentes y guiadoras de los distintos grupos scouts del distrito como parte del staff distrital.
          </p>
        </div>
        <button
          onClick={handleOpenNuevaDesignacion}
          className="py-3 px-6 rounded-xl bg-clr4 dark:bg-dclr4 text-white font-black uppercase text-[0.8em] tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center gap-2 cursor-pointer"
        >
          <span>➕</span> Designar Miembro del Staff
        </button>
      </div>

      {/* Lista del Staff Distrital */}
      {staffList.length === 0 ? (
        <div className="p-12 text-center bg-pclr1 dark:bg-pdclr1 rounded-2xl border border-dashed border-pclr13 dark:border-pdclr13">
          <span className="text-4xl block mb-2">👥</span>
          <p className="font-bold text-[0.9em] text-pclr4 dark:text-pdclr4 opacity-90">
            Aún no hay dirigentes designados en el Staff Distrital.
          </p>
          <p className="text-[0.8em] text-pclr4 dark:text-pdclr4 opacity-70 mt-1">
            Haz clic en &quot;Designar Miembro del Staff&quot; para sumar dirigentes de los grupos del distrito a tu equipo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staffList.map((m) => {
            const grupoOrigen = m.grupo?.nombre || 'Distrito / Sin Grupo';
            return (
              <div
                key={m.id}
                className="p-5 rounded-2xl bg-pclr1 dark:bg-pdclr1 border border-pclr13 dark:border-pdclr13 flex flex-col justify-between hover:border-pclr4 dark:hover:border-pdclr4 transition-all"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div>
                      <h3 className="font-black text-lg text-pclr4 dark:text-pdclr4 leading-snug">
                        {m.nombres} {m.apellidos}
                      </h3>
                      <p className="text-[0.8em] text-pclr7 dark:text-pdclr7 font-bold">
                        RUT: <span className="font-mono">{m.rut}</span>
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[0.7em] font-black uppercase tracking-wider bg-clr4/15 dark:bg-dclr4/20 text-clr4 dark:text-dclr4 border border-clr4/20 shrink-0">
                      {m.cargo_distrital || 'Staff'}
                    </span>
                  </div>

                  <div className="space-y-1.5 mt-3 text-[0.85em]">
                    <div className="flex items-center gap-2 text-pclr4 dark:text-pdclr4 opacity-90">
                      <span className="font-bold opacity-60">Grupo de Origen:</span>
                      <span className="font-bold">{grupoOrigen}</span>
                    </div>
                    {m.email && (
                      <div className="flex items-center gap-2 text-pclr4 dark:text-pdclr4 opacity-80">
                        <span className="font-bold opacity-60">Email:</span>
                        <span className="font-mono text-[0.9em]">{m.email}</span>
                      </div>
                    )}
                    {m.telefono && (
                      <div className="flex items-center gap-2 text-pclr4 dark:text-pdclr4 opacity-80">
                        <span className="font-bold opacity-60">Teléfono:</span>
                        <span className="font-mono text-[0.9em]">{m.telefono}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 mt-2">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-md text-[0.7em] font-black uppercase ${
                          m.es_equipo_distrital
                            ? 'bg-green-500/20 text-green-700 dark:text-green-300'
                            : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {m.es_equipo_distrital ? '✓ Privilegios Distritales Activos' : '○ Cargo Honorario'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex justify-end gap-2 mt-5 pt-3 border-t border-pclr13 dark:border-pdclr13">
                  <button
                    onClick={() => handleOpenEditar(m)}
                    className="px-3.5 py-1.5 rounded-xl border border-pclr13 dark:border-pdclr13 text-pclr4 dark:text-pdclr4 hover:bg-pclr3 dark:hover:bg-pdclr3 text-xs font-bold uppercase transition-all"
                  >
                    ✏️ Editar Cargo
                  </button>
                  <button
                    onClick={() => setRemovingId(m.id)}
                    className="px-3.5 py-1.5 rounded-xl border border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-500/10 text-xs font-bold uppercase transition-all"
                  >
                    ❌ Remover
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Designar / Editar */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-pclr1 dark:bg-pdclr1 rounded-2xl p-6 border border-pclr13 dark:border-pdclr13 shadow-2xl space-y-5">
            <div className="flex justify-between items-center border-b border-pclr13 dark:border-pdclr13 pb-3">
              <h3 className="font-black text-lg uppercase text-pclr4 dark:text-pdclr4">
                {editingTarget ? 'Editar Cargo en Staff Distrital' : 'Designar Miembro del Staff Distrital'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-sm font-bold opacity-60 hover:opacity-100"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleGuardarDesignacion} className="space-y-4">
              {!editingTarget && (
                <>
                  {/* Filtro por Grupo */}
                  {grupos.length > 0 && (
                    <div>
                      <label className="block text-xs font-black uppercase tracking-wider text-pclr4 dark:text-pdclr4 mb-1">
                        1. Filtrar por Grupo Scout de origen (Opcional):
                      </label>
                      <select
                        value={filtroGrupoId}
                        onChange={(e) => setFiltroGrupoId(e.target.value)}
                        className="w-full p-2.5 rounded-xl bg-pclr3 dark:bg-pdclr3 border border-pclr13 dark:border-pdclr13 text-sm font-bold outline-none"
                      >
                        <option value="">Todos los Grupos del Distrito</option>
                        {grupos.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.nombre}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Selector de Dirigente */}
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-pclr4 dark:text-pdclr4 mb-1">
                      2. Selecciona al Dirigente o Guiadora:
                    </label>
                    <select
                      value={selectedDirigenteId}
                      onChange={(e) => setSelectedDirigenteId(e.target.value)}
                      required
                      className="w-full p-2.5 rounded-xl bg-pclr3 dark:bg-pdclr3 border border-pclr13 dark:border-pdclr13 text-sm font-bold outline-none"
                    >
                      <option value="">-- Elige un dirigente registrado --</option>
                      {dirigentesDisponibles.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.nombres} {d.apellidos} ({d.roles?.name || 'Dirigente'} - {d.grupo?.nombre || 'Distrito'})
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {editingTarget && (
                <div className="p-3 rounded-xl bg-pclr3 dark:bg-pdclr3 text-sm">
                  <span className="font-bold opacity-60 text-xs block">Miembro Seleccionado:</span>
                  <span className="font-black text-base">
                    {editingTarget.nombres} {editingTarget.apellidos}
                  </span>
                  <span className="text-xs opacity-80 block">
                    {editingTarget.grupo?.nombre || 'Distrital'}
                  </span>
                </div>
              )}

              {/* Cargo Distrital */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-pclr4 dark:text-pdclr4 mb-1">
                  Cargo Distrital Asignado:
                </label>
                <input
                  type="text"
                  value={cargoDistrital}
                  onChange={(e) => setCargoDistrital(e.target.value)}
                  placeholder="Ej: Comisionado de Programa, Tesorero Distrital..."
                  required
                  list="cargos-sugeridos"
                  className="w-full p-2.5 rounded-xl bg-pclr3 dark:bg-pdclr3 border border-pclr13 dark:border-pdclr13 text-sm font-bold outline-none"
                />
                <datalist id="cargos-sugeridos">
                  {CARGOS_SUGERIDOS.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>

              {/* Checkbox Privilegios */}
              <div className="flex items-start gap-3 p-3 rounded-xl bg-pclr3/50 dark:bg-pdclr3/50 border border-pclr13 dark:border-pdclr13">
                <input
                  type="checkbox"
                  id="esEquipoDistrital"
                  checked={esEquipoDistrital}
                  onChange={(e) => setEsEquipoDistrital(e.target.checked)}
                  className="mt-1 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="esEquipoDistrital" className="text-xs font-medium cursor-pointer">
                  <span className="font-bold block text-pclr4 dark:text-pdclr4">
                    Habilitar privilegios operativos distritales
                  </span>
                  <span className="opacity-80">
                    Permite a este dirigente ingresar y gestionar Actas, Tesorería, Inventario y publicar Artículos oficiales en el sitio del Distrito.
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-pclr13 dark:border-pdclr13">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase opacity-80 hover:opacity-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-clr4 dark:bg-dclr4 text-white text-xs font-black uppercase tracking-wider hover:brightness-110 disabled:opacity-50"
                >
                  {submitting ? 'Guardando...' : editingTarget ? 'Actualizar Cargo' : 'Confirmar Designación'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Confirmación Remover */}
      {removingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-pclr1 dark:bg-pdclr1 rounded-2xl p-6 border border-pclr13 dark:border-pdclr13 shadow-2xl space-y-4">
            <h3 className="font-black text-lg text-pclr4 dark:text-pdclr4">
              ¿Remover del Staff Distrital?
            </h3>
            <p className="text-sm font-medium opacity-80 leading-relaxed">
              El dirigente volverá a tener privilegios exclusivos de su grupo scout y no podrá gestionar datos del Distrito. Sus datos personales y de su grupo de origen no se verán afectados.
            </p>
            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setRemovingId(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold uppercase opacity-80 hover:opacity-100"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleRemover(removingId)}
                className="px-5 py-2 rounded-xl bg-red-600 text-white text-xs font-black uppercase tracking-wider hover:bg-red-700 disabled:opacity-50"
              >
                {submitting ? 'Removiendo...' : 'Sí, Remover'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
