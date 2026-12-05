# Plataforma Web Multi-Tenant (PWA) para Distritos de Guías y Scouts ⚜️

> **Plataforma unificada para Distritos Scouts y sus Grupos federados.**  
> Permite a una organización distrital (ej: `distrito.cl`) albergar de forma autónoma, soberana y segura a todos sus grupos scouts en sus propios subdominios (`sugrupo.distrito.cl`, `nuamana.distrito.cl`), compartiendo un único servidor VPS económico sin duplicar bases de datos ni agotar la memoria RAM.

[Basada en la arquitectura de la PWA del Grupo Guías y Scouts Nua Mana](https://nuamana.cl)

[![Manual de Uso](https://img.shields.io/badge/📘_Manual_de_Uso-MANUAL__DE__USO.md-1d4ed8?style=for-the-badge)](MANUAL_DE_USO.md)
[![Despliegue en Dokploy](https://img.shields.io/badge/🚀_Guía_de_Despliegue-DOKPLOY__DEPLOY.md-0f766e?style=for-the-badge)](DOKPLOY_DEPLOY.md)

> [!TIP]
> **📘 Manual de Uso Completo ([MANUAL_DE_USO.md](MANUAL_DE_USO.md))**  
> Guía paso a paso con capturas de pantalla para cada módulo de `/panel` y `/administracion` (configuración inicial, fichas médicas, autorizaciones, actas, tesorería, ciclo de programa, blog educativo, bitácoras, progresión, especialidades, inventario y campamentos).

> [!NOTE]
> **🚀 Guía de Despliegue en Dokploy ([DOKPLOY_DEPLOY.md](DOKPLOY_DEPLOY.md))**  
> Documentación técnica de infraestructura: configuración de Traefik, certificados SSL Wildcard Let's Encrypt con desafío DNS-01 en Cloudflare y variables de entorno.

---

## 🗺️ Índice General

1. [🏛️ Arquitectura del Sistema: ¿Cómo funciona?](#️-arquitectura-del-sistema)
2. [🧭 PARTE I: Guía Paso a Paso para el Encargado del Distrito](#-parte-i-guía-para-el-encargado-del-distrito)
   - [Paso 1: Contratar VPS y Dominio Distrital](#paso-1-contratar-vps-y-dominio-distrital)
   - [Paso 2: Configurar Cloudflare con Wildcard (1 sola vez)](#paso-2-configurar-cloudflare-con-wildcard)
   - [Paso 3: Configurar Resend para todo el Distrito](#paso-3-configurar-resend-para-todo-el-distrito)
   - [Paso 4: Desplegar en Dokploy (1 solo comando)](#paso-4-desplegar-en-dokploy)
   - [Paso 5: Completar el Asistente Distrital (`/setup`)](#paso-5-completar-el-asistente-distrital-setup)
   - [Paso 6: Crear un Grupo y Entregarle su Código de Activación](#paso-6-crear-un-grupo-y-entregarle-su-código-de-activación)
3. [🏕️ PARTE II: Guía Paso a Paso para el Encargado de Cada Grupo](#-parte-ii-guía-para-el-encargado-de-cada-grupo)
   - [Paso 1: Recibir el Enlace y Código de Activación](#paso-1-recibir-el-enlace-y-código-de-activación)
   - [Paso 2: Completar el Asistente de Grupo (`/setup-grupo`)](#paso-2-completar-el-asistente-de-grupo-setup-grupo)
   - [Paso 3: Gestionar el Grupo en el `/panel`](#paso-3-gestionar-el-grupo-en-el-panel)
   - [Paso 4: Personalizar la Página Web en `/administracion`](#paso-4-personalizar-la-página-web-en-administracion)
4. [🔒 PARTE III: Preguntas Frecuentes y Gobernanza](#-parte-iii-preguntas-frecuentes-y-gobernanza)
5. [⚜️ Consejos para los Responsables](#-consejos-para-los-responsables)

---

## 🧭 ¿Qué incluye la plataforma para tu Distrito y tus Grupos?

- 📋 **Fichas Personales y Médicas en el Bolsillo:** Datos clínicos, alergias, previsión y contactos de emergencia disponibles incluso sin conexión a internet en salidas y campamentos.
- ✍️ **Autorizaciones Oficiales y Seguro Scout (AGSCh / MAPFRE):** Firma digital en pantalla, aviso al distrito/Carabineros y generación de formularios MAPFRE y constancias AGSCh en PDF.
- 📖 **Sistema de Actas y Gobernanza:** Actas distritales, de consejo de grupo, equipo y unidad con 4 niveles de confidencialidad, seguimiento de acuerdos y firmas digitales.
- 💰 **Tesorería Autónoma (Estándar AGSCh):** Libro de control financiero, vales por, rendiciones y recaudaciones con aislamiento total por grupo (RLS).
- ⚜️ **Ciclo de Programa, Progresión y Especialidades:** Planificación en 5 fases, evaluación triangular (1 a 8) con gráfico de radar, especialidades en 4 fases y bitácoras juveniles.
- 🏕️ **Inventario y Campamentos:** Control de materiales, planificación de menús (recetas atómicas y plantillas), lista de compras, cotizaciones de buses/lugares y cronogramas.

---

## 🏛️ Arquitectura del Sistema

```mermaid
flowchart TD
    DNS["Cloudflare DNS (*.distrito.cl)"] --> Traefik["Traefik Proxy (Dokploy VPS)"]
    Traefik -->|distrito.cl| Apex["Portal Distrital (Directorio, Comisiones, Actas Distritales)"]
    Traefik -->|sugrupo.distrito.cl| GroupSG["Su Grupo (Azul/Amarillo)"]
    Traefik -->|nuamana.distrito.cl| GroupNM["Grupo Nua Mana (Rojo/Amarillo)"]
    Apex --> SingleDB[("PostgreSQL Único con RLS + grupo_id")]
    GroupSG --> SingleDB
    GroupNM --> SingleDB
```

- **Consumo Mínimo de Recursos:** Un solo contenedor Next.js (~150MB RAM) y una sola base de datos (~350MB RAM) operan todo el distrito y sus 20 o más grupos.
- **Cero Trabajo Repetitivo de DNS:** Gracias al Wildcard `*`, los nuevos grupos funcionan inmediatamente sin tocar Cloudflare ni Traefik.
- **Sindicación Automática de Artículos:** Los comunicados oficiales del distrito se reflejan automáticamente en los blogs de todos los grupos con la insignia `⚜️ Comunicado Distrital`.
- **Cuenta Única:** Mismo RUT para el grupo y el distrito.

---

## 🧭 PARTE I: Guía para el Encargado del Distrito

### Paso 1: Contratar VPS y Dominio Distrital
1. **Dominio:** Registra el dominio oficial de tu distrito (ej: `distrito.cl` en NIC Chile).
2. **Servidor VPS:** Contrata un servidor con Ubuntu 22.04 / 24.04 (mínimo 2 vCPU, 4 GB RAM) en Hetzner (CPX11 o CPX21), Contabo o DigitalOcean (~$4 a $7 USD/mes).

### Paso 2: Configurar Cloudflare con Wildcard
1. Agrega tu dominio en [Cloudflare](https://dash.cloudflare.com) y apunta los nameservers de tu registrador a Cloudflare.
2. En Cloudflare -> **DNS** -> **Records**, agrega dos registros:
   - **Registro A:** Nombre `@`, Contenido `IP_DE_TU_VPS`, Proxy: **DNS Only (gris)**.
   - **Registro A:** Nombre `*` (Wildcard), Contenido `IP_DE_TU_VPS`, Proxy: **DNS Only (gris)**.
   > [!IMPORTANT]
   > Al poner `*`, ¡nunca más tendrás que entrar a Cloudflare a crear registros para grupos nuevos! Todos los subdominios presentes y futuros ya apuntan a tu VPS.
3. En Cloudflare -> **Mi Perfil** -> **API Tokens** -> **Create Token** -> Plantilla **Edit zone DNS** para tu dominio distrital. Guarda este token secreto (lo necesitará Traefik para el SSL automático).
4. *(Opcional — Correos Entrantes Gratis)* En Cloudflare -> **Email Routing** -> **Get Started**, puedes crear casillas institucionales gratuitas (ej: `contacto@distrito.cl`, `tesoreria@distrito.cl`) redirigidas al correo personal de cada responsable.

### Paso 3: Configurar Resend para todo el Distrito
1. Crea una cuenta gratuita en [Resend](https://resend.com) (3.000 correos/mes gratis).
2. Agrega tu dominio `distrito.cl`, copia los 3 registros DNS que te indica y agrégalos en Cloudflare.
3. Genera una API Key (`re_...`). **Todos los grupos del distrito usarán esta misma cuenta**, enviando correos de bienvenida, alertas de salida y recuperaciones de contraseña desde `notificaciones@distrito.cl` sin costo para los grupos.

### Paso 4: Desplegar en Dokploy
1. Conéctate a tu VPS por SSH: `ssh root@IP_DE_TU_VPS`.
2. Instala Dokploy con 1 comando:
   ```bash
   curl -sSL https://dokploy.com/install.sh | sh
   ```
3. Entra a `http://IP_DE_TU_VPS:3000` y crea tu cuenta de administrador de Dokploy.
4. En **Settings** -> **Traefik**, agrega `CF_DNS_API_TOKEN=tu_token_de_cloudflare` y activa el desafío DNS Let's Encrypt (ver detalle en [`DOKPLOY_DEPLOY.md`](DOKPLOY_DEPLOY.md)).
5. Despliega **Supabase** en Dokploy y carga el archivo consolidado [`supabase/schema.sql`](supabase/schema.sql).
6. Despliega la aplicación **Next.js PWA**:
   - En Dokploy -> **Application** -> **Source**: Conecta directamente la URL del repositorio oficial (`https://github.com/nuamana/distritos-guias-scouts`) apuntando a la rama `main` (así recibirás actualizaciones con un clic).
   - **Build Type:** `Dockerfile` con ruta `frontend/Dockerfile`.
   - **Domains:** `distrito.cl, *.distrito.cl` con SSL Let's Encrypt.

### Paso 5: Completar el Asistente Distrital (`/setup`)
1. Abre en tu navegador `https://distrito.cl/setup`.
2. Completa los 3 pasos:
   - *Paso 1:* Nombre oficial del Distrito, Zona Scout y Lema.
   - *Paso 2:* Dominio distrital (`distrito.cl`) y correo de contacto.
   - *Paso 3:* Cuenta del Responsable / Administrador Distrital (RUT, Nombres, Email, Contraseña).
3. Haz clic en **Finalizar y Crear Distrito**. El asistente quedará bloqueado permanentemente por seguridad.

### Paso 6: Crear un Grupo y Entregarle su Código de Activación
1. Inicia sesión en `https://distrito.cl/login` con el RUT y contraseña del administrador distrital.
2. Ve a la pestaña **Grupos** (`/panel/grupos`).
3. Haz clic en **"➕ Nuevo Grupo Scout"**:
   - Nombre: *Su Grupo Guía y Scout*
   - Subdominio: *sugrupo*
4. El sistema creará el grupo en estado pendiente y generará un **Código de Activación Único** (ej: `DIST-SG-82A1`).
5. Copia la plantilla de mensaje con un solo clic y envíasela por WhatsApp o correo al Responsable del Grupo:
   > *"Hola Responsable de Su Grupo, ya está creada la plataforma de tu grupo en nuestro distrito. Entra a este enlace con el código DIST-SG-82A1 para configurar los colores, unidades y la cuenta de administrador de tu grupo: https://sugrupo.distrito.cl/setup-grupo?codigo=DIST-SG-82A1"*

---

## 🏕️ PARTE II: Guía para el Encargado de Cada Grupo

### Paso 1: Recibir el Enlace y Código de Activación
- Como Responsable de Grupo, recibirás de tu distrito un enlace similar a:
  `https://sugrupo.distrito.cl/setup-grupo?codigo=DIST-SG-82A1`

### Paso 2: Completar el Asistente de Grupo (`/setup-grupo`)
Abre el enlace en tu navegador. El asistente te guiará en 4 pasos visuales:
1. **Identidad y Colores:** Confirma el nombre de tu grupo, slogan y selecciona los dos colores oficiales de tu pañolín (ej: azul y amarillo).
2. **Local y Horarios:** Dirección donde se reúnen (ej: parroquia, colegio o parque) y horarios de funcionamiento (ej: sábados 15:30 a 18:30 hrs).
3. **Unidades Activas:** Marca cuáles de las 6 ramas funcionan en tu grupo (Bandada, Manada, Compañía, Tropa, Avanzada, Clan) y personaliza el nombre de cada una.
4. **Cuenta de Responsable y Clave de Registro:** Ingresa tu RUT, correo real, contraseña maestra y define la clave secreta con la que tus apoderados y miembros podrán registrarse.
5. Haz clic en **Finalizar y Entrar al Grupo**. Tu sitio y panel quedan activos al instante.

### Paso 3: Gestionar el Grupo en el `/panel`
Accede a `https://sugrupo.distrito.cl/login` con tu RUT:
- 📋 **Fichas y Seguros:** Revisa los datos médicos, contactos de emergencia y emite autorizaciones de salida en PDF timbradas.
- 📖 **Actas de Grupo:** Redacta y haz firmar digitalmente las actas de tu Consejo de Grupo y asambleas locales.
- 💰 **Tesorería Local:** Lleva el libro de caja de tu grupo, cuotas y pagos de campamentos de forma autónoma.
- ⚜️ **Progresión y Bitácora:** Supervisa las especialidades, etapas de progresión y libros de rama de tus jóvenes.

### Paso 4: Personalizar la Página Web en `/administracion`
Desde el panel, entra a `/administracion` para personalizar a tu gusto el sitio público de tu grupo:
- Sube fotos de tus campamentos y cambia los textos de bienvenida.
- Configura las redes sociales de tu grupo (Instagram, Facebook, etc.).
- Las modificaciones que hagas solo afectan a tu subdominio y nunca a los demás grupos.

---

## 🔒 PARTE III: Preguntas Frecuentes y Gobernanza

### ¿Puede el equipo de distrito ver o modificar la tesorería de mi grupo?
**NO.** Cada grupo scout tiene autonomía financiera y de gobierno local. Las políticas de seguridad en la base de datos (Row Level Security) bloquean estrictamente las consultas cruzadas: el equipo distrital solo puede ver la tesorería distrital, y cada grupo solo su propia tesorería.

### ¿Cómo funcionan las firmas en las Actas Distritales?
Cuando el Director de Distrito redacta un acta en `distrito.cl/panel/actas` (Consejo de Distrito o Asamblea), el sistema le permite convocar automáticamente a los **Responsables de Grupo** y **Asistentes de Grupo** de todos los grupos registrados. Cada uno entra con su RUT a `distrito.cl/panel/actas` y firma digitalmente.

### ¿Cómo llegan los artículos del distrito a los grupos?
Cualquier artículo o comunicado que el equipo distrital publique desde el portal distrital aparece automáticamente en el blog de todos los grupos federados con la insignia oficial `⚜️ Comunicado Distrital`, manteniendo a toda la comunidad informada sin trabajo manual de copia.

### 🔄 ¿Cómo se actualiza la plataforma cuando hay mejoras o nuevas versiones?
- **Actualización con 1 Clic en Dokploy:** Como conectaste el servicio a la rama `main` del repositorio oficial, cuando publiquemos una mejora o actualización de seguridad, solo debes entrar a Dokploy y presionar **"Deploy"** (o activar el webhook de auto-deploy). Dokploy compilará la nueva versión y reemplazará el contenedor sin pérdida de datos.
- **¿Por qué NO descargar un ZIP ni usar un Fork para producción?**
  - **No usar ZIP:** Queda desvinculado del control de versiones y tendrías que reconfigurar todo el servidor a mano.
  - **No usar Fork para producción:** Un fork en GitHub **NO** se actualiza automáticamente. Queda congelado en el tiempo hasta que hagas "Sync fork" manualmente, y si modificaste algún archivo te arriesgas a sufrir conflictos de código (`merge conflicts`).
  - **¿Cuándo usar un Fork?** Únicamente si eres desarrollador y deseas programar nuevas funciones para enviar Pull Requests al proyecto.
- **Migraciones de Base de Datos:** Si una actualización incluye cambios en la base de datos (nuevas tablas o columnas), se detallará en las notas de la versión. Solo deberás copiar el archivo de la migración correspondiente desde `supabase/migrations/` y ejecutarlo en el SQL Editor de Supabase en Dokploy.

---

## ⚜️ Consejos para los Responsables

1. **Comparte la Clave de Registro con prudencia:** Entrega la clave secreta de cada grupo solo en reuniones de apoderados o canales oficiales (si se filtra, puede cambiarse en cualquier momento desde `/administracion` → **Global**).
2. **Validación de Dirigentes y Guiadoras:** Toda cuenta nueva de dirigente o guiadora inicia en estado *"Pendiente"* hasta que otro dirigente o responsable la pase a *"Activo"* en `/panel` (pestaña **UNIDAD** o **GRUPO**).
3. **Fichas Médicas Vigentes:** Pide a los apoderados revisar y actualizar su ficha médica al inicio de cada ronda anual o antes de los campamentos.

---

## 📄 Licencia

Este proyecto es software libre bajo la licencia **MIT**. Puedes usarlo, compartirlo, adaptarlo y mejorarlo con total libertad para el beneficio de tu Distrito, tus Grupos Guías y Scouts y el Escultismo en general.

*¡Buena Caza y Siempre Listos para Servir!* ⚜️
