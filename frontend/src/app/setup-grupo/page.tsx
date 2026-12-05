'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import SecondaryHeader from '@/components/SecondaryHeader';
import { validateGroupCodeAction, completeGroupSetupAction, type SetupGroupFormData } from './actions';
import { validarRut } from '@/lib/validation-utils';
import { COMUNAS_CHILE, ZONAS_AGSCH, DISTRITOS_AGSCH } from '@/lib/territorio-agsch';
import { useSiteConfigSafe } from '@/contexts/site-config-context';
import { useTenant } from '@/contexts/TenantContext';
import type { Grupo } from '@/types';

function SetupGrupoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCode = searchParams.get('codigo') || '';
  const config = useSiteConfigSafe();
  const { distrito } = useTenant();
  const logoDistrito = config?.branding.logo_header || distrito?.logo_url || '/agsch.svg';

  const [codigoInput, setCodigoInput] = useState(initialCode);
  const [validating, setValidating] = useState(false);
  const [grupoValidado, setGrupoValidado] = useState<Grupo | null>(null);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmPassword, setConfirmPassword] = useState('');

  const [formData, setFormData] = useState<SetupGroupFormData>({
    codigoActivacion: initialCode,
    nombreOficial: '',
    nombreCorto: '',
    slogan: 'Siempre Listos para Servir',
    colorPrimario: '#001558',
    colorSecundario: '#feb135',
    direccionLocal: '',
    comuna: '',
    zona: '',
    distrito: '',
    horariosFuncionamiento: '',
    historiaResumen: '',
    unidadesActivas: [
      { id: 6, nombre: 'Bandada de Golondrinas', activa: true },
      { id: 1, nombre: 'Manada de Lobatos', activa: true },
      { id: 2, nombre: 'Compañía de Guías', activa: true },
      { id: 3, nombre: 'Tropa Scout', activa: true },
      { id: 4, nombre: 'Avanzada Pioneros', activa: true },
      { id: 5, nombre: 'Clan Rover', activa: true },
    ],
    adminNombres: '',
    adminApellidos: '',
    adminRut: '',
    adminEmail: '',
    adminPassword: '',
    adminTelefono: '+56 9 ',
    claveRegistro: '',
  });

  const isRutValid = validarRut(formData.adminRut);
  const passwordsMatch = formData.adminPassword.length >= 6 && formData.adminPassword === confirmPassword;

  // Validar código si ya viene por URL
  useEffect(() => {
    if (initialCode) {
      handleValidateCode(initialCode);
    }
  }, [initialCode]);

  const handleValidateCode = async (codeToTest: string) => {
    setErrorMsg(null);
    setValidating(true);
    try {
      const res = await validateGroupCodeAction(codeToTest);
      if (res.valid && res.grupo) {
        setGrupoValidado(res.grupo);
        const grpConfig = (res.grupo.configuracion || {}) as Record<string, any>;
        const inheritedZona = grpConfig.branding?.zona || grpConfig.zona || '';

        setFormData((prev) => ({
          ...prev,
          codigoActivacion: codeToTest.trim().toUpperCase(),
          nombreOficial: res.grupo?.nombre || prev.nombreOficial,
          nombreCorto: res.grupo?.nombre || prev.nombreCorto,
          zona: prev.zona || inheritedZona,
        }));
      } else {
        setErrorMsg(res.error || 'Código inválido o ya utilizado.');
        setGrupoValidado(null);
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Error al validar el código.');
    } finally {
      setValidating(false);
    }
  };

  const handleNext = () => {
    setErrorMsg(null);
    if (step === 1 && !formData.nombreOficial.trim()) {
      setErrorMsg('Ingresa el nombre oficial del grupo.');
      return;
    }
    if (step === 2) {
      if (!formData.direccionLocal.trim()) {
        setErrorMsg('Ingresa la dirección o local de reunión del grupo.');
        return;
      }
      if (!formData.horariosFuncionamiento.trim()) {
        setErrorMsg('Ingresa los días y horarios de funcionamiento del grupo.');
        return;
      }
      if (!formData.comuna?.trim()) {
        setErrorMsg('Selecciona la comuna de la sede o local.');
        return;
      }
    }
    setStep((s) => s + 1);
  };

  const handlePrev = () => {
    setErrorMsg(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!validarRut(formData.adminRut)) {
      setErrorMsg('El R.U.T. de la jefatura no es válido. Revisa el número y el dígito verificador.');
      return;
    }
    if (!formData.adminEmail.includes('@')) {
      setErrorMsg('Ingresa un correo electrónico válido para la jefatura.');
      return;
    }
    if (formData.adminPassword.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (formData.adminPassword !== confirmPassword) {
      setErrorMsg('Las contraseñas no coinciden. Por favor confirma la contraseña exactamente igual.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await completeGroupSetupAction(formData);
      if (res.success) {
        router.push('/login?setup=success');
      } else {
        setErrorMsg(res.error || 'Error al completar la activación del grupo.');
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Error inesperado al activar el grupo.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-clr1 dark:bg-dclr1 font-body transition-colors">
      <SecondaryHeader />

      <main className="max-w-[840px] mx-auto px-6 py-28">
        <div className="p-8 md:p-12 rounded-[2.5rem] bg-clr1 dark:bg-dclr1 border border-clr7 dark:border-dclr7 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-flex items-center justify-center p-2 rounded-full bg-clr4/10 mb-3">
              <img src={logoDistrito} alt="Logo del Distrito" className="w-20 h-20 object-contain" />
            </span>
            <h1 className="text-2xl md:text-3xl font-black font-display text-clr4 dark:text-dclr4 uppercase leading-tight">
              Activación de Grupo
            </h1>
            <p className="text-[0.85em] text-clr2 dark:text-dclr2 opacity-75 mt-2 font-medium">
              {grupoValidado
                ? `Paso ${step} de 4 — Configura la plataforma de tu grupo (${grupoValidado.nombre})`
                : 'Ingresa el código de activación otorgado por tu Distrito'}
            </p>

            {grupoValidado && (
              <div className="flex gap-2 max-w-xs mx-auto mt-6">
                {[1, 2, 3, 4].map((s) => (
                  <div
                    key={s}
                    className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                      s <= step ? 'bg-clr4 dark:bg-dclr4' : 'bg-clr7 dark:bg-dclr7 opacity-40'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-[0.85em] font-bold text-center">
              ⚠️ {errorMsg}
            </div>
          )}

          {/* PASO 0: Solicitar Código si no está validado */}
          {!grupoValidado ? (
            <div className="max-w-md mx-auto space-y-6">
              <div>
                <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-2">
                  Código de Activación del Grupo
                </label>
                <input
                  type="text"
                  value={codigoInput}
                  onChange={(e) => setCodigoInput(e.target.value.toUpperCase())}
                  placeholder="Ej: DIST-SF-82A1"
                  className="w-full p-4 rounded-2xl border-2 border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-black text-center text-xl tracking-widest outline-none focus:border-clr4"
                />
              </div>

              <button
                type="button"
                disabled={validating || !codigoInput.trim()}
                onClick={() => handleValidateCode(codigoInput)}
                className="w-full py-4 rounded-2xl bg-clr4 dark:bg-dclr4 text-white font-black uppercase text-[0.85em] tracking-wider hover:opacity-90 transition-all shadow-lg disabled:opacity-50"
              >
                {validating ? 'Verificando Código...' : 'Verificar y Comenzar ➔'}
              </button>

              <div className="text-center text-[0.8em] opacity-60">
                ¿No tienes un código? Solicítalo al Equipo de tu Distrito.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* PASO 1: Identidad y Colores */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-lg font-black uppercase text-clr4 dark:text-dclr4 border-b border-clr7 dark:border-dclr7 pb-2">
                    1. Identidad y Colores Institucionales
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Nombre Oficial del Grupo *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nombreOficial}
                        onChange={(e) => setFormData({ ...formData, nombreOficial: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      />
                    </div>
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Nombre Corto / Apodo
                      </label>
                      <input
                        type="text"
                        value={formData.nombreCorto}
                        onChange={(e) => setFormData({ ...formData, nombreCorto: e.target.value })}
                        placeholder="Ej: Don Claudio"
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Slogan o Lema del Grupo
                    </label>
                    <input
                      type="text"
                      value={formData.slogan}
                      onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
                      placeholder="Ej: Siempre Listos para Servir"
                      className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Color Primario del Pañolín / Grupo
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={formData.colorPrimario}
                          onChange={(e) => setFormData({ ...formData, colorPrimario: e.target.value })}
                          className="w-12 h-12 rounded-xl cursor-pointer border-0 p-0"
                        />
                        <input
                          type="text"
                          value={formData.colorPrimario}
                          onChange={(e) => setFormData({ ...formData, colorPrimario: e.target.value })}
                          className="flex-1 p-3 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] uppercase"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Color Secundario del Pañolín / Grupo
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={formData.colorSecundario}
                          onChange={(e) => setFormData({ ...formData, colorSecundario: e.target.value })}
                          className="w-12 h-12 rounded-xl cursor-pointer border-0 p-0"
                        />
                        <input
                          type="text"
                          value={formData.colorSecundario}
                          onChange={(e) => setFormData({ ...formData, colorSecundario: e.target.value })}
                          className="flex-1 p-3 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] uppercase"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PASO 2: Local y Horarios */}
              {step === 2 && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-lg font-black uppercase text-clr4 dark:text-dclr4 border-b border-clr7 dark:border-dclr7 pb-2">
                    2. Local de Reunión y Horarios
                  </h3>

                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Dirección o Local de Reunión *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.direccionLocal}
                      onChange={(e) => setFormData({ ...formData, direccionLocal: e.target.value })}
                      placeholder="Ej: Parroquia San José, Av. San José de la Estrella 1004"
                      className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Zona Scout
                      </label>
                      <select
                        value={formData.zona || ''}
                        onChange={(e) => setFormData({ ...formData, zona: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      >
                        <option value="">Selecciona Zona...</option>
                        {ZONAS_AGSCH.map((z) => (
                          <option key={z} value={z}>{z}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Distrito Scout
                      </label>
                      <select
                        value={formData.distrito || ''}
                        onChange={(e) => setFormData({ ...formData, distrito: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      >
                        <option value="">Selecciona Distrito...</option>
                        {DISTRITOS_AGSCH.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Días y Horarios de Funcionamiento *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.horariosFuncionamiento}
                        onChange={(e) => setFormData({ ...formData, horariosFuncionamiento: e.target.value })}
                        placeholder="Ej: Sábados de 15:30 a 18:30 hrs"
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      />
                    </div>
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Comuna de la Sede / Local *
                      </label>
                      <select
                        required
                        value={formData.comuna || ''}
                        onChange={(e) => setFormData({ ...formData, comuna: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      >
                        <option value="">Selecciona Comuna...</option>
                        {COMUNAS_CHILE.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Breve Reseña Histórica del Grupo
                    </label>
                    <textarea
                      rows={3}
                      value={formData.historiaResumen}
                      onChange={(e) => setFormData({ ...formData, historiaResumen: e.target.value })}
                      placeholder="Fundado en 1995 al alero de la comunidad..."
                      className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-medium text-[0.85em] outline-none focus:border-clr4"
                    />
                  </div>
                </div>
              )}

              {/* PASO 3: Unidades y Ramas Activas */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-lg font-black uppercase text-clr4 dark:text-dclr4 border-b border-clr7 dark:border-dclr7 pb-2">
                    3. Ramas y Unidades Activas en tu Grupo
                  </h3>
                  <p className="text-[0.8em] opacity-75">
                    Activa las ramas que funcionan actualmente en tu grupo y personaliza el nombre propio de cada unidad:
                  </p>

                  <div className="space-y-3">
                    {formData.unidadesActivas.map((u, idx) => (
                      <div
                        key={u.id}
                        className="flex items-center gap-3 p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1/50"
                      >
                        <input
                          type="checkbox"
                          checked={u.activa}
                          onChange={(e) => {
                            const updated = [...formData.unidadesActivas];
                            updated[idx].activa = e.target.checked;
                            setFormData({ ...formData, unidadesActivas: updated });
                          }}
                          className="w-5 h-5 rounded cursor-pointer text-clr4"
                        />
                        <input
                          type="text"
                          value={u.nombre}
                          disabled={!u.activa}
                          onChange={(e) => {
                            const updated = [...formData.unidadesActivas];
                            updated[idx].nombre = e.target.value;
                            setFormData({ ...formData, unidadesActivas: updated });
                          }}
                          className="flex-1 p-2 rounded-lg border border-transparent focus:border-clr7 bg-transparent text-clr2 dark:text-dclr2 font-bold text-[0.9em] disabled:opacity-40"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PASO 4: Responsable de Grupo y Clave de Registro */}
              {step === 4 && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-lg font-black uppercase text-clr4 dark:text-dclr4 border-b border-clr7 dark:border-dclr7 pb-2">
                    4. Cuenta de Responsable de Administracion
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Nombres de Responsable *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.adminNombres}
                        onChange={(e) => setFormData({ ...formData, adminNombres: e.target.value })}
                        placeholder="Primer Nombre Segundo Nombre"
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      />
                    </div>
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Apellidos de Responsable *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.adminApellidos}
                        onChange={(e) => setFormData({ ...formData, adminApellidos: e.target.value })}
                        placeholder="Primer Apellido Segundo Apellido"
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        R.U.T. (Usuario de Inicio de Sesión) *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.adminRut}
                        onChange={(e) => {
                          let v = e.target.value.toUpperCase().replace(/[^0-9K]/g, '');
                          if (v.length > 1) v = v.slice(0, -1) + '-' + v.slice(-1);
                          setFormData({ ...formData, adminRut: v });
                        }}
                        placeholder="12345678-9"
                        className={`w-full p-3.5 rounded-xl border bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none transition-colors ${
                          formData.adminRut.length >= 8
                            ? isRutValid
                              ? 'border-green-500 focus:border-green-600'
                              : 'border-red-500 focus:border-red-600'
                            : 'border-clr7 dark:border-dclr7 focus:border-clr4'
                        }`}
                      />
                      {formData.adminRut.length >= 3 && (
                        <p className={`text-[0.75em] mt-1 font-bold ${isRutValid ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                          {isRutValid ? '✓ R.U.T. válido' : '✕ R.U.T. inválido (formato: 12345678-9 o 12345678-K)'}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Correo Electrónico Real *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.adminEmail}
                        onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                        placeholder="responsable@grupo.cl"
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Contraseña (mínimo 6 caracteres) *
                      </label>
                      <input
                        type="password"
                        required
                        value={formData.adminPassword}
                        onChange={(e) => setFormData({ ...formData, adminPassword: e.target.value })}
                        placeholder="••••••••"
                        className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                      />
                      {formData.adminPassword.length > 0 && formData.adminPassword.length < 6 && (
                        <p className="text-[0.75em] mt-1 text-red-500 font-bold">
                          ✕ Mínimo 6 caracteres
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                        Confirmar Contraseña *
                      </label>
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className={`w-full p-3.5 rounded-xl border bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none transition-colors ${
                          confirmPassword.length > 0
                            ? passwordsMatch
                              ? 'border-green-500 focus:border-green-600'
                              : 'border-red-500 focus:border-red-600'
                            : 'border-clr7 dark:border-dclr7 focus:border-clr4'
                        }`}
                      />
                      {confirmPassword.length > 0 && (
                        <p className={`text-[0.75em] mt-1 font-bold ${passwordsMatch ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                          {passwordsMatch ? '✓ Las contraseñas coinciden' : '✕ Las contraseñas no coinciden'}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Clave de Registro para Miembros *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.claveRegistro}
                      onChange={(e) => setFormData({ ...formData, claveRegistro: e.target.value })}
                      placeholder="2026"
                      className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                    />
                  </div>
                </div>
              )}

              {/* Botones */}
              <div className="flex justify-between items-center pt-6 border-t border-clr7 dark:border-dclr7">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="py-3 px-6 rounded-xl border border-clr7 dark:border-dclr7 font-bold uppercase text-[0.8em] text-clr2 dark:text-dclr2 hover:bg-clr7/20 transition-all"
                  >
                    ← Anterior
                  </button>
                ) : <div />}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="py-3 px-8 rounded-xl bg-clr4 dark:bg-dclr4 text-white font-black uppercase text-[0.8em] tracking-wider hover:opacity-90 transition-all shadow-md"
                  >
                    Siguiente →
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="py-3 px-8 rounded-xl bg-clr6 text-white font-black uppercase text-[0.8em] tracking-wider hover:opacity-90 transition-all shadow-lg disabled:opacity-50"
                  >
                    {submitting ? 'Activando Grupo...' : 'Finalizar y Entrar al Grupo ⚜️'}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

export default function SetupGrupoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-clr1 flex items-center justify-center font-bold">Cargando...</div>}>
      <SetupGrupoContent />
    </Suspense>
  );
}
