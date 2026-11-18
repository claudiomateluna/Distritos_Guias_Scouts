'use client';

import { useState, useEffect } from 'react';
import { getGruposDistritoAction, createGrupoDistritoAction } from './actions';
import type { Grupo } from '@/types';
import { toast } from 'sonner';

export default function PanelGruposDistritoPage() {
  const [grupos, setGrupos] = useState<Grupo[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [nombre, setNombre] = useState('');
  const [subdominio, setSubdominio] = useState('');
  const [creating, setCreating] = useState(false);

  // Modal de éxito con código generado
  const [createdData, setCreatedData] = useState<{
    nombre: string;
    subdominio: string;
    codigo: string;
    enlace: string;
  } | null>(null);

  const fetchGrupos = async () => {
    setLoading(true);
    const data = await getGruposDistritoAction();
    setGrupos(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchGrupos();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await createGrupoDistritoAction({ nombre, subdominio });
      if (res.success && res.grupo && res.codigoActivacion && res.enlaceSetup) {
        toast.success('¡Grupo creado exitosamente!');
        setCreatedData({
          nombre: res.grupo.nombre,
          subdominio: res.grupo.subdominio,
          codigo: res.codigoActivacion,
          enlace: res.enlaceSetup,
        });
        setModalOpen(false);
        setNombre('');
        setSubdominio('');
        fetchGrupos();
      } else {
        toast.error(res.error || 'Error al crear el grupo.');
      }
    } catch {
      toast.error('Ocurrió un error al crear el grupo.');
    } finally {
      setCreating(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`¡${label} copiado al portapapeles!`);
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-pclr1 dark:bg-pdclr1 p-6 rounded-2xl border border-pclr13 dark:border-pdclr13">
        <div>
          <h2 className="text-xl font-black uppercase text-pclr4 dark:text-pdclr4 flex items-center gap-2">
            <span>⚜️</span> Grupos Scouts del Distrito
          </h2>
          <p className="text-[0.85em] text-pclr4 dark:text-pdclr4 opacity-80 mt-1 font-medium">
            Administra los grupos federados en tu distrito y genera códigos de activación para las nuevas jefaturas.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="py-3 px-6 rounded-xl bg-clr4 dark:bg-dclr4 text-white font-black uppercase text-[0.8em] tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center gap-2 cursor-pointer"
        >
          <span>➕</span> Nuevo Grupo Guias y Scouts
        </button>
      </div>

      {/* Modal Éxito de Creación con Código */}
      {createdData && (
        <div className="p-6 rounded-2xl bg-green-500/10 border-2 border-green-500/30 text-green-800 dark:text-green-300 space-y-4 animate-in fade-in zoom-in duration-300">
          <div className="flex justify-between items-start">
            <h3 className="font-black text-lg flex items-center gap-2">
              🎉 ¡Grupo {createdData.nombre} Registrado!
            </h3>
            <button
              onClick={() => setCreatedData(null)}
              className="text-sm font-bold opacity-70 hover:opacity-100"
            >
              ✕ Cerrar
            </button>
          </div>
          <p className="text-[0.85em] font-medium leading-relaxed">
            Comparte este código y enlace con la Jefatura de Grupo para que complete el asistente de configuración de su sitio:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/60 dark:bg-black/30 border border-green-500/20">
              <span className="text-[0.7em] font-black uppercase tracking-widest opacity-70 block mb-1">
                Código de Activación
              </span>
              <div className="flex justify-between items-center">
                <span className="font-mono font-black text-xl tracking-wider">{createdData.codigo}</span>
                <button
                  onClick={() => copyToClipboard(createdData.codigo, 'Código')}
                  className="py-1.5 px-3 rounded-lg bg-green-600 text-white font-bold text-xs hover:bg-green-700"
                >
                  Copiar
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/60 dark:bg-black/30 border border-green-500/20">
              <span className="text-[0.7em] font-black uppercase tracking-widest opacity-70 block mb-1">
                Enlace de Activación
              </span>
              <div className="flex justify-between items-center gap-2">
                <span className="font-mono text-xs truncate">{createdData.enlace}</span>
                <button
                  onClick={() => copyToClipboard(createdData.enlace, 'Enlace')}
                  className="py-1.5 px-3 rounded-lg bg-green-600 text-white font-bold text-xs hover:bg-green-700 flex-shrink-0"
                >
                  Copiar Link
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              const msg = `⚜️ *Activación Plataforma Grupo ${createdData.nombre}*\nEstimada Jefatura de Grupo, ya está creada la plataforma de su grupo en nuestro Distrito.\n\nPara configurar los colores, unidades y la cuenta de jefatura, ingresa en:\n🔗 ${createdData.enlace}\nCódigo: *${createdData.codigo}*`;
              copyToClipboard(msg, 'Mensaje para WhatsApp');
            }}
            className="w-full py-2.5 rounded-xl border border-green-500/40 text-[0.8em] font-bold uppercase tracking-wider hover:bg-green-500/10 transition-all text-center"
          >
            📋 Copiar plantilla de mensaje para WhatsApp / Email
          </button>
        </div>
      )}

      {/* Lista de Grupos */}
      {loading ? (
        <div className="p-12 text-center text-[0.85em] text-pclr4 dark:text-pdclr4 opacity-70 italic">Cargando grupos del distrito...</div>
      ) : grupos.length === 0 ? (
        <div className="p-12 text-center bg-pclr1 dark:bg-pdclr1 rounded-2xl border border-dashed border-pclr13 dark:border-pdclr13">
          <span className="text-4xl block mb-2">🏕️</span>
          <p className="font-bold text-[0.9em] text-pclr4 dark:text-pdclr4 opacity-90">Aún no hay grupos creados en este distrito.</p>
          <p className="text-[0.8em] text-pclr4 dark:text-pdclr4 opacity-70 mt-1">Haz clic en &quot;Nuevo Grupo Scout&quot; para registrar el primer grupo.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {grupos.map((g) => {
            const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000';
            const siteUrl = `http://${g.subdominio}.${rootDomain}`;
            const isLocal = rootDomain.includes('localhost');
            const targetUrl = isLocal ? `http://${g.subdominio}.localhost:3000` : `https://${g.subdominio}.${rootDomain}`;

            return (
              <div
                key={g.id}
                className="p-6 rounded-2xl bg-pclr1 dark:bg-pdclr1 border border-pclr13 dark:border-pdclr13 space-y-4 hover:border-pclr4 dark:hover:border-pdclr4 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-black text-lg text-pclr4 dark:text-pdclr4">{g.nombre}</h3>
                    <p className="text-[0.8em] font-mono text-pclr4 dark:text-pdclr4 opacity-80">
                      Subdominio: <span className="font-bold">{g.subdominio}</span>
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[0.7em] font-black uppercase tracking-wider ${
                      g.activo
                        ? 'bg-green-500/20 text-green-700 dark:text-green-300'
                        : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {g.activo ? '● Activo' : '○ Pendiente'}
                  </span>
                </div>

                {g.direccion_local && (
                  <p className="text-[0.8em] text-pclr4 dark:text-pdclr4 opacity-80">
                    📍 {g.direccion_local} {g.horarios_funcionamiento ? `• ${g.horarios_funcionamiento}` : ''}
                  </p>
                )}

                {!g.activo && g.codigo_activacion && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[0.8em] space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold opacity-80">Código:</span>
                      <span className="font-mono font-black">{g.codigo_activacion}</span>
                      <button
                        onClick={() => copyToClipboard(g.codigo_activacion || '', 'Código')}
                        className="py-1 px-2.5 rounded bg-amber-500/20 text-amber-900 dark:text-amber-200 text-xs font-bold"
                      >
                        Copiar
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-2 border-t border-pclr13 dark:border-pdclr13">
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 rounded-xl bg-pclr4 dark:bg-pdclr4 text-pclr1 dark:text-pdclr1 font-bold uppercase text-[0.75em] text-center hover:opacity-90 transition-all"
                  >
                    Visitar Sitio ➔
                  </a>
                  {!g.activo && (
                    <a
                      href={`${targetUrl}/setup-grupo?codigo=${g.codigo_activacion}`}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2 px-4 rounded-xl border border-pclr13 dark:border-pdclr13 text-pclr4 dark:text-pdclr4 font-bold uppercase text-[0.75em] text-center hover:bg-pclr13/20 dark:hover:bg-pdclr13/20 transition-all"
                      title="Enlace para configurar"
                    >
                      Asistente
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Nuevo Grupo */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-pclr1 dark:bg-pdclr1 p-8 rounded-3xl border border-pclr13 dark:border-pdclr13 shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-black uppercase text-pclr4 dark:text-pdclr4 flex items-center gap-2">
                <span>➕</span> Crear Grupo Guias y Scouts
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-lg font-bold text-pclr4 dark:text-pdclr4 opacity-60 hover:opacity-100 transition-opacity"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-[0.8em] font-black uppercase tracking-wider text-pclr4 dark:text-pdclr4 mb-1">
                  Nombre Oficial del Grupo *
                </label>
                <input
                  type="text"
                  required
                  value={nombre}
                  onChange={(e) => {
                    setNombre(e.target.value);
                    if (!subdominio) {
                      const auto = e.target.value
                        .toLowerCase()
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .replace(/[^a-z0-9]/g, '');
                      setSubdominio(auto);
                    }
                  }}
                  placeholder="Ej: Guías y Scouts La Maravilla"
                  className="w-full p-3.5 rounded-xl border border-pclr13 dark:border-pdclr13 bg-white dark:bg-[#151515] text-pclr4 dark:text-pdclr4 placeholder:text-pclr7/70 dark:placeholder:text-pdclr7/70 font-bold text-[0.9em] outline-none focus:border-pclr4 dark:focus:border-pdclr4 focus:ring-1 focus:ring-pclr4 dark:focus:ring-pdclr4 transition-all"
                />
              </div>

              <div>
                <label className="block text-[0.8em] font-black uppercase tracking-wider text-pclr4 dark:text-pdclr4 mb-1">
                  Subdominio Deseado *
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    required
                    value={subdominio}
                    onChange={(e) =>
                      setSubdominio(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, ''))
                    }
                    placeholder="lamaravilla"
                    className="flex-1 p-3.5 rounded-xl border border-pclr13 dark:border-pdclr13 bg-white dark:bg-[#151515] text-pclr4 dark:text-pdclr4 placeholder:text-pclr7/70 dark:placeholder:text-pdclr7/70 font-bold text-[0.9em] outline-none focus:border-pclr4 dark:focus:border-pdclr4 focus:ring-1 focus:ring-pclr4 dark:focus:ring-pdclr4 transition-all font-mono"
                  />
                  <span className="text-[0.8em] font-mono text-pclr4 dark:text-pdclr4 opacity-75 font-semibold">.{process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'distrito.cl'}</span>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-pclr13 dark:border-pdclr13">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="py-2.5 px-5 rounded-xl border border-pclr13 dark:border-pdclr13 text-pclr4 dark:text-pdclr4 hover:bg-pclr13/30 dark:hover:bg-pdclr13/30 text-[0.8em] font-bold uppercase transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="py-2.5 px-6 rounded-xl bg-clr4 dark:bg-dclr4 text-white text-[0.8em] font-black uppercase hover:brightness-110 disabled:opacity-50 transition-all cursor-pointer shadow-md"
                >
                  {creating ? 'Creando...' : 'Crear y Generar Código ➔'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
