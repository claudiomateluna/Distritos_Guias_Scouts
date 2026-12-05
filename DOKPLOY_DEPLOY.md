# Guía Definitiva de Despliegue Multi-Tenant en Dokploy (VPS) ⚜️

[![Volver al README](https://img.shields.io/badge/🏠_Volver_al_README-README.md-334155?style=for-the-badge)](README.md)
[![Manual de Uso](https://img.shields.io/badge/📘_Manual_de_Uso-MANUAL__DE__USO.md-1d4ed8?style=for-the-badge)](MANUAL_DE_USO.md)

Esta guía detalla paso a paso cómo desplegar la plataforma **`Distritos_Guias_Scouts`** en un servidor VPS económico ($4 a $7 USD/mes) utilizando **Dokploy**, con soporte para **subdominios dinámicos ilimitados** (`grupo1.distrito.cl`, `grupo2.distrito.cl`, etc.) y certificados SSL automáticos Wildcard de Let's Encrypt.

---

## 🏛️ 1. Arquitectura Multi-Tenant

A diferencia de levantar un contenedor y una base de datos por cada grupo (lo cual saturaría la memoria RAM de cualquier VPS en pocos grupos), **`Distritos_Guias_Scouts`** utiliza una arquitectura de **Tenant Discriminator (Inquilino Único Compartido)**:

```mermaid
graph TD
    Client[Navegador / PWA] --> Traefik[Traefik Proxy Dokploy]
    Traefik -->|distrito.cl| Apex[Portal de Distrito Next.js]
    Traefik -->|*.distrito.cl| Group[Portal de Grupo Next.js]
    Apex --> NextApp[Contenedor Next.js 16 App Router]
    Group --> NextApp
    NextApp -->|RLS + grupo_id| SupaDB[(PostgreSQL / Supabase)]
```

### Ventajas Técnicas:
1. **Consumo mínimo de recursos:** Un solo contenedor Next.js (~150 MB RAM) y una sola instancia PostgreSQL (~350 MB RAM) pueden albergar 20, 50 o más grupos scouts del distrito sin costo adicional.
2. **Cero reconfiguración por cada grupo nuevo:** Al añadir un nuevo grupo a la tabla `public.grupos` en la base de datos, el subdominio funciona **al instante** sin tener que reiniciar servidores, modificar Traefik ni re-desplegar la aplicación.
3. **Aislamiento de seguridad total:** Las políticas de Row Level Security (RLS) en PostgreSQL garantizan que los dirigentes, guiadoras y miembros de un grupo solo tengan acceso a los datos de su propio `grupo_id`.

---

## 📋 2. Requisitos Previos

1. **Dominio Propio del Distrito:** Un dominio registrado (ej. `distrito.cl` en NIC Chile o cualquier registrador).
2. **Cuenta Gratuita en Cloudflare:** Usaremos Cloudflare como DNS para emitir el certificado Wildcard SSL (`*.distrito.cl`) mediante el desafío DNS-01 de Let's Encrypt.
3. **Servidor VPS:**
   - **Recomendados:** Hetzner Cloud (CPX11 o CPX21), Contabo, DigitalOcean o Linode.
   - **Especificaciones mínimas:** 2 vCPU, 4 GB de RAM, 40 GB de disco SSD/NVMe, Ubuntu 22.04 / 24.04 LTS.

---

## ☁️ 3. Configuración de DNS en Cloudflare

1. Agrega tu dominio a Cloudflare y cambia los nameservers en tu proveedor de dominio (ej. en NIC Chile pon los 2 nameservers que te dé Cloudflare).
2. En el panel de Cloudflare, ve a **DNS** -> **Records** y crea los siguientes registros:

| Tipo | Nombre | Contenido / Destino | Proxy Status | Propósito |
| :--- | :--- | :--- | :--- | :--- |
| **A** | `@` | `IP_DE_TU_VPS` | **DNS only (Gris)** | Dominio principal de distrito (`distrito.cl`) |
| **A** | `*` | `IP_DE_TU_VPS` | **DNS only (Gris)** | Wildcard para todos los subdominios de grupo |

> [!IMPORTANT]
> Deja el estado en **DNS Only (nube gris)** para que Traefik pueda validar el desafío de certificados SSL directamente con Let's Encrypt sin interferencia de proxies intermediarios.

3. **Crear Token de API en Cloudflare para Let's Encrypt:**
   - En Cloudflare, ve a tu Perfil -> **API Tokens** -> **Create Token**.
   - Usa la plantilla **Edit zone DNS**.
   - En **Zone Resources**, selecciona `Include` -> `Specific zone` -> Tu dominio (`distrito.cl`).
   - Genera el token y copia el secreto (ej: `AbC123...`).
4. **Configurar Resend (Correos Salientes) y Email Routing (Entrantes, opcional):**
   - **Salientes ([Resend](https://resend.com), 3.000 correos/mes gratis):** Agrega tu dominio `distrito.cl`, añade en Cloudflare los 3 registros DNS que indica (MX, SPF y DKIM) hasta verlo como *Verified*, y genera una API Key (`re_...`) para la variable `RESEND_API_KEY`.
   - **Entrantes (Cloudflare Email Routing, gratis):** En **Email Routing** -> **Get Started** puedes redirigir casillas como `contacto@distrito.cl` hacia el correo personal de los responsables.

---

## 🚀 4. Instalación de Dokploy en el Servidor VPS

Conéctate a tu VPS mediante SSH:

```bash
ssh root@IP_DE_TU_VPS
```

Ejecuta el script oficial de instalación de Dokploy en un solo comando:

```bash
curl -sSL https://dokploy.com/install.sh | sh
```

Al terminar, accede a `http://IP_DE_TU_VPS:3000` en tu navegador y crea la cuenta de superadministrador de Dokploy.

---

## 🔒 5. Configurar Certificado SSL Wildcard en Dokploy (Traefik)

Para que todos los subdominios presentes y futuros (`*.distrito.cl`) tengan HTTPS automático con candado verde:

1. En el panel lateral de Dokploy, entra en **Settings** -> **Traefik**.
2. En la sección de variables de entorno de Traefik, agrega el token de Cloudflare:
   ```env
   CF_DNS_API_TOKEN=TU_TOKEN_DE_CLOUDFLARE_AQUI
   ```
3. En la sección de **Certificates Resolvers** de Traefik, configura el desafío DNS:
   ```yaml
   certificatesResolvers:
     letsencrypt:
       acme:
         email: tu-email@distrito.cl
         storage: /etc/dokploy/traefik/acme.json
         dnsChallenge:
           provider: cloudflare
           resolvers:
             - "1.1.1.1:53"
             - "8.8.8.8:53"
   ```
4. Guarda y reinicia Traefik desde el botón de Dokploy.

---

## 🗄️ 6. Desplegar Supabase en Dokploy

1. En Dokploy, haz clic en **Create Project** (ej: `Mi Distrito`).
2. En **Services**, haz clic en **Compose** o **Templates** y selecciona **Supabase**.
3. En la pestaña **Environment**:
   - Define contraseñas seguras para `POSTGRES_PASSWORD` y `JWT_SECRET` (32+ caracteres) y anota tu `ANON_KEY` y `SERVICE_ROLE_KEY`.
   - Configura `API_EXTERNAL_URL=https://supabase.distrito.cl`.
4. En la pestaña **Domains**:
   - Agrega el dominio `supabase.distrito.cl` apuntando al contenedor de API Gateway (`kong`) en el puerto `8000` con **Let's Encrypt** (al tener el Wildcard `*` en Cloudflare no necesitas crear un registro DNS adicional).
5. Presiona **Deploy**.
6. Una vez desplegado, abre Supabase Studio -> **SQL Editor** e importa el archivo consolidado:
   - Archivo: [`supabase/schema.sql`](supabase/schema.sql) (o `supabase/migrations/00000000000000_initial_schema.sql`).
   - Opcional: ejecuta `supabase/seed.sql` para cargar datos iniciales de prueba.

---

## 🌐 7. Desplegar la Aplicación Next.js PWA en Dokploy

1. En tu proyecto de Dokploy, haz clic en **Create Service** -> **Application**.
2. **Origen del Código:** 
   - Selecciona **Git** o **GitHub** y conecta directamente la URL del repositorio público oficial (`https://github.com/nuamana/distritos-guias-scouts`) en la rama `main`.
   - *Nota de Arquitectura:* Conectar directamente al repositorio oficial (en lugar de forkiar o descargar un ZIP) permite recibir actualizaciones, mejoras y parches de seguridad con 1 solo clic en Dokploy. (Ver sección 10).
3. **Build Settings:**
   - **Build Type:** `Dockerfile`
   - **Dockerfile Path:** `frontend/Dockerfile`
   - **Context Path:** `frontend`
4. **Dominios y Enrutamiento (Traefik):**
   - Agrega tu dominio apex y el wildcard:
     - `distrito.cl`
     - `*.distrito.cl`
   - **Certificate Resolver:** Selecciona `letsencrypt`.
   - **Port:** `3000`.
5. **Variables de Entorno (Environment Variables):**
   Configura las siguientes variables en Dokploy:
   ```env
   NODE_ENV=production
   NEXT_PUBLIC_ROOT_DOMAIN=distrito.cl
   NEXT_PUBLIC_SITE_URL=https://distrito.cl
   NEXT_PUBLIC_SUPABASE_URL=https://supabase.distrito.cl
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
   SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
   NEXT_PUBLIC_AUTH_DOMAIN=distrito.cl
   RESEND_API_KEY=re_tu_api_key_de_resend
   RESEND_FROM_EMAIL=notificaciones@distrito.cl
   ```
6. Haz clic en **Deploy**. Dokploy compilará el Dockerfile multi-etapa optimizado (`standalone`) y levantará el contenedor en menos de 3 minutos.

---

## 🧪 8. Pruebas Locales en tu Computadora (Desarrollo)

Para probar los subdominios en tu máquina local sin necesidad de comprar dominios ni VPS:

1. Abre el bloc de notas como Administrador y edita el archivo:
   `C:\Windows\System32\drivers\etc\hosts`
2. Añade las siguientes líneas al final:
   ```text
   127.0.0.1 localhost
   127.0.0.1 sugrupo.localhost
   127.0.0.1 nuamana.localhost
   ```
3. Guarda el archivo.
4. En el frontend de `Distritos_Guias_Scouts`:
   ```bash
   cd frontend
   npm run dev
   ```
5. Abre en tu navegador:
   - `http://localhost:3000` -> Verás el **Portal de Distrito** (Directorio de grupos, comisiones de rama, actividades distritales).
   - `http://sugrupo.localhost:3000` -> Verás el **Sitio Oficial de Su Grupo** con su propia identidad, colores, blog e inicio de sesión.
   - `http://nuamana.localhost:3000` -> Verás el **Sitio Oficial del Grupo Nua Mana**.

---

## ➕ 9. ¿Cómo agregar un nuevo Grupo Scout al Distrito?

¡No necesitas tocar Dokploy ni re-compilar la aplicación!

1. **Vía Panel Web (Recomendado):** Ingresa a `https://distrito.cl/panel` -> pestaña **GRUPOS** -> **+ Nuevo Grupo Guías y Scouts**, define el nombre y subdominio, y entrega el código de activación al Responsable del Grupo para que complete `/setup-grupo` (ver detalle en [MANUAL_DE_USO.md](MANUAL_DE_USO.md#14-administración-de-los-grupos)).
2. **Vía SQL (Avanzado):** También puedes insertar una fila directamente en `public.grupos` en Supabase:

```sql
INSERT INTO public.grupos (distrito_id, nombre, slug, subdominio, activo, configuracion)
VALUES (
    'd1000000-0000-0000-0000-000000000001',
    'Su Grupo Guía y Scout',
    'su-grupo',
    'sugrupo',
    true,
    '{"nombre_corto": "Su Grupo", "slogan": "Siempre Adelante", "colores": {"primario": "#1d4ed8", "secundario": "#f59e0b"}}'::jsonb
);
```

En ese mismo instante, `https://sugrupo.distrito.cl` estará disponible con su propia plataforma activa.

---

## 🔄 10. Actualizaciones y Mantenimiento Continuo

### ¿Cómo actualizar la aplicación cuando haya mejoras oficiales?
1. **Actualización de la Aplicación en Dokploy:**
   - Entra a Dokploy -> Selecciona tu aplicación `Distritos_Guias_Scouts`.
   - Haz clic en **Deploy**.
   - Dokploy bajará los últimos cambios de la rama `main` oficial, compilará el Dockerfile y reiniciará el contenedor sin tocar tu base de datos ni los datos de los grupos.
   - *Tip:* Puedes activar el **Webhook de Auto-Deploy** en Dokploy para que tu servidor se actualice automáticamente cada vez que se publique un release oficial.
2. **¿Por qué NO recomendamos usar Fork ni descargar ZIP en producción?**
   - **Descargar ZIP:** Rompe el enlace con Git; tendrías que volver a configurar el VPS manualmente.
   - **Fork de GitHub:** Un fork **NO** se actualiza automáticamente. Queda congelado en el tiempo hasta que sincronices manualmente con *"Sync fork"*, y si realizaste ajustes locales te arriesgas a sufrir conflictos de código (`merge conflicts`).
   - Usa un **Fork** únicamente si eres programador y quieres contribuir con código nuevo mediante Pull Requests.
3. **Migraciones de Base de Datos:**
   - Cuando una nueva versión introduzca nuevas tablas o campos, revisa la carpeta `supabase/migrations/`.
   - Copia el archivo SQL de la migración y ejecútalo en Supabase Studio -> **SQL Editor**.
