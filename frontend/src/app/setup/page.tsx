'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SecondaryHeader from '@/components/SecondaryHeader';
import { checkIsFirstRun, completeDistrictSetupAction, type SetupDistrictFormData } from './actions';
import { validarRut, validarEmail, aplicarMascaraTelefono, validarTelefonoChileno } from '@/lib/validation-utils';
import { supabase } from '@/lib/supabase';
import { ZONAS_AGSCH, normalizarZonaAGSCh } from '@/lib/territorio-agsch';

export default function SetupDistrictWizardPage() {
  const router = useRouter();
  const [loadingCheck, setLoadingCheck] = useState(true);
  const [isFirstRun, setIsFirstRun] = useState(false);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [confirmPassword, setConfirmPassword] = useState('');

  const [formData, setFormData] = useState<SetupDistrictFormData>({
    nombreDistrito: '',
    slugDistrito: '',
    region: '',
    zona: '',
    sloganDistrital: '',
    misionDistrital: '',
    dominioRaiz: '',
    emailContacto: '',
    adminNombres: '',
    adminApellidos: '',
    adminRut: '',
    adminEmail: '',
    adminPassword: '',
    adminTelefono: '+56 9 ',
    cargoDistrital: '',
  });

  const isRutValid = validarRut(formData.adminRut);
  const isAdminEmailValid = validarEmail(formData.adminEmail);
  const isEmailContactoValid = validarEmail(formData.emailContacto);
  const isAdminPhoneValid = validarTelefonoChileno(formData.adminTelefono);
  const passwordsMatch = formData.adminPassword.length >= 6 && formData.adminPassword === confirmPassword;

  useEffect(() => {
    async function verify() {
      try {
        const res = await checkIsFirstRun();
        setIsFirstRun(res.isFirstRun);

        // Pre-cargar valores existentes si están disponibles en configuracion_sitio
        const { data: configRows } = await supabase
          .from('configuracion_sitio')
          .select('categoria, clave, valor')
          .in('categoria', ['branding', 'contact']);

        if (configRows && configRows.length > 0) {
          let bZona = '';
          let bNombre = '';
          let bRegion = '';
          let bSlogan = '';
          let bMision = '';

          for (const row of configRows) {
            let val = row.valor;
            if (typeof val === 'string') {
              try { val = JSON.parse(val); } catch { /* valor simple */ }
            }
            if (row.categoria === 'branding' && row.clave === 'zona' && typeof val === 'string') bZona = val;
            if (row.categoria === 'branding' && row.clave === 'nombre_corto' && typeof val === 'string') bNombre = val;
            if (row.categoria === 'branding' && row.clave === 'slogan' && typeof val === 'string') bSlogan = val;
            if (row.categoria === 'branding' && row.clave === 'mision' && typeof val === 'string') bMision = val;
            if (row.categoria === 'contact' && row.clave === 'region' && typeof val === 'string') bRegion = val;
          }

          setFormData((prev) => ({
            ...prev,
            nombreDistrito: bNombre || prev.nombreDistrito,
            sloganDistrital: bSlogan || prev.sloganDistrital,
            misionDistrital: bMision || prev.misionDistrital,
            zona: bZona.trim() ? normalizarZonaAGSCh(bZona) : prev.zona,
            region: bRegion.trim() || prev.region,
          }));
        }
      } catch {
        setIsFirstRun(false);
      } finally {
        setLoadingCheck(false);
      }
    }
    verify();
  }, []);

  const handleNext = () => {
    setGeneralError(null);
    if (step === 1) {
      if (!formData.nombreDistrito.trim()) {
        setGeneralError('Por favor indica el nombre oficial del Distrito.');
        return;
      }
    }
    if (step === 2) {
      if (!formData.dominioRaiz.trim() || !validarEmail(formData.emailContacto)) {
        setGeneralError('Ingresa un dominio y un correo de contacto válidos (ej: contacto@distrito.cl).');
        return;
      }
    }
    setStep((s) => s + 1);
  };

  const handlePrev = () => {
    setGeneralError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    if (!validarRut(formData.adminRut)) {
      setGeneralError('El R.U.T. de la jefatura distrital no es válido. Revisa el número y el dígito verificador.');
      return;
    }
    if (!validarEmail(formData.adminEmail)) {
      setGeneralError('Ingresa un correo electrónico válido para la jefatura (ej: nombre@correo.cl).');
      return;
    }
    if (formData.adminTelefono && formData.adminTelefono.trim() !== '+56 9 ' && !validarTelefonoChileno(formData.adminTelefono)) {
      setGeneralError('El teléfono de contacto debe tener 9 dígitos válidos (+56 9 XXXX XXXX).');
      return;
    }
    if (formData.adminPassword.length < 6) {
      setGeneralError('La contraseña debe tener un mínimo de 6 caracteres.');
      return;
    }
    if (formData.adminPassword !== confirmPassword) {
      setGeneralError('Las contraseñas no coinciden. Por favor confirma la contraseña exactamente igual.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await completeDistrictSetupAction(formData);
      if (res.success) {
        router.push('/login?setup=success');
      } else {
        setGeneralError(res.error || 'Ocurrió un error al configurar el distrito.');
      }
    } catch (err: unknown) {
      setGeneralError(err instanceof Error ? err.message : 'Error inesperado al enviar el formulario.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCheck) {
    return (
      <div className="min-h-screen bg-clr1 dark:bg-dclr1 font-body flex items-center justify-center p-6">
        <p className="text-clr4 dark:text-dclr4 font-black uppercase tracking-widest text-[0.9em] animate-pulse">
          Verificando estado del Distrito...
        </p>
      </div>
    );
  }

  if (!isFirstRun) {
    return (
      <div className="min-h-screen bg-clr1 dark:bg-dclr1 font-body">
        <SecondaryHeader />
        <main className="max-w-[720px] mx-auto px-6 py-32 text-center">
          <div className="p-10 rounded-[2.5rem] bg-clr1 dark:bg-dclr1 border border-clr7 dark:border-dclr7 shadow-2xl">
            <span className="text-5xl block mb-4">🛡️</span>
            <h1 className="text-2xl font-black font-display text-clr4 dark:text-dclr4 uppercase mb-4">
              Distrito Ya Configurado
            </h1>
            <p className="text-[0.9em] text-clr2 dark:text-dclr2 opacity-80 mb-8 font-medium leading-relaxed">
              La plataforma distrital ya cuenta con su organización y jefatura iniciales configuradas.
              Por motivos de seguridad, este asistente no puede volver a ejecutarse.
            </p>
            <Link
              href="/login"
              className="inline-block py-3 px-8 rounded-xl bg-clr4 dark:bg-dclr4 text-white font-black uppercase text-[0.8em] tracking-wider hover:opacity-90 transition-all shadow-md"
            >
              Ir a Iniciar Sesión ➔
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-clr1 dark:bg-dclr1 font-body transition-colors">
      <SecondaryHeader />

      <main className="max-w-[800px] mx-auto px-6 py-28">
        <div className="p-8 md:p-12 rounded-[2.5rem] bg-clr1 dark:bg-dclr1 border border-clr7 dark:border-dclr7 shadow-2xl">
          {/* Encabezado */}
          <div className="text-center mb-8">
            <span className="inline-block p-1 rounded-full bg-clr4/10 text-clr4 dark:text-dclr4 text-3xl mb-3">
              <img src="/agsch.svg" alt="Logo de la Plataforma Distrital" className="w-20 h-20 mx-auto" />
            </span>
            <h1 className="text-2xl md:text-3xl font-black font-display text-clr4 dark:text-dclr4 uppercase leading-tight">
              Asistente de Inicialización Distrital
            </h1>
            <p className="text-[0.85em] text-clr2 dark:text-dclr2 opacity-75 mt-2 font-medium">
              Paso {step} de 3 — Configura tu Distrito para albergar a todos tus grupos federados
            </p>

            {/* Barra de Progreso */}
            <div className="flex gap-2 max-w-xs mx-auto mt-6">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                    s <= step ? 'bg-clr4 dark:bg-dclr4' : 'bg-clr7 dark:bg-dclr7 opacity-40'
                  }`}
                />
              ))}
            </div>
          </div>

          {generalError && (
            <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-[0.85em] font-bold text-center">
              ⚠️ {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* PASO 1: Identidad del Distrito */}
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <h3 className="text-lg font-black uppercase text-clr4 dark:text-dclr4 border-b border-clr7 dark:border-dclr7 pb-2">
                  1. Identidad Institucional del Distrito
                </h3>
                <div>
                  <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                    Nombre del Distrito <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nombreDistrito}
                    onChange={(e) => setFormData({ ...formData, nombreDistrito: e.target.value })}
                    placeholder="Ej: Distrito La Granja"
                    className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Zona
                    </label>
                    <select
                      value={formData.zona}
                      onChange={(e) => setFormData({ ...formData, zona: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                    >
                      <option value="">Selecciona Zona Scout...</option>
                      {ZONAS_AGSCH.map((z) => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Región
                    </label>
                    <input
                      type="text"
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      placeholder="Ej: Región de Valparaíso"
                      className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                    Slogan del Encabezado (Lema Corto)
                  </label>
                  <input
                    type="text"
                    value={formData.sloganDistrital}
                    onChange={(e) => setFormData({ ...formData, sloganDistrital: e.target.value })}
                    placeholder="Ej: Siempre Guia - Siempre Scout"
                    className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                  />
                  <p className="text-[0.75em] text-clr2 opacity-70 mt-1">
                    Frase breve que acompaña al logotipo en la barra de navegación superior.
                  </p>
                </div>

                <div>
                  <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                    Misión o Propósito Distrital
                  </label>
                  <textarea
                    rows={2}
                    value={formData.misionDistrital}
                    onChange={(e) => setFormData({ ...formData, misionDistrital: e.target.value })}
                    placeholder="Ej: Coordinando la acción educativa y el servicio scout de nuestros grupos federados."
                    className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4 resize-none"
                  />
                  <p className="text-[0.75em] text-clr2 opacity-70 mt-1">
                    Declaración que se muestra en el pie de página (footer) y como descripción en motores de búsqueda.
                  </p>
                </div>
              </div>
            )}

            {/* PASO 2: Dominio y Contacto */}
            {step === 2 && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <h3 className="text-lg font-black uppercase text-clr4 dark:text-dclr4 border-b border-clr7 dark:border-dclr7 pb-2">
                  2. Dominio y Canales de Comunicación
                </h3>
                <div>
                  <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                    Dominio <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.dominioRaiz}
                    onChange={(e) => setFormData({ ...formData, dominioRaiz: e.target.value })}
                    placeholder="distrito.cl"
                    className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                  />
                  <p className="text-[0.75em] text-clr2 opacity-70 mt-1">
                    Todos los grupos del distrito operarán como subdominios de este dominio (ej: <code>sanfrancisco.{formData.dominioRaiz || 'distrito.cl'}</code>).
                  </p>
                </div>

                <div>
                  <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                    Correo Oficial de Contacto Distrital <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.emailContacto}
                    onChange={(e) => setFormData({ ...formData, emailContacto: e.target.value.trim() })}
                    placeholder="contacto@distrito.cl"
                    className={`w-full p-3.5 rounded-xl border bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none transition-colors ${
                      formData.emailContacto.length >= 3
                        ? isEmailContactoValid
                          ? 'border-green-500 focus:border-green-600'
                          : 'border-red-500 focus:border-red-600'
                        : 'border-clr7 dark:border-dclr7 focus:border-clr4'
                    }`}
                  />
                  {formData.emailContacto.length >= 3 && (
                    <p className={`text-[0.75em] mt-1 font-bold ${isEmailContactoValid ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                      {isEmailContactoValid ? '✓ Correo válido' : '✕ Ingresa un correo electrónico válido (ej: contacto@distrito.cl)'}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* PASO 3: Cuenta de la Director de Distrito */}
            {step === 3 && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <h3 className="text-lg font-black uppercase text-clr4 dark:text-dclr4 border-b border-clr7 dark:border-dclr7 pb-2">
                  3. Director(a) de Distrito o Administrador(a) del Sistema
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Nombres <span className="text-red-500">*</span>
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
                      Apellidos <span className="text-red-500">*</span>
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
                      R.U.T. (Usuario para Iniciar Sesión) <span className="text-red-500">*</span>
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
                      Cargo Distrital <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required 
                      value={formData.cargoDistrital}
                      onChange={(e) => setFormData({ ...formData, cargoDistrital: e.target.value })}
                      placeholder="Director(a) de Distrito"
                      className="w-full p-3.5 rounded-xl border border-clr7 dark:border-dclr7 bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none focus:border-clr4"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Correo Electrónico Real <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.adminEmail}
                      onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value.trim() })}
                      placeholder="director(a)@distrito.cl"
                      className={`w-full p-3.5 rounded-xl border bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none transition-colors ${
                        formData.adminEmail.length >= 3
                          ? isAdminEmailValid
                            ? 'border-green-500 focus:border-green-600'
                            : 'border-red-500 focus:border-red-600'
                          : 'border-clr7 dark:border-dclr7 focus:border-clr4'
                      }`}
                    />
                    {formData.adminEmail.length >= 3 && (
                      <p className={`text-[0.75em] mt-1 font-bold ${isAdminEmailValid ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                        {isAdminEmailValid ? '✓ Correo válido' : '✕ Ingresa un correo electrónico válido (ej: director(a)@distrito.cl)'}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Teléfono de Contacto <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.adminTelefono}
                      onChange={(e) => {
                        const masked = aplicarMascaraTelefono(e.target.value);
                        setFormData({ ...formData, adminTelefono: masked });
                      }}
                      placeholder="+56 9 1234 5678"
                      className={`w-full p-3.5 rounded-xl border bg-clr1 dark:bg-dclr1 text-clr2 dark:text-dclr2 font-bold text-[0.9em] outline-none transition-colors ${
                        formData.adminTelefono.trim() && formData.adminTelefono !== '+56 9 '
                          ? isAdminPhoneValid
                            ? 'border-green-500 focus:border-green-600'
                            : 'border-red-500 focus:border-red-600'
                          : 'border-clr7 dark:border-dclr7 focus:border-clr4'
                      }`}
                    />
                    {formData.adminTelefono.trim() && formData.adminTelefono !== '+56 9 ' && (
                      <p className={`text-[0.75em] mt-1 font-bold ${isAdminPhoneValid ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
                        {isAdminPhoneValid ? '✓ Teléfono válido (+56 9 XXXX XXXX)' : '✕ Formato requerido: +56 9 XXXX XXXX (9 dígitos)'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[0.8em] font-black uppercase tracking-wider text-clr4 dark:text-dclr4 mb-1">
                      Contraseña Maestra (mínimo 6 caracteres) <span className="text-red-500">*</span>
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
                      Confirmar Contraseña <span className="text-red-500">*</span>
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
              </div>
            )}

            {/* Botones de Navegación */}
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

              {step < 3 ? (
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
                  {submitting ? 'Inicializando Distrito...' : 'Finalizar y Crear Distrito ⚜️'}
                </button>
              )}
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
