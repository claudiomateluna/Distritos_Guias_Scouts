# Manual de Uso Oficial de la Plataforma Web ⚜️
### Sistema de Gestión Integral y Pedagógica para Grupos y Distritos de Guías y Scouts

Este manual detalla paso a paso el funcionamiento técnico y pedagógico de la plataforma, integrando todas las directrices, metodologías y recomendaciones explicadas en la capacitación oficial de la jefatura.

---

## 🧭 Tabla de Contenidos

0. [Configuración Inicial](#0-configuración-inicial)
   - [0.1. Configurar el Distrito](#01-configurar-el-distrito)
   - [0.2. Primer Ingreso en la aplicación](#02-primer-ingreso-en-la-aplicación)
   - [0.3. Visión General y Funciones del Distrito](#03-visión-general-y-funciones-del-distrito)
1. [Arquitectura General y Acceso a la Plataforma](#1-arquitectura-general-y-acceso-a-la-plataforma)
   - [1.1. Instalación PWA (iOS y Android)](#11-instalación-pwa-ios-y-android)
   - [1.2. Notificaciones Push](#12-notificaciones-push)
   - [1.3. Modelo de Seguridad y Credenciales](#13-modelo-de-seguridad-y-credenciales)
   - [1.4. Administración de los Grupos](#14-administración-de-los-grupos)
   - [1.5. Registro de Usuarios Nuevos](#15-registro-de-usuarios-nuevos)
      - [1.5.1. Clave para el Registro](#151-clave-de-registro)
      - [1.5.2. Tipos de Usuarios, Nombre y R.U.T.](#152-tipo-de-usuario-nombre-y-rut)
2. [Gestión de Miembros, Fichas Médicas y Autorizaciones](#2-gestión-de-miembros-fichas-médicas-y-autorizaciones)
   - [2.1. El Asistente de Registro y Ficha Familiar (18 Pasos)](#21-el-asistente-de-registro-y-ficha-familiar-18-pasos)
   - [2.2. Importancia de la Información Médica y Alertas Visuales](#22-importancia-de-la-información-médica-y-alertas-visuales)
   - [2.3. Autorizaciones Legales y Firma Digital en Pantalla](#23-autorizaciones-legales-y-firma-digital-en-pantalla)
   - [2.4. Modo Offline: Herramienta "Preparar Campamento"](#24-modo-offline-herramienta-preparar-campamento)
3. [Nómina de Unidad y Contacto en Terreno](#3-nómina-de-unidad-y-contacto-en-terreno)
   - [3.1. Nómina Activa vs. Miembros Inactivos](#31-nómina-activa-vs-miembros-inactivos)
   - [3.2. Asignación Multi-Unidad para Dirigentes](#32-asignación-multi-unidad-para-dirigentes)
   - [3.3. Botón de Llamada Rápida de Emergencia](#33-botón-de-llamada-rápida-de-emergencia)
4. [Sistema de Actas y Gobernanza](#4-sistema-de-actas-y-gobernanza)
   - [4.1. Tipos de Actas y Roles de Reunión](#41-tipos-de-actas-y-roles-de-reunión)
   - [4.2. Los 4 Niveles de Confidencialidad](#42-los-4-niveles-de-confidencialidad)
   - [4.3. Estructura de Temas, Acuerdos y Firmas Electrónicas](#43-estructura-de-temas-acuerdos-y-firmas-electrónicas)
5. [Tesorería y Libro Financiero Digital](#5-tesorería-y-libro-financiero-digital)
   - [5.1. Libro de Caja y los 6 Ítems Presupuestarios Oficiales](#51-libro-de-caja-y-los-6-ítems-presupuestarios-oficiales)
   - [5.2. Gestión de Recaudaciones (Cuotas, Rifas y Campamentos)](#52-gestión-de-recaudaciones-cuotas-rifas-y-campamentos)
   - [5.3. Rendiciones de Gastos, Captura de Boletas y "Vales Por"](#53-rendiciones-de-gastos-captura-de-boletas-y-vales-por)
   - [5.4. Fondos Específicos de Unidad y Coherencia Grupal](#54-fondos-específicos-de-unidad-y-coherencia-grupal)
6. [Inventario y Custodia de Materiales](#6-inventario-y-custodia-de-materiales)
7. [Libro de Mowha / Tally y Bitácoras Juveniles](#7-libro-de-mowha--tally-y-bitácoras-juveniles)
8. [Banco de Actividades, Técnicas y Recursos (Blog Educativo)](#8-banco-de-actividades-técnicas-y-recursos-blog-educativo)
   - [8.1. Creación de Contenidos y Taxonomías](#81-creación-de-contenidos-y-taxonomías)
   - [8.2. Metadatos Educativos y Fichas en PDF](#82-metadatos-educativos-y-fichas-en-pdf)
   - [8.3. Interoperabilidad (Compartir entre Grupos y Distritos)](#83-interoperabilidad-compartir-entre-grupos-y-distritos)
9. [Ciclo de Programa de Unidad (El Núcleo Pedagógico)](#9-ciclo-de-programa-de-unidad-el-núcleo-pedagógico)
   - [9.1. Fase 1: Diagnóstico y Énfasis](#91-fase-1-diagnóstico-y-énfasis)
   - [9.2. Fase 2: Lluvia de Ideas y Propuestas Juveniles](#92-fase-2-lluvia-de-ideas-y-propuestas-juveniles)
   - [9.3. Fase 3: Juego Democrático y Votación](#93-fase-3-juego-democrático-y-votación)
   - [9.4. Fase 4: Calendarización, Vinculación y Flexibilidad](#94-fase-4-calendarización-vinculación-y-flexibilidad)
10. [Evaluación, Progresión Personal y Especialidades](#10-evaluación-progresión-personal-y-especialidades)
    - [10.1. Evaluación Cualitativa Juvenil de Actividades](#101-evaluación-cualitativa-juvenil-de-actividades)
    - [10.2. Autoevaluación de Objetivos Educativos (Escala 1 al 8)](#102-autoevaluación-de-objetivos-educativos-escala-1-al-8)
    - [10.3. Cierre de Ciclo y Radar Comparativo (Joven, Dirigente, Apoderado)](#103-cierre-de-ciclo-y-radar-comparativo-joven-dirigente-apoderado)
    - [10.4. Ceremonias e Hitos de Progresión](#104-ceremonias-e-hitos-de-progresión)
    - [10.5. Módulo de Especialidades en 4 Fases Metodológicas](#105-módulo-de-especialidades-en-4-fases-metodológicas)
11. [Seguro Scout de Accidentes (AGSCh / MAPFRE)](#11-seguro-scout-de-accidentes-agsch--mapfre)
12. [Panel de Administración del Sitio (`/administracion`)](#12-panel-de-administración-del-sitio-administracion)

---

## 0. Configuración Inicial

Una vez completada la instalación del servidor debemos hacer la configuración inicial de la aplicación, para ello colocaremos en la url despúes del dominio del distrito la extensión (`/setup`) y presionamos enter para ingresar.

### 0.1. Configurar el Distrito

El sitio del distrito es el que contendra los sitios de los grupos dentro del distrito, esto es netamente para reducir costos de la aplicación de su grupo y si bien el distrito les facilita el espacio, nada de lo que tiene su grupo puede ser revisado por el equipo distrital. Es importante también indicar que esta configuración debe ser realizada en cuanto este lista la instalación y por temas de seguridad **NO** puede esperar.

Una vez dentro de la extensión (`/setup`) veremos la pantalla de configuración y sólo debemos seguir los pasos del asistente de configuración.

<details>
<summary><strong>Ver más detalles</strong></summary>

![Configurar Distrito Paso 1](./docs/manual/screenshots/00_configurar_distrito.png)
*Figura 0.1.1: Pantalla de configuración del distrito.*

Aquí configuraremos los detalles iniciales del distrito dentro de un wizard que facilita la misma, en el primer paso indicaremos el *Nombre del Distrito*, que se explica sólo, pero se utilizara luego en la parte superior del encabezado de la pagina y será el nombre de la pagina y la aplicación, luego la *Zona*, que es la zona a la que pertenece ese distrito, y la *Región* que es la región dentro de Chile donde esta ubicado ese *Distrito*, además de eso colocaremos el *Lema* o la frase fuerza del *Distrito* que será lo que se muestra justo debajo del titulo en el encabezado de la página.

Completados los datos, presionamos el botón **SIGUIENTE**.

![Configurar Distrito Paso 2](./docs/manual/screenshots/00_configurar_distrito_2.png)
*Figura 0.1.2: Paso 2 de la configuración del distrito.*

En el paso 2, colocaremos la información técnica del distrito, como el *Dominio* y el *Correo* principal de contacto de la aplicación.

Completados los datos, presionamos el botón **SIGUIENTE**.

![Configurar Distrito Paso 3](./docs/manual/screenshots/00_configurar_distrito_3.png)
*Figura 0.1.3: Paso 3 de la configuración del distrito.*

En el paso 3, colocaremos la información del usuario administrador de la aplicación, el mismo con el que posteriormente ingresaremos a la aplicación para configurar colores, menu, dar acceso a los grupos, etc, por lo que es de vital importancia no perder la información que colocaremos aquí, el *R.U.T.* debe ser real ya que la aplicación valida que sea un R.U.T. o R.U.N. real.

Los campos en este paso se explican por si mismos, ahora ¿qué sucede cuando cambiar el director de distrito? simplemente se le asigna otro rol dentro de la aplicación para que no tenga más privilegios que la directora de distrito en funciones, por supuesto que la administración de la aplicación también puede llevarla otra persona del equipo que no sea el director o directora.

Para completar el wizard de configuración presionamos el botón **Finalizar y Crear Distrito ⚜️**

**Es de suma importancia** señalar que una vez completada la configuración no se puede volver a ingresar al wizard de configuración a menos que se desinstale toda la aplicación, comenzando desde Cero la instalación de la aplicación.

</details>

### 0.2. Primer Ingreso en la aplicación

Una vez completados los pasos de configuración de la aplicación ya podremos iniciar sesión ingresando en la URL con la extensión `/login` o directamente haciendo clic en el botón **`ACCEDER`**

![Iniciar Sesión por Primera Vez](./docs/manual/screenshots/00_login.png)
*Figura 0.2.1: Iniciar Sesión por Primera Vez.*

Ingresaremos con el **R.U.T.** y la **CONTRASEÑA** que configuramos en el *paso 3* de la configuración de la aplicación.

Luego hacemos clic en el botón **INGRESAR**.

### 0.3. Visión General y Funciones del Distrito

![Iniciar Sesión por Primera Vez](./docs/manual/screenshots/00_panel_inicial_distrito.png)
*Figura 0.3.1: Iniciar Sesión por Primera Vez.*

Acá tenemos la visión del panel, esta es la pantalla que se visualiza despues del login y en la parte superior podemos ver las funciones existentes para el Distrito, dentro de esas funciones estan la **[FICHA](#22-importancia-de-la-información-médica-y-alertas-visuales)**, que permite visualizar información médica y registrada en la pagina sobre el usuario, la veracidad de esta información es de exclusiva responsabilidad del mismo usuario y se puede actualizar presionando el botón **ACTUALIZAR DATOS**; los **[GRUPOS](#14-administración-de-los-grupos)** donde se pueden administrar los grupos asociados al distrito, en esta sección es donde crearemos la contraseña que le permitirá al responsable de grupo, o a quien el grupo decida, crear su propia aplicación para el grupo bajo el subdominio `nombre-del-grupo.eldistrito.cl` y donde podemos visualizar los grupo creados; las **[ACTAS](#4-sistema-de-actas-y-gobernanza)** donde se puede dejar registro de las distintas reuniones del Distrito, los acuerdos, los compromisos, y los responsables de cada acción que se acuerde, firmas de asistentes a través de la misma aplicación, entre otras cosas; la **[TESORERIA](#5-tesorería-y-libro-financiero-digital)**, donde podemos llevar los gastos del distrito, los ingresos, egresos, vales de compra, etc.; los **[ARTICULOS](#8-banco-de-actividades-técnicas-y-recursos-blog-educativo)**, que permitiran la acumulación de conocimientos y fichas de actividad para poder facilitar la acción de evaluación de la progresión de los NNJ, acá es importante señalar, si el articulo es publicado en la pagina del distrito inmediatamente se publica en las paginas de todos los grupos; Finalmente esta la pestaña de **[INVENTARIO](#6-inventario-y-custodia-de-materiales)** donde se puede mantener y gestionar todo el inventario del distrito, indicar ubicación de cada elemento, dar altas y bajas de inventario, etc.

### 0.4. Visión General y Funciones de los Grupos

Para los grupos existen muchas más funciones, a las anteriores se agregan la información de la **[UNIDAD](#3-nómina-de-unidad-y-contacto-en-terreno)** donde cada guiadora y dirigente puede ver las fichas de NNJ y adultos de su unidad y las autorizaciones firmadas para salidas y campamentos; la pestaña de **[GRUPO](#3-nómina-de-unidad-y-contacto-en-terreno)** donde tenemos todas las fichas de NNJ y adultos del grupo, incluidos los apoderados; el **[CICLO](#9-ciclo-de-programa-de-unidad-el-núcleo-pedagógico)** donde podremos llevar todo el ciclo de cada unidad propia del dirigente o guiadora, además de ver el proceso de ciclo de las demás unidades del grupo; la pestaña de **[LIBRO DE MOWHA / DIARIO DE VUELO / TALLY / BITACORA](#7-libro-de-mowha--tally-y-bitácoras-juveniles)** que permite a NNJ llevar un registro de sus diferentes aventuras dentro de la unidad, colocando fotografías y recuerdos para la memoria posterior, **[PROGRESIÓN](#10-evaluación-progresión-personal-y-especialidades)** que permitira hacer la evaluación de la progresión personal de NNJ facilitando el proceso que se sincroniza con el **[CICLO](#9-ciclo-de-programa-de-unidad-el-núcleo-pedagógico)** y la asistencia de NNJ a las actividades, permitiendo a las NNJ evaluar su avance con una escala clara de 1 a 8 al mismo tiempo que grafica el progreso mediante un diagrama de radar y facilita el seguimiento de especialidades, los avances y ceremonias con fotografías, entre otras funciones; finalmente para los grupos esta disponible la pestaña **[CAMPAMENTOS](#12-planificación-y-organización-de-campamentos)** que facilita la planificación de campamentos, con la organización de menus, cronogramas grupales y de unidad, presupuestos, cotizaciones, costos por persona, etc.

![Iniciar Sesión de Grupo por Primera Vez](./docs/manual/screenshots/00_panel_inicial_grupo.png)

---

## 1. Arquitectura General y Acceso a la Plataforma

La plataforma está desarrollada como una **PWA (Progressive Web Application)** desacoplada sobre Next.js y Supabase. Esto permite que funcione como una aplicación nativa en teléfonos móviles sin necesidad de descargas desde tiendas comerciales, optimizando el consumo de datos y habilitando trabajo sin conexión.

### 1.1. Instalación PWA (iOS y Android)

![Vista Móvil PWA](./docs/manual/screenshots/01_pwa_vista_movil.png)
*Figura 1.1: Interfaz adaptada para dispositivos móviles PWA sin barras de navegador.*

- **En Android (Chrome / Brave / Firefox)**:
  1. Abrir la URL del sitio en el navegador.
  2. Tocar el menú contextual del navegador (tres puntos verticales arriba a la derecha).
  3. Seleccionar **"Instalar aplicación"** o **"Agregar a la pantalla principal"**.
  4. La aplicación creará un ícono independiente en el menú de aplicaciones, abriéndose en pantalla completa sin barra de navegación del navegador.
- **En iOS (Safari)**:
  1. Abrir la URL en Safari (los navegadores de terceros en iOS no permiten instalar PWAs de forma nativa).
  2. Tocar el botón central de **"Compartir"** (cuadrado con flecha hacia arriba).
  3. Deslizar hacia abajo y pulsar **"Agregar a pantalla de inicio"**.
  4. Confirmar el nombre y presionar **"Agregar"**.

### 1.2. Notificaciones Push
- Para evitar spam invasivo al ingresar por primera vez, el sistema **no solicita permisos inmediatamente**.
- Cada usuario debe ir a su perfil dentro de la intranet (`/panel`) y pulsar el botón **"Activar Notificaciones"**.
- Las notificaciones alertan de forma instantánea sobre:
  - Nueva salida o campamento programado.
  - Firma de autorización requerida para un pupilo.
  - Comprobante de pago aprobado o rechazado por tesorería.
  - Asignación de acuerdos y compromisos en actas.

### 1.3. Modelo de Seguridad y Credenciales

![Acceso al Portal y Login](./docs/manual/screenshots/01_acceso_login.png)
*Figura 1.3: Acceso protegido al portal mediante R.U.N. y contraseña cifrada.*

- **Política de Recuperación**: Por estrictas normas de protección de datos de menores de edad, **no existe botón de reseteo automático anónimo**. 
- Si un apoderado o dirigente pierde su contraseña, debe solicitar el restablecimiento a la directiva o administrador del grupo, quien validará su identidad y emitirá un enlace temporal seguro desde `/panel/usuarios`.

### 1.4. Administración de los Grupos

Para la creación y administración de los grupos la gestión es sencilla, el encargado de la aplicación del distrito sólo debe crear al grupo dentro de la aplicación, para eso ira a la pestaña **GRUPOS** y hara clic en **+ Nuevo Grupo Guias y Scouts** a continuación se abrira una ventana para crear al grupo.

<details>
<summary><strong>Ver más detalles</strong></summary>

![Nuevo Grupo Guias y Scouts](./docs/manual/screenshots/14_nuevo_grupo.png)
*Figura 1.4.1: Creación de un nuevo grupo Guias y Scouts en el Distrito.*

Completa los datos que se solicitan, **Nombre del grupo** y **Subdominio** (!IMPORTANTE el subdominio no puede tener espacios y debe ir todo en minusculas) y presiona el botón **CREAR Y GENERAR CÓDIGO**

![Ventana Creación de Nuevo Grupo Guias y Scouts](./docs/manual/screenshots/14_modal_crear_grupo.png)
*Figura 1.4.2: Ventana de Creación de un nuevo grupo Guias y Scouts en el Distrito.*

Una vez creado envie el código al responsable del grupo y/o al encargado de la aplicación en el grupo para que pueda configurarlo.

![Código de Creación de Nuevo Grupo Guias y Scouts](./docs/manual/screenshots/14_codigo_grupo.png)
*Figura 1.4.2: Código de Creación de un nuevo grupo Guias y Scouts en el Distrito.*

</details>

#### 1.4.1 Creación del Nuevo Grupo dentro del Distrito

Para crear su grupo dentro de la página del distrito sólo debe ingresar en **`/setup-grupo`**, **ingresar el código** de grupo que le facilite el administrador de la aplicación del Distrito, presionar en el botón **VERIFICAR Y COMENZAR**, y seguir los pasos que le da el asistente de configuración completando la información solicitada.

![Asistente de Creación de Nuevo Grupo Guias y Scouts](./docs/manual/screenshots/141_setup_grupo.png)
*Figura 1.4.1.1: Asistente de Creación de un nuevo grupo Guias y Scouts en el Distrito.*

En sólo 4 sencillos pasos tendras la aplicación lista para ser utilizada por tu grupo.

#### 1.4.2. Pasos para Crear tu Grupo dentro del Distrito

Sigue los 4 pasos del asistente de creación de grupo, cada uno de los pasos se explica por si mismo pero si necesitas acá abajo dejamos más detalles

<details>
<summary><strong>Ver más detalles</strong></summary>

En el **paso 1** deberas indicar el **Nombre de Grupo**, el **Nombre Corto del Grupo**, el **Slogan o Lema del Grupo** y los **Colores Principales** del grupo, todos son elementos que diferenciaran a tu pagina de otras paginas de grupo, luego en la **[Administración](#13-panel-de-administración-del-sitio-administracion)** veremos cómo diferenciarlo aún más.

![Paso 1 del Asistente de Creación de Nuevo Grupo Guias y Scouts](./docs/manual/screenshots/142_paso_1_setup_grupo.png)
*Figura 1.4.2.1: Paso 1 del Asistente de Creación de un nuevo grupo Guias y Scouts en el Distrito.*

En el **paso 2** indica la **Dirección**, el **Horario de Funcionamiento del grupo**, y una **Breve Reseña Historica** del grupo, todos son elementos que se utilizaran luego en la aplicación de tu grupo y que se pueden editar posteriormente si lo necesitas dentro de la **[Administración](#13-panel-de-administración-del-sitio-administracion)**

![Paso 2 del Asistente de Creación de Nuevo Grupo Guias y Scouts](./docs/manual/screenshots/142_paso_2_setup_grupo.png)
*Figura 1.4.2.2: Paso 2 del Asistente de Creación de un nuevo grupo Guias y Scouts en el Distrito.*

En el **paso 3** debes seleccionar que unidades existen dentro de tu grupo Guia y Scout.

![Paso 3 del Asistente de Creación de Nuevo Grupo Guias y Scouts](./docs/manual/screenshots/142_paso_3_setup_grupo.png)
*Figura 1.4.2.3: Paso 3 del Asistente de Creación de un nuevo grupo Guias y Scouts en el Distrito.*

En el **paso 4** configuramos al usuario que será el administrador inicial de la aplicación, si tu grupo tiene un R.U.T. puedes colocar ese dato y el nombre del grupo como **Nombres** y **Apellidos**, de esta manera cuando se cambie el administrador de la aplicación sólo tendran que cambiar la contraseña de la aplicación y no la configuración del usuario, es importante señalar que para los grupos lo recomendable es que exista sólo un administrador.

El dato más importante en este paso es la **Clave de Registro para Miembros** ya que tu página le solicitara ese código a cada persona que se quiera registrar en la aplicación, y la aplicación lo utiliza para evitar que personas ajenas al grupo se registren dentro de la aplicación, de esta manera sólo a quienes les compartas ese código podran registrarse.

![Paso 4 del Asistente de Creación de Nuevo Grupo Guias y Scouts](./docs/manual/screenshots/142_paso_4_setup_grupo.png)
*Figura 1.4.2.4: Paso 4 del Asistente de Creación de un nuevo grupo Guias y Scouts en el Distrito.*

</details>

---

### 1.5. Registro de Usuarios Nuevos

Para que los NNJ, Apoderados y Dirigentes puedan usar su nueva aplicación deben registrarse en la misma, durante el registro se completaran datos de la ficha personal, ficha médica y la autorización de uso de imagen, toda esta información se almancena dentro de la aplicación para que luego cuando firmen **[Autorizaciones]()** toda la información este cargada y el usuario sólo debe revisarla y actualizarla.

El Registro de Usuarios filtra para cada rol de la aplicación datos diferentes y se lo entrega en una cantidad de pasos que veremos a continuación, con cada elemento detallado y explicado para facilitar el proceso.

---

#### 1.5.1 Clave de Registro

El **Paso 1** pide ingresar la clave de registro, que es la misma que se configuro en el **[Paso 4](#142-pasos-para-crear-tu-grupo-dentro-del-distrito)** de la configuración de la aplicación.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Paso 1 del Registro](./docs/manual/screenshots/151_paso_1_registro.png)
*Figura 1.5.1.1: Paso 1 del Registro.*

</details>

---

### 1.5.2. Datos del Usuario.

La aplicación solicita al usuario que se registra información variada sobre datos personales, médicos y familiares, que veremos acá, presiona en **Más Información** para ver los detalles

<details>
<summary><strong> Más Información</strong></summary>

El **Paso 2** pide seleccionar el tipo de usuario entre las diferentes unidades para NNJ, Guiadora, Dirigente o Apoderado, de acuerdo a esta selección los pasos siguientes seran diferentes para cada rol.

![Paso 2 Tipo de Usuario](./docs/manual/screenshots/151_paso_2_tipo_usuario.png)
*Figura 1.5.2.2: Paso 2 Tipo de Usuario.*

El **Paso 3** pide ingresar los nombres del usuario, los apeliidos y la nacionalidad 

![Paso 3 Nombre, Apellido, Nacionalidad](./docs/manual/screenshots/151_paso_3_nombre.png)
*Figura 1.5.2.3: Paso 3 Nombre, Apellido y Nacionalidad.*

El **Paso 4** pide ingresar el R.U.T. del usuario, ese rol debe ser único y valido, ya que el campo R.U.T. tiene un validador de formato y R.U.T. y no permitirá ingresar un R.U.T. que ya haya sido ingresado en la aplicación

![Paso 4 R.U.T.](./docs/manual/screenshots/151_paso_4_rut.png)
*Figura 1.5.2.4: Paso 4 RUT.*

El **Paso 5** pide ingresar el Teléfono del usuario, el campo tiene un formato estandard para telefonos de Chile que configura como +56 X XXXX XXXX

![Paso 5 Telefono](./docs/manual/screenshots/151_paso_5_telefono.png)
*Figura 1.5.2.5: Paso 5 Teléfono.*

El **Paso 6** pide ingresar la fecha de nacimiento del usuario.

![Paso 6 Fecha de Nacimiento](./docs/manual/screenshots/151_paso_6_nacimiento.png)
*Figura 1.5.2.6: Paso 6 Fecha de Nacimiento.*

El **Paso 7** pide ingresar el correo electrónico del usuario, a este correo llegaran los mensajes para restablecer la contraseña y debe ser único para el usuario, es decir, el apoderado no puede colocar un email propio aquí y luego repetirlo en su cuenta personal.

![Paso 7 Correo Electrónico](./docs/manual/screenshots/151_paso_7_email.png)
*Figura 1.5.2.7: Paso 7 Correo Electrónico.*

El **Paso 8** pide ingresar la dirección del usuario, un campo es para el nombre de la calle y el número, y el otro es un selector para la comuna.

![Paso 8 Dirección](./docs/manual/screenshots/151_paso_8_direccion.png)
*Figura 1.5.2.8: Paso 8 Dirección.*

El **Paso 9** pide la asignación masculina/femenina al momento de nacer del usuario.

![Paso 9 asignación masculina/femenina al nacer](./docs/manual/screenshots/151_paso_9_asignacion.png)
*Figura 1.5.2.9: Paso 9 asignación masculina/femenina al momento de nacer.*

El **Paso 10** pide la condición religiosa del usuario, en otras palabras la fé que profesa, el listado de selección es bastante amplio.

![Paso 10 Condición Religiosa](./docs/manual/screenshots/151_paso_10_religion.png)
*Figura 1.5.2.10: Paso 10 condición religiosa.*

</details>

---

### 1.5.3. Información Guía / Scout

La aplicación tambien recopila datos scouts en el siguiente paso tendremos que seleccionar el **Grupo**, que tendrá como única opción al grupo propietario de la aplicación o del sitio; La **Unidad** que es relevante ya que asignará a la persona a esa unidad dentro de la aplicación; La **Zona** que cuenta con todas las zonas administrativas de la AGSCH; Y el **Distrito** que se muestra de acuerdo a la zona seleccionada antes.

<details>
<summary><strong> Más Información</strong></summary>

![Paso 11 Información Scout](./docs/manual/screenshots/151_paso_11_grupo.png)
*Figura 1.5.2.11: Paso 11 Información Scout.*

</details>

---

### 1.5.4. Información Escolar y Apoderado

Para las y los NNJ la aplicación recopila información escolar, sobre el nivel escolar del NNJ que esta cursando, además de eso le solicita la información de su apoderado, en el paso 12 puede seleccionar un colegio y el nivel educacional, mientras que en el paso 13 debe ingresar los datos del apoderado, el **Nombre del Apoderado**, la **Relación** que tiene con su apoderada, y el **Teléfono** del Apoderado. Esta información por razones obvias sólo se les solicita a los NNJ y no a los demás perfiles.

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 12 Información Escolar](./docs/manual/screenshots/151_paso_12_escolar.png)
*Figura 1.5.2.12: Paso 12 Información Escolar.*

![Paso 13 Información de la Apoderada](./docs/manual/screenshots/151_paso_13_apoderado.png)
*Figura 1.5.2.13: Paso 13 Información de la Apoderada.*

</details>

---

### 1.5.5. Pupilos y Contactos de Emergencia

A los apoderados, guiadoras y dirigentes en el paso 14 se les solicita información sobre sus pupilos, donde deben completar los datos de los mismos, **Nombre**, **Relación** y **Unidad** a la que pertenece el pupilo. Mientras que en el paso 15 a los NNJ, Guiadoras y Dirigentes se les solicita información sobre sus contactos de emergencia, pidiendoles **Nombre**, **Relación** y **Teléfono**.

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 14 Información sobre Pupilos](./docs/manual/screenshots/151_paso_14_pupilos_1.png)
*Figura 1.5.2.14.1: Paso 14 Información sobre Pupilos.*

![Paso 14 Información sobre Pupilos](./docs/manual/screenshots/151_paso_14_pupilos_2.png)
*Figura 1.5.2.14.2: Paso 14 Información sobre Pupilos datos solicitados.*

![Paso 15 Información sobre Contactos de Emergencía](./docs/manual/screenshots/151_paso_15_contactos_1.png)
*Figura 1.5.2.15.1: Paso 15 Información sobre Contactos de Emergencía.*

![Paso 15 Información sobre Contactos de Emergencía datos a completar](./docs/manual/screenshots/151_paso_15_contactos_2.png)
*Figura 1.5.2.15.2: Paso 15 Información sobre Contactos de Emergencía.*

</details>

---

### 1.5.6. Información Médica

En el **paso 16** tendremos que completar información sobre el sistema de previsión del usuario y si tiene o no un seguro complementario, la información de ese seguro complementario debe ser adjuntado en cada salida o campamento al que asista el usuario. 

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 16 Información sobre la previsión del usuario](./docs/manual/screenshots/151_paso_16_prevision.png)
*Figura 1.5.2.16: Paso 16 Información sobre la previsión del usuario.*

</details>

---

En el **paso 17** tendremos que completar información sobre el tipo de sangre del usuario, y aunque es posible indicar **"No Sabe"** para facilitar el registro, es tambien importante informarles a los usuarios que este dato puede salvar la vida de las personas que asistan a una actividad. 

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 17 Tipo de Sangre](./docs/manual/screenshots/151_paso_17_sangre.png)
*Figura 1.5.2.17: Paso 17 Tipo de Sangre.*

</details>

---

En el **paso 18** tendremos que completar información sobre alergias que pueda tener el o la usuaria, si la o el usuario no tiene alergias debe marcar **NO**, pero si el usuario tiene alergias al marcar la opción **SI** se abrira una casilla para describir la alergia, al mismo tiempo los usuarios que tengan alguna alergia apareceran en sus fichas con un signo de exclamación para alertar sobre la alergia a sus guiadoras o dirigentes. 

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 18 Alergias](./docs/manual/screenshots/151_paso_18_alergias.png)
*Figura 1.5.2.18: Paso 18 Alergias.*

</details>

---

En el **paso 19** indicaremos sobre las enfermedades crónicas que tenga la o el usuario, si el o la usuaria no tiene una enfermedad crónica debe marcar la opción **Ninguna** de lo contrario selecciona la o las enfermedades que sufra. 

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 19 Enfermedades Crónicas](./docs/manual/screenshots/151_paso_19_enfermedades_cronicas.png)
*Figura 1.5.2.19: Paso 19 Enfermedades Crónicas.*

</details>

---

En el **paso 20** indicaremos sobre los tratamientos médicos que tenga el o la usuaria, si la o el usuario no esta en ningún tratamiento médico debe indicar **NINGUNO**. 

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 20 Tratamiento Médico](./docs/manual/screenshots/151_paso_20_tratamiento.png)
*Figura 1.5.2.20: Paso 20 Tratamiento Médico.*

</details>

---

En el **paso 21** indicaremos si la o el usuario esta consumiendo algún medicamento, si el o la usuaria no esta consumiendo ningún medicamento debe indicar **No Consume**. 

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 21 Consumo de medicamentos](./docs/manual/screenshots/151_paso_21_medicamento.png)
*Figura 1.5.2.21: Paso 21 Consumo de medicamentos.*

</details>

---

En el **paso 22** indicaremos la dieta (menú general, vegetariano o vegano) de el o la usuaria y si tiene alguna intolerancia alimentaria, como por ejemplo la lactosa o el gluten.

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 22 Dieta e Intolerancias Alimentarias](./docs/manual/screenshots/151_paso_22_dieta.png)
*Figura 1.5.2.22: Paso 22 Dieta e Intolerancias Alimentarias.*

</details>

---

En el **paso 23** veremos el Uso de Imagen, acá la o el usuario podrá indicar de antemano si autoriza o no el uso de imagen dentro de la aplicación y en general para las actividades del grupo.

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 23 Uso de Imagen](./docs/manual/screenshots/151_paso_23_uso_imagen.png)
*Figura 1.5.2.23: Paso 23 Uso de Imagen.*

</details>

---

En el **paso 24** veremos un acto sencillo, y es la confirmación de que todo los datos que proporciono el o la usuaria son verdaderos.

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 24 Fé Pública](./docs/manual/screenshots/151_paso_24_fe_publica.png)
*Figura 1.5.2.24: Paso 24 Fé Pública.*

</details>

---

El **paso 25** y final del asistente de registro es el establecimiento de la contraseña para que el usuario pueda ingresar en la aplicación.

<details>
<summary><strong>Ver detalles</strong></summary>

![Paso 25 Contraseña](./docs/manual/screenshots/151_paso_25_pass.png)
*Figura 1.5.2.25: Paso 25 Contraseña.*

</details>

---

## 2. Gestión de Miembros, Fichas Médicas y Autorizaciones

Cuando la página de grupo este configurada, podra ingresar al dominio o subdominio de tu grupo a la URL **[`/login`](#13-modelo-de-seguridad-y-credenciales)** e iniciar sesión con la cuenta que creaste en la configuración anterior.

### 2.1. Ficha Personal y enlaces rápidos

En el acceso al `/panel` veremos la primera pestaña **FICHA** donde estaran los datos personales del usuario además de otros botones de acceso rápido. En la Ficha tenemos los datos de la ficha médica, los datos de contacto de emergencia y las autorizaciones firmadas, además de si autoriza el uso de imagen o no.

<details>
<summary><strong>Ver Figura 2.1: Ficha Personal y enlaces rápidos superiores.</strong></summary>

![Ficha Personal](./docs/manual/screenshots/02_ficha.png)
*Figura 2.1: Ficha Personal y enlaces rápidos superiores.*

</details>

---

Más abajo tenemos los botones de acceso rápido que son diferentes para los usuarios de acuerdo a su rol en el grupo, sin considerar al administrador de la aplicación, los usuarios con roles de dirigentes o guiadoras tienen todos los accesos y permisos en la aplicación, primero veamos los accesos rápidos que tienen todos los usuarios, estos son:

<details>
<summary><strong>Salir</strong>, que permite cerrar la sesión del usuario;</summary>

---

Presiona el botón **Salir** para cerrar sesión en la aplicación

---

</details>

<details>
<summary><strong>Contraseña</strong>, que permite cambiar la contraseña propia del usuario;</summary>

---

Ingresa tu nueva contraseña y presiona en **Actualizar**

![Cambio de Contraseña](./docs/manual/screenshots/021_pass.png)

*Figura 2.1.2: Cambio de Contraseña.*

---

</details>

<details>
<summary><strong>Actualizar Datos</strong>, que permite modificar la información en la ficha del usuario;</summary>

---

Haga las modificaciones necesarias a su información personal, luego haga clic en el botón de abajo **GUARDAR FICHA PERMANENTE**

![Actualizar Datos Primera Vista](./docs/manual/screenshots/021_actualizar_datos_1.png)
![Actualizar Datos Botón Guardar](./docs/manual/screenshots/021_actualizar_datos_2.png)

*Figura 2.1.3: Actualizar Datos.*

---

</details>

<details>
<summary><strong>Autorización</strong>, que abre un asistente para completar la ficha médica, la autorización de uso de imagen y la ficha de autorización para salidas y campamentos.</summary>

---

El asistente para completar la autorización tiene 18 pasos que permiten completar los formularios necesarios para que los NNJ puedan asistir a salidas y campamentos, veremos esos pasos a continuación.

El apoderado puede completar la autorización directamente desde su perfil si tiene **[vinculado](#22-vinculación-de-apoderados-y-pupilos)** a su pupilo como se ve aca abajo.

![Asistente de Autorización 1](./docs/manual/screenshots/021_asistente_autorizacion_01.png)

Desde ahí al presionar el botón Autorización se abrira una selección sobre para quien es la autorización, seleccione el perfil del NNJ que va a autorizar para que asista a la salida o campamento. La autorización tambien se puede completar desde el perfil del NNJ para los casos en los que el apoderado no tenga vinculado a su pupilo.

![Asistente de Autorización 2](./docs/manual/screenshots/021_asistente_autorizacion_02.png)

Ahora debe seleccionar la actividad para la que esta autorizando y completando el formulario, en general, no se mostraran salidas o campamentos para otras unidades o que ya haya pasado la fecha de la actividad, por lo que no verá una lista interminable de actividades y normalmente sólo aparecerá una o dos.

![Asistente de Autorización 3](./docs/manual/screenshots/021_asistente_autorizacion_03.png)

Luego debemos ir completando los datos que muestra el asistente lo más fidedignamente posible, cabe destacar que cualquier dato que coloque al completar la autorización tambien se actualizará en el perfil del usuario, esto con el fin de simplificar los datos ingresados y evitar que el apoderado o NNJ tenga que estar completando siempre los datos nuevamente, por lo que la próxima vez que la apoderada o NNJ haga una autorización la información de la autorización anterior ya estara en la misma y sólo debe validar y actualizar lo que necesite.

![Asistente de Autorización 4](./docs/manual/screenshots/021_asistente_autorizacion_04.png)

<details>
<summary><strong>Clic aquí para ver todos los pasos de la autorización</strong></summary>

![Asistente de Autorización 5](./docs/manual/screenshots/021_asistente_autorizacion_05.png)
![Asistente de Autorización 6](./docs/manual/screenshots/021_asistente_autorizacion_06.png)
![Asistente de Autorización 7](./docs/manual/screenshots/021_asistente_autorizacion_07.png)
![Asistente de Autorización 8](./docs/manual/screenshots/021_asistente_autorizacion_08.png)
![Asistente de Autorización 9](./docs/manual/screenshots/021_asistente_autorizacion_09.png)
![Asistente de Autorización 10](./docs/manual/screenshots/021_asistente_autorizacion_10.png)
![Asistente de Autorización 11](./docs/manual/screenshots/021_asistente_autorizacion_11.png)
![Asistente de Autorización 12](./docs/manual/screenshots/021_asistente_autorizacion_12.png)
![Asistente de Autorización 13](./docs/manual/screenshots/021_asistente_autorizacion_13.png)
![Asistente de Autorización 14](./docs/manual/screenshots/021_asistente_autorizacion_14.png)
![Asistente de Autorización 15](./docs/manual/screenshots/021_asistente_autorizacion_15.png)
![Asistente de Autorización 16](./docs/manual/screenshots/021_asistente_autorizacion_16.png)

</details>

---

El asistente de autorización tiene durante todo el proceso elementos informativos, si usted posiciona el mouse encima de la *"i"* con un circulo le mostrara el detalle de la información que se solicita en caso de que no entienda sobre que se trata.

![Asistente de Autorización 17](./docs/manual/screenshots/021_asistente_autorizacion_17.png)
![Asistente de Autorización 18](./docs/manual/screenshots/021_asistente_autorizacion_18.png)

<details>
<summary><strong>Clic aquí para ver los pasos faltantes de la autorización</strong></summary>

![Asistente de Autorización 19](./docs/manual/screenshots/021_asistente_autorizacion_19.png)

En algunos elementos puede ser necesario desplazarse hacia abajo para ver los cuadros de texto que falta completar y leer la información que esta firmando.

![Asistente de Autorización 20](./docs/manual/screenshots/021_asistente_autorizacion_20.png)
![Asistente de Autorización 21](./docs/manual/screenshots/021_asistente_autorizacion_21.png)
![Asistente de Autorización 22](./docs/manual/screenshots/021_asistente_autorizacion_22.png)
![Asistente de Autorización 23](./docs/manual/screenshots/021_asistente_autorizacion_23.png)

---

</details>

En el último paso el apoderado debe firmar digitalmente la autorización, para ello puede usar el mouse o su dedo si tiene una pantalla táctil, una vez que complete la firma debe presionar el botón **Confirmar Firma** y finalmente el botón **Finalizar**.

![Asistente de Autorización 24](./docs/manual/screenshots/021_asistente_autorizacion_24.png)
![Asistente de Autorización 25](./docs/manual/screenshots/021_asistente_autorizacion_25.png)

Una vez que este completada y firmada la autorización el apoderado la puede visualizar donde tiene el listado de sus pupilos para cada uno de los y las mismas.

![Asistente de Autorización 26](./docs/manual/screenshots/021_asistente_autorizacion_26.png)

Mientras que la guiadora o dirigente puede verlo en el listado de salidas, dentro de la pestaña **Unidad** > **Salidas y Autorizaciones** > Ir al nombre de la salida o campamento y ver la lista de autorizaciones firmadas.

![Asistente de Autorización 27](./docs/manual/screenshots/021_asistente_autorizacion_27.png)

</details>

---

Las otras opciones son visibles sólo para usuarios con roles de guiadoras y dirigentes, estas son: 

<details>
<summary><strong>CREAR SALIDA</strong>, que abre un asistente para completar los datos de una salida o campamento, el que a su vez envia el aviso al distrito y genera el documento de aviso para el reten de carabineros más cercano al lugar de campamento;</summary>

---

Para que los apoderados puedan firmar autorizaciones para salidas o campamentos es necesario **Crear la Salida o Campamento** para ello existe este botón, con el vamos a hacer 3 cosas distintas, permitir que las apoderadas puedan firmar las autorizaciones, enviar el aviso al distrito con una copia al correo del grupo y generar el documento de aviso a carabineros para ser entregado fisicamente en el recinto policial más cercano al lugar de campamento.

Debido a todas esas funciones, la creación de salida o campamento abrira un asistente de 4 pasos, sólo debemos completar los datos que nos solicita y firmar digitalmente.

---

<details>
<summary><strong>clic aquí para ver los pasos del asistente</strong></summary>

---

![Asistente de Creación de Salidas Paso 1](./docs/manual/screenshots/021_asistente_crear_salida_1.png)
![Asistente de Creación de Salidas Paso 2](./docs/manual/screenshots/021_asistente_crear_salida_2.png)
![Asistente de Creación de Salidas Paso 3](./docs/manual/screenshots/021_asistente_crear_salida_3.png)
![Asistente de Creación de Salidas Paso 4](./docs/manual/screenshots/021_asistente_crear_salida_4.png)

</details>

---

</details>

<details>
<summary><strong>REVISAR SALIDAS</strong>, que nos mostrara un historial de fichas de autorización firmadas en la aplicación de su grupo para su unidad y en caso que lo necesite para las otras unidades de su grupo;</summary>

---

![Visualizar Autorizaciones en la aplicación](./docs/manual/screenshots/021_asistente_autorizacion_27.png)

---

</details>

<details>
<summary><strong>CAMPAMENTO</strong>, que nos permite descargar la información en el movil para que este disponible donde no haya señal de internet;</summary>

---

Cuando presionamos el botón campamento, la aplicación sincronizara su información en su dispositivo móvil almacenandola para que este disponible donde no tenga señal, sin embargo, es necesario que antes y despues de presionar el botón **Campamento** visite cada pestaña del panel para que se sincronice, porque no su dispositivo no descargará nada que no haya visto antes, finalmente no se confie y descargue sobretodo los PDF de autorizaciones para que con total seguridad los tenga almacenados en su dispositivo ya que siempre va a depender de la configuración que tenga para eliminar cache en su telefono.

![Sincronizar la aplicación en su dispositivo](./docs/manual/screenshots/021_sincronizar_camp_1.png)
![Sincronización completada](./docs/manual/screenshots/021_sincronizar_camp_2.png)

---

</details>

<details>
<summary><strong>ACTIVAR SEGURO SCOUT</strong>, que nos abre un asistente para completar digitalmente los formularios para el seguro, al menos la parte que debe completar el dirigente o guiadora y el apoderado, para la parte del médico debe descargar e imprimir el documento para que sea firmado, además mantiene siempre a la vista los formularios en blanco para imprimirlos y completarlos a mano totalmente.</summary>

---

El botón del **Seguro** nos permitirá hacer varias acciones independientes una de otra o todas juntas si así lo deseamos.

Lo primero, en la parte superior en todo momento tendremos acceso a un articulo que explica ¿cómo se usa el seguro guia-scout de MAPFRE? Adicionalmente, en todo momento en la parte superior se pueden descargar los documentos en blanco, en formato pdf que pueden ser completados en línea o manualmente.

![Seguro Scout Descargar Documentos](./docs/manual/screenshots/021_seguro_1.png)

Si elegimos completarlo digitalmente, vamos a ir al cuadro de texto y colocaremos el nombre o R.U.T. del NNJ que tuvo el accidente en las actividades.

![Ingresa el nombre o el RUT en el cuadro de texto](./docs/manual/screenshots/021_seguro_2.png)

Esto nos mostrara la lista de usuarios en la aplicación que coincide con lo que escribiste.

![Vea como aparecen los usuarios que coinciden con lo que busco](./docs/manual/screenshots/021_seguro_3.png)

Cuando seleccionamos el usuario en la aplicación puede presionar el botón siguiente para continuar al segundo paso.

![Continua con el asistente de ingreso para el Seguro](./docs/manual/screenshots/021_seguro_4.png)

Los datos médicos que van a ir en los formularios se sacarán directamente del perfil del usuario, pero puede cambiar los datos que necesite, además tiene un botón para llamar directamente al teléfono registrado de la apoderada una vez modificada la información puede continuar con el botón siguiente.

![Datos Precargados desde el perfil del NNJ](./docs/manual/screenshots/021_seguro_5.png)

En el siguiente paso del asistente, entregaremos los datos del accidente y colocaremos la firma digital.

![Datos del accidente](./docs/manual/screenshots/021_seguro_6.png)
![Datos del accidente](./docs/manual/screenshots/021_seguro_7.png)
![Datos del accidente](./docs/manual/screenshots/021_seguro_8.png)

Los campos de testigos pueden autocompletar la información, si así le facilita la gestión, con cualquier usuario registrado, sólo debemos escribir el nombre o el R.U.T.

![Testigos autocompletados](./docs/manual/screenshots/021_seguro_7a.png)

Toda la información completada antes sirve para completar dos formularios, la constancia de accidente y el formulario de accidente MAPFRE, este último de cualquier forma se debe descargar e imprimir ya que el médico debe completar información dentro del formulario y firmarlo. También podremos guardar la información del caso en la web para futuras referencias o poder reimprimir los formularios, sino guardamos los formularios no se podran reimprimir.

![Descargar los Formularios](./docs/manual/screenshots/021_seguro_9.png)

Debido a que los formularios se deben imprimir de todas formas para presentarlos ante el médico y ante la aseguradora, luego vamos a necesitar escanearlos o sacarles una foto para enviarlos a la AGSCH a la encargada del seguro, por ello en el siguiente paso podremos copiar la plantilla del email a cualquier correo y luego adjuntar los formularios escaneados para enviarselos, este paso por supuesto no quita la parte en que se tiene que ir a las oficinas de MAPFRE para cobrar el seguro, pero antes de ello la institución debe estar informada del hecho ya que es la AGSCH la asegurada contra accidentes personales.

![Enviar correo a la AGSCH](./docs/manual/screenshots/021_seguro_10.png)

---

</details>

---

### 2.2. Vinculación de Apoderados y Pupilos

Cualquier adulto registrado como guiadora, dirigente o apoderado puede vincular a sus pupilos, esto le permitirá hacer seguimiento de su progresión, evaluar sus objetivos educativos, firmar sus autorizaciones entre otras funciones.

Lo recomendable es que la apoderada se registre primero en la aplicación y una vez que este registrada proceda a registrar a sus pupilos y pupilas, para ello contará con el botón **+ Agregar Nuevo** que abrira el registro de un nuevo usuario y una vez creado ese nuevo usuario quedara relacionado como pupila o pupilo del apoderado.

![Asistente de Registro](./docs/manual/screenshots/22_vincular_1.png)
*[Ver Proceso de Registro](#15-registro-de-usuarios-nuevos)*

![Asistente de Registro](./docs/manual/screenshots/02_asistente_registro.png)
*Figura 2.2: Asistente guiado de registro familiar con validación de RUT y datos de contacto.*

El registro inicial de un beneficiario se realiza a través de un asistente guiado de 18 pasos diseñado para garantizar exhaustividad sin fatiga:
1. **Datos Básicos del Pupilo**: Nombres, apellidos, RUT chileno (con validación automática de dígito verificador), fecha de nacimiento y género.
2. **Ubicación y Vivienda**: Dirección, comuna y región de residencia.
3. **Escolaridad**: Establecimiento educativo y nivel escolar en curso.
4. **Vínculo Familiar y Apoderados**: Identificación de madre, padre o tutor legal, teléfonos de contacto permanente y correo electrónico.

---

La Otra opción es que la o el NNJ se haya registrado antes por su cuenta, y en este caso deba vincular a su pupilo o pupila mediante el botón **Vincular Existente** para ello en la ventana que se abre podemos ingresar el nombre o el R.U.N. de la NNJ y luego presionamos en el botón **Vincular**

![Vincular NNJ existente al apoderado](./docs/manual/screenshots/22_vincular_2.png)

---

### 2.3. Importancia de la Información Médica y Alertas Visuales

![Ficha Médica y Alertas](./docs/manual/screenshots/02_ficha_medica_alertas.png)
*Figura 2.2: Ficha médica del participante y visor de antecedentes clínicos prioritarios.*

- **Peso y Estatura**: Es un requisito enfático del equipo de salud. **El peso y la estatura son obligatorios para calcular dosis pediátricas exactas** si un beneficiario debe ser atendido de urgencia en campamento.
- **Alergias e Intolerancias**: Registro específico diferenciando alergias alimentarias (ej. maní, mariscos, huevo), medicamentosas (ej. penicilina, AINEs) e intolerancias (celiaquía, lactosa), con campo de texto libre para detallar protocolos de emergencia.
- **Enfermedades Crónicas y Medicación Habitual**: Asma (y uso de inhaladores), diabetes, epilepsia, cardiopatías, indicando horarios y dosis.
- **Salud Mental y Necesidades de Apoyo**: Diagnósticos médicos, dificultades sensoriales o necesidades de contención emocional, permitiendo al equipo dirigente anticipar adaptaciones pedagógicas con empatía y confidencialidad.
- **Alertas Visuales en Nómina**: En la vista de unidad de los dirigentes, los miembros con condiciones críticas muestran un **distintivo médico rojo** que despliega su protocolo de emergencia en un toque.

---

## 3. Nómina de Unidad

La pestaña **UNIDAD** tiene a todos los usuarios asignados a su unidad, en ella puede ver cada una de las fichas de las guiadoras, dirigentes y NNJ dentro de su unidad, cuando un usuario tiene reportado algún tema médico como un alergia en su cuadro se verá una alerta que dice **SALUD** con el fin de poder ver rápido esa información.

![Nómina de Unidad y Contacto](./docs/manual/screenshots/03_nomina_unidad_contacto.png)
*Figura 3.1: Nómina de miembros de la unidad con estado activo/inactivo y teléfonos directos.*

Sólo para usuarios con rol dirigente o guiadora, cuando estos crean su cuenta en la aplicación, debido a que tienen más privilegios de seguridad, su cuenta queda en estado **PENDIENTE** y cualquier otro dirigente o guiadora puede editar la cuenta y pasar su estado a **ACTIVO**

<details>
<summary><strong>Ver imagenes de referencia</strong></summary>

![Cuenta de Dirigente o Guiadora en Estado Pendiente](./docs/manual/screenshots/03_pendiente.png)
![Cuenta de Dirigente o Guiadora en Estado Pendiente](./docs/manual/screenshots/03_pendiente_1.png)

</details>

---

Para cambiar el estado presionamos el botón **EDITAR** y luego ingresamos en la sección **ESTADO DE CUENTA** y lo cambiamos a **ACTIVO**, luego presionamos el botón **GUARDAR FICHA PERMANENTE** en la parte final de la edición de ficha.

### 3.1. Nómina Activa vs. Miembros Inactivos

- Cuando un niño, niña o joven deja de asistir al grupo, **nunca se debe eliminar su perfil**.
- El dirigente marca al participante como **"Inactivo"**. Esto:
  1. Oculta al beneficiario de las listas de asistencia diaria y recaudaciones activas.
  2. Preserva intacto todo su historial de progresión, etapas alcanzadas, especialidades y actas pasadas.
  3. Permite reactivarlo inmediatamente si regresa en futuros años.

<details>
<summary><strong>Ver imagenes de referencia</strong></summary>

![Marcar Perfil como inactivo](./docs/manual/screenshots/031_inactivo_1.png)
![Marcar Perfil como inactivo](./docs/manual/screenshots/031_inactivo_2.png)

</details>

---

### 3.2. Asignación Multi-Unidad para Dirigentes
- Si un adulto voluntario apoya en más de una rama (por ejemplo, es dirigente de Manada pero apoya técnicamente en la Tropa):
  - Desde su perfil o en el selector superior de `/panel/unidad`, puede alternar entre sus unidades asignadas.
  - La interfaz adapta instantáneamente nóminas, asistencia, etapas de progresión y objetivos educativos a la rama activa.

### 3.3. Descargar la Nómina de Unidad

Dentro de las funciones de la pestaña **UNIDAD** existe un botón para **Descargar Excel** de la nomina completa de integrantes para tenerlo a mano en caso de ser necesario y no tener acceso a una conexión de internet.

<details>
<summary><strong>Ver imagenes de referencia</strong></summary>

![Descargar Nómina de Unidad](./docs/manual/screenshots/033_nomina.png)

</details>

---

### 3.4. Ver Autorizaciones Firmadas

En la pestaña de **UNIDAD** podemos ver de forma rápida las autorizaciones firmadas, en el selector de la derecha de nombre **CONTROL DE AUTORIZACIONES** podemos seleccionar una salida o campamento de la lista e inmediatamente los usuarios que hayan completado su autorización apareceran con una barra de color verde a la izquierda de su nombre.

<details>
<summary><strong>Ver imagenes de referencia</strong></summary>035_salidas_autorizaciones_1

![Descargar Nómina de Unidad](./docs/manual/screenshots/034_verificar_autorizaciones.png)

</details>

---

### 3.5. Historial de Autorizaciones

Existe una subpestaña para ver las autorizaciones historicas firmadas por cada NNJ, clic en **SALIDAS Y AUTORIZACIONES** acá podremos ver todas las autorizaciones ordenadas por salida que firmo cada NNJ, además podemos bajar la nomina con los datos de los que firmaron la autorización en formato Excel

<details>
<summary><strong>Ver imagenes de referencia</strong></summary>

![Salidas y Autorizaciones](./docs/manual/screenshots/035_salidas_autorizaciones_1.png)
![Autorización de Ejemplo](./docs/manual/screenshots/035_autorizacion.png)

</details>

---

## 4. Miembros - Listado del Grupo

La pestaña **MIEMBROS** contiene la lista de todos los usuarios registrados en la aplicación, los cuadros en colores son NNJ o Adultos que estan asignados a una unidad, mientras que los cuadros que no tienen color especifico son para apoderadas y apoderados.

En esta pestaña se puede descargar un excel con la nomina de todos los usuarios activos, al descargarlo se excluye a los apoderados.

Cuando la lista de usuarios es muy extensa se puede usar el buscador e ingresar el nombre o el R.U.N. para buscar a la usuaria o usuario.

<details>
<summary><strong>Ver imagenes de referencia</strong></summary>

![Pestaña Grupo](./docs/manual/screenshots/04_miembros.png)

</details>

---

## 5. Sistema de Actas y Gobernanza

La pestaña de actas permite mantener registro de todas las actas de reuniones, desde las asambleas de unidad hasta los consejos de grupo, pasando por reuniones de comite, de equipo de unidad, reuniones de staff y además tiene diferentes niveles de confidencialidad para las reuniones, permite asignar responsabilidades a tareas concretas con fechas de ejecución, e incluye la firma de las actas por parte de los asistentes.

![Gestión de Actas y Acuerdos](./docs/manual/screenshots/05_actas_gobernanza.png)
*Figura 5.1: Panel de actas con estados de confidencialidad, puntos de tabla y acuerdos.*

El módulo de actas formaliza la toma de decisiones institucionales, consejos de unidad y comités de grupo, sustituyendo cuadernos de notas dispersos.

### 5.1. Tipos de Actas y Roles de Reunión
- **Ámbitos**:
  - *Consejo de Grupo*: Jefatura de grupo, responsables de unidad y directiva de apoderados.
  - *Equipo de Unidad*: Guiadoras y dirigentes de la rama respectiva.
  - *Consejo de Unidad*: Instancias juveniles de toma de decisiones (Corte de Honor en Tropa/Compañía, Consejo de Roca en Manada, Parlamento en Clan).
  - *Comité de Padres y Apoderados*: Asambleas y directivas familiares.
- **Roles en el Acta**:
  - **Propietario**: Creador y custodio del documento.
  - **Tomador de Notas**: Encargado de redactar acuerdos en tiempo real.
  - **Asistentes**: Miembros con derecho a voz y voto que deben firmar el acta.
  - **Invitados**: Personas presentes sin compromiso de firma obligatoria.

---

### 5.2. Los 4 Niveles de Confidencialidad

| Nivel | Quién puede verla | Cuándo utilizarla |
| :--- | :--- | :--- |
| **Pública** | Toda la comunidad del grupo y apoderados | Informativos generales, asambleas abiertas |
| **Pública Interna** *(Por defecto)* | Todos los dirigentes del grupo | Consejos de grupo de los sábados, coordinación de campamentos |
| **Restringida** | Únicamente los asistentes convocados en el acta | Consejos de unidad específicos, evaluaciones de equipo |
| **Confidencial** | Solo el creador y la Directiva del Grupo | Asuntos disciplinarios delicados, becas sociales, situaciones médicas privadas |

---

### 5.3. Estructura de Temas, Acuerdos y Firmas Electrónicas
- **Desglose de Temas**: Cada reunión se organiza por puntos de tabla. El sistema permite registrar el tiempo estimado versus tiempo real de discusión, resumen del debate y la conclusión aprobada.
- **Gestión de Acuerdos**: Cada tarea aprobada contiene un responsable individual, fecha límite y nivel de prioridad. Al guardarse, se notifica automáticamente al responsable en su panel.
- **Firma de Lectura y Aprobación**: Los asistentes reciben un aviso para firmar electrónicamente que leyeron el acta. El sistema estampa el registro con marca de tiempo inmutable.

---

### 5.4. Crear un Acta

Para crear una nueva acta sólo debemos hacer clic en el botón **+ Nueva Acta**

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_nueva_acta.png)

</details>

---

#### 5.4.1. Clasificación del Acta

Al abrirse la ventana para la creación del acta tendremos arriba a la izquierda primero la clasificación del Acta, donde podremos seleccionar que **[tipo de reunión](#51-tipos-de-actas-y-roles-de-reunión)** es, la **fecha** en que se hizo, la **[confidencialidad](#52-los-4-niveles-de-confidencialidad)** de la reunión y un **resumen** sobre lo que trato la reunión.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_acta_clasificar.png)

</details>

---

#### 5.4.2. Asistentes a la reunión

A la derecha se encuentra la lista de asistentes, donde se puede indicar el [rol](#51-tipos-de-actas-y-roles-de-reunión) de cada uno de los asistentes e invitados, si estuvo o no presente, si su ausencia fue justificada debidamente o si participo de forma remota, tambien podremos agregar invitados a cualquiera de las usuarias y usuarios que tengan un cuenta en la aplicación.

En general, la aplicación discriminará por rol a las personas que carga automaticamente a la lista de asistentes, por ejemplo, para un consejo de unidad colocará a todos las NNJ, Guiadoras y Dirigentes de la Unidad de la persona que esta creando el acta, mientras que para una reunión de apoderados cargará a todos y todas las y los usuarios y usuarias que tengan el rol de apoderados, etc.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_acta_asistentes.png)

</details>

---

#### 5.4.3. Tabla de la reunión

En la parte central del acta esta la Tabla, cada elemento de la tabla se compone de un **TITULO o TEMA**, una **DESCRIPCIÓN**, las **CONCLUSIONES O DECISIONES** del tema, un **tiempo estimado de duración** que se colocará cuando se planifica la reunión, y un **tiempo real de duración** que se colocará cuando se termine de discutir el tema en la reunión, este último elemento esta destinado a ir optimizando y mejorando la calidad de las reuniones con el tiempo.

Finalmente, podremos agregar o quitar todos los temas que queramos en la reunión, por ejemplo ex post, podemos desglosar los varios en diferentes temás, es importante señalar de antemano que cualquier edición posterior sólo la podran hacer los usuarios que tengan asignado el [rol](#51-tipos-de-actas-y-roles-de-reunión) de *propietario* o *tomador de notas*, el resto sólo podra leer y firmar el acta.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_acta_tabla.png)

</details>

---

#### 5.4.4. Acuerdos y Tareas

Posterior a la tabla tenemos los acuerdos y tareas, que son para actos concretos y tangibles, por ejemplo, la reunión llevo a tomar la decisión de hacer un bingo para financiar un campamento o salida, o se decidio hacer una actividad grupal en X fecha; por ello asignamos la tarea con un nombre o indicando **¿Qué se hará?** la describimos o damos el **Detalle de la tarea**, se la asignamos a un **Responsable** que puede ser cualquiera de los usuarios registrados en la aplicación, le damos un **Plazo** o fecha limite para realizar la tarea y asignamos una **Prioridad**, finalmente si el acuerdo o tarea es una **actividad grupal** marcamos la casilla para que de esta manera quede automaticamente tomada la fecha en los calendarios y ciclos de todas las unidades del grupo.

Podemos agregar o quitar todos los acuerdos o tareas que estimemos necesarios en cada reunión.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_actas_tareas.png)

</details>

---

#### 5.4.5. Cierre y Observaciones finales

Al final del acta podremos establecer en caso de estimarse necesario la fecha de la **próxima reunión** y algunas **observaciones finales** o comentarios sobre la reunión, sobre como poder mejorar la velocidad o dinamismo de la reunión, etc. para guardar todo simplemente presionamos el botón **Guardar Acta** y el acta quedara almacenada y será visible por los usuarios de acuerdo a la configuración en la [clasificación](#541-clasificación-del-acta) y a los [asistentes](#542-asistentes-a-la-reunión) que registro.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_acta_cierre.png)

</details>

---

#### 5.4.6. Firmar Actas y Visualizarlas

Para validar que los asistentes leyeron el acta realizada esta el botón **✍️ Firmar**, para ver el acta puede presionar el botón **📂 Abrir** lo que desplegara todo el detalle del acta, el botón **✏️** sólo lo veran aquellos asignados como *Owner* o como *Tomador de Notas* en la lista de asistentes.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_acta_ver_1.png)
![Nueva Acta](./docs/manual/screenshots/054_acta_ver_2.png)

</details>

---

### 5.5. Acuerdos y Compromisos

Los acuerdos y compromisos pueden generar tareas con responsables concretos y fechas concretas para su cumplimiento, eso que se genera durante la reunión luego se puede concretar con evidencias dentro de la misma acta de reunión, para ello vamos a **📂 Abrir** el acta y nos desplazaremos a la sección "**Acuerdos y Compromisos**" si una de las tareas tiene asignado un responsable ese responsable puede dejar evidencia y cambiar el estado de la tarea.

Clic en el botón **📝 Actualizar Estado / Entregar Evidencia** en la sección **Estado de la Tarea** podremos cambiar el estado entre las opciones: *Abierta*, *En Progreso*, *Cumplida* y *Cancelada*. En la sección **Evidencia / Respaldo (URL o Detalle)** podremos colocar un enlace a alguna nube o URL donde podemos dejar la evidencia (*Recuerde configurar ese enlace como visible para cualquiera que tenga el enlace*)

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_acta_tarea_1.png)
![Nueva Acta](./docs/manual/screenshots/054_acta_tarea_2.png)
![Nueva Acta](./docs/manual/screenshots/054_acta_tarea_3.png)

</details>

---

### 5.6. Eliminar Actas

*¿Se pueden eliminar las actas?* la respuestas para la mayoria de los usuarios es **NO** pero si existe una forma de eliminarlas en caso de algún error, el administrador del sitio puede eliminar un acta, esto esta pensado sólo para casos concretos donde corresponda que se tenga que eliminar, por lo mismo sólo el administrador puede borrar un acta, y por lo mismo se recomienda que sólo un usuario tenga asignado el rol de administrador.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Acta](./docs/manual/screenshots/054_acta_tarea_1.png)
![Nueva Acta](./docs/manual/screenshots/054_acta_tarea_2.png)
![Nueva Acta](./docs/manual/screenshots/054_acta_tarea_3.png)

</details>

---

## 6. Tesorería y Libro Financiero Digital

El sistema de tesorería esta diseñado usando como referencia el libro de control financiero institucional de la AGSCH y contiene las mismas funciones y otras adicionales que le pueden ser util a su grupo, la sub-pestaña **Libro** permite registrar todos lo movimientos financieros del grupo, ingresos y egresos, adjuntar comprobantes para que queden almacenados.

![Panel de Tesorería y Balance](./docs/manual/screenshots/06_tesoreria_general.png)

*Figura 6.1: Vista general de tesorería con balances y estados de cuenta.*

---

La sub-pestaña **Rendiciones** nos permitirá generar rendiciones del año o del tiempo que se estime necesario y tenerlas a la mano para poder presentarlas donde se estime necesario.

![Panel de Rendiciones](./docs/manual/screenshots/06_rendiciones.png)

*Figura 6.2: Vista general de las rendiciones generadas.*

---

La última sub-pestaña **Recaudaciones** es para esos momentos donde se junta el dinero de pagos de campamentos o de eventos concretos, para llevar la cuenta de quien ha pagado y tener los comprobantes de esos pagos en un lugar centralizado, es por su funcionamiento que esta dividida por unidades o por grupo ya que muchas veces es sólo una unidad la que hace una recaudación para algo concreto.

![Panel de Recaudaciones](./docs/manual/screenshots/06_recaudaciones.png)

*Figura 6.3: Vista general de las recaudaciones generadas.*

---

### 6.1. Libro de Control Financiero

Primero revisemos el funcionamiento del Libro de Control Financiero. 

En la sub-pestaña **LIBRO** veremos el **Saldo Anterior** lo que viene de la suma de ingresos y egresos anteriores, los **Ingresos Mes** todo lo que se ha ingresado en el registro durante el mes o periodo seleccionado, los **Egresos Mes** todo lo que ha salido por gastos y compras durante el periodo seleccionado, y el **Saldo Final** lo que queda de juntar Ingresos y Egresos en el periodo seleccionado.

![Libro de Control Financiero Números Totales](./docs/manual/screenshots/061_saldos.png)

Más abajo veremos la sección de filtros, donde podremos filtrar por **Año**, **Mes** y **Unidades**, por defecto siempre nos mostrara el mes en el que se ingresa y a todo el grupo.

![Libro de Control Financiero Filtros de Busqueda](./docs/manual/screenshots/061_filtros.png)

Todos los movimientos se imputan estrictamente a uno de los 6 ítems oficiales:
1. **Administrativo**: Gastos de oficina, papelería, internet de sede, artículos de aseo.
2. **Operativo**: Cuotas anuales de registro distrital y nacional (AGSCh).
3. **Programa**: Insumos para actividades de sábado, pasajes de excursiones, arriendo de predios de campamento.
4. **Proyecto**: Fondos concursables, campañas económicas, venta de calendarios, bingos y rifas.
5. **Infraestructura**: Adquisición y mantención de carpas, toldos, herramientas de pionerismo y reparaciones de sede.
6. **Endeudamiento**: Amortización de deudas contraídas y préstamos internos transitorios.

#### 6.1.1. Emitir Vale Por

El Vale por es un documento que nos permite registrar algunos tipos de gastos menores, lo que se conoce como gastos de caja chica, un vale por en ningún caso deberia superar un monto total de $20.000.- y nos puede servir, por ejemplo, para detallar gastos como compra de pan, pago de pasajes en transporte urbano, compras de cosas pequeñas en las que se puede haber perdido la boleta, etc.

La aplicación permite emitir un Vale por generando un documento archivable con un número de documento que puede ser asociado a los gastos dentro de las cuentas del grupo, para ello hacemos clic en **🖨️ EMITIR VALE POR**.

En la ventana que se despliega completamos la información que nos solicita, lo primero es a quien se pago o quien lo pago si es un ingreso **PAGADO A** o **RECIBIDO DE**, acá podemos poner le nombre de la persona o institución, ejemplo, Dueño del lugar de campamento. Lo siguiente es la **FECHA** en que se pago o se recibio el pago; La **FORMA DE PAGO** que puede ser *efectivo*, *transferencia*, *deposito* o *documento*; el **NÚMERO DE TRANSACCIÓN o DOCUMENTO**, este valor es opcional pero por ejemplo, se puede utilizar para indicar el número de documento de una transferencia.

**REGISTRADO POR** este campo es invariable y siempre indicara el usuario que lo esta generando, **UNIDAD ASOCIADA** se ocupa netamente para saber a que unidad asociar el gasto o el ingreso, es importante porque cuando usamos los filtros que veremos más adelante esto será clave.

Finalmente tenemos el **detalle del comprobante** que tiene 4 elementos, los podemos usar todos o sólo uno para detallar los gastos o ingresos en ese vale, el elemento más clave además del monto es el que se llama **ITEM** aquí se contiene la clasificación que utiliza la AGSCh para los gastos e ingresos por lo que es vital leerlos y clasificar el elemento donde corresponde, luego se encuentra la **DESCRIPCIÓN DEL CONCEPTO** aquí simplemente detallamos en que se gasto, por ejemplo, "Pan del día XX-XX-XXX"; a continuación tenemos el **MONTO** en pesos y escrito con números para que la aplicación lo pueda sumar o restar.

Finalmente presionamos el botón **🖨️ EMITIR VALE POR**.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Emitir Vale por](./docs/manual/screenshots/0611_vale_por_0.png)
![Formulario Vale por](./docs/manual/screenshots/0611_vale_por_1.png)
![Vale por Completado](./docs/manual/screenshots/0611_vale_por_2.png)

---

Para ver el vale por hacemos clic en el icono del Documento **📄**

![Ver el Vale por](./docs/manual/screenshots/0611_vale_por_3.png)
![Vale por](./docs/manual/screenshots/0611_vale_por_4.png)

**¿Se pueden Eliminar o Editar los Vales Por?** sólo los pueden editar o eliminar, el administrador del sitio, la persona que lo generó y/o la tesorera o tesorero del grupo. Para editarlo o eliminarlo *pasamos el mouse sobre la fila* que tiene el vale y presionamos sobre el botón que corresponda **✏️** para editar o **🗑️** para eliminar.

![Editar o Eliminar el Vale por](./docs/manual/screenshots/0611_vale_por_5.png)

</details>

---

#### 6.1.2. Registrar Movimiento

La aplicación no hace magia, requiere que se le provea de información como suministro para que sea visible y transparente para todos, en el caso de la tesoreria necesitamos indicar cada ingreso y egreso que se haga en las arcas del grupo para que se mantenga al día, si por ejemplo, realizamos una visita para evaluar un lugar de campamento debemos rendir cada gasto generado con las respectivas boletas y/o facturas de esos gastos.

Veamos cómo registrar un movimiento, primero hacemos clic en el botón **Registrar Movimiento** esto abrira una ventana donde podremos dar el detalle.

Primero la **FECHA** indicando el día, mes y año, todo indicado con números.

Despúes indicamos el **Tipo de Documento** explicaremos las opciones acá: 
- *Ingreso*, para todas esas oportunidades donde se ingresa dinero pero no hay una boleta o factura de la mano;
- *Egreso*, para esos gastos donde por alguna razón extraordinaria y que no deberia superar los $20.000.- no hay una boleta o factura que acompañe el gasto, por ejemplo, cuando compramos pan en el lugar de campamento y la persona no tiene boletas ya que es un acuerdo de palabra entre las partes, **¡IMPORTANTE!** ESTO SE DEBE ACOMPAÑAR DE UN VALE POR; 
- *Boleta*, para los gastos que llevan una boleta; 
- *Factura*, para los gastos que implican una factura;

**Número de Comprobante / boleta** aquí colocaremos el número de boleta, factura o transferencia que aparece en el comprobante, todo comprobante estará numerado por razones fiscales, si esta usando la función **EMITIR VALE POR** no es necesario volver a ingresar el valor o monto ya que el mismo fue incorporado en la contabilidad al momento de generarlo.

**Ítem Presupuestario (Glosario)** esta es la clasificación institucional de la AGSCh para el movimiento dentro de la contabilidad, debe escoger uno adecuado a la razón por la que se hizo el movimiento de dinero.

**Descripción Detallada** aquí debemos ser minusiosos y detallar lo más posible la razón del movimiento econommico en la tesoreria del grupo, esto evitara futuras confusiones cuando se haga la comisión revisora de cuentas.

**Ingreso** o **Egreso** estan en cuadros separados para evitar confusiones de signos positivos o negativos, la aplicación impide que se ingresen ambos en el mismo movimiento de esta manera mantenemos movimientos con menos errores humanos.

**Asignación de Unidad** tiene la finalidad de ayudar posteriormente al filtrado de movimientos de acuerdo a la unidad o si afecta a todo el grupo, es necesario que seleccione una de las opciones.

**Documento de Respaldo (Boleta/Factura)** aunque se explica por si mismo es una de las piezas más importantes, acá adjuntamos la foto de la boleta o documento de evidencia del gasto o ingreso.

Finalmente para almacenar el movimiento financiero presionamos el botón 

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Registrar Movimiento](./docs/manual/screenshots/0612_movimiento_0.png)
![Formulario Registrar Movimiento Parte 1](./docs/manual/screenshots/0612_movimiento_1.png)
![Formulario Registrar Movimiento Parte 2](./docs/manual/screenshots/0612_movimiento_2.png)

</details>

---

Una vez que hayamos registrado el movimiento este se reflejará en el desglose del sistema y podremos ver la boleta o factura presionando en el botón de documento **📄**, de la misma manera el usuario que ingreso el movimiento, el o la tesorera y el usuario con permisos de administrador podrán editar **✏️** o eliminar **🗑️** el movimiento financiero de la aplicación.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Ver Documento](./docs/manual/screenshots/0612_movimiento_3.png)
![Boleta o Factura siendo visualizada](./docs/manual/screenshots/0612_movimiento_4.png)
![Editar o Eliminar Movimiento](./docs/manual/screenshots/0612_movimiento_5.png)

</details>

De esta forma, ingresando la información tendremos un libro de control financiero fácil de ver y de filtrar por unidad, por grupo o incluyendolo todo, con los comprobantes a mano para poder hacer facilmente las rendiciones.

![Flujo de Movimientos](./docs/manual/screenshots/0612_movimiento_6.png)

---

### 6.2. Rendiciones de Gastos

Las rendiciones consolidan el total gastado contra los fondos entregados, calculando automáticamente el saldo a reintegrar o reembolsar. Pero además sirven para poder entregar la información del estado de cuentas totales para las y los apoderados, y al distrito cuando es solicitado.

Para las rendiciones es necesario comprender la separación de unidades, si una unidad tiene gastos e ingresos esos datos no van a ser incluidos en el **calculo del balance anual** ya que ese botón es para los gastos de grupo, por lo que no se pueden incluir los gastos e ingresos de unidad. Para rendir cuentas anuales al Distrito o a los y las apoderadas el grupo debe consolidar todo (los movimientos generales del grupo más los de todas sus unidades). Esto es intencional para mantener las cuentas de las unidades separadas de las del grupo, por lo que debes considerar que los ingresos y egresos de unidad son eso de las unidades y si la unidad quiere entregar fondos al grupo debes generar ese movimiento dentro de la aplicación, es decir, un movimiento de egreso desde la unidad indicando que se traspasa de la unidad al grupo y otro movimiento de ingreso para ingresarlas al grupo.

Para generar una rendición vamos a hacer clic en el botón **➕ Nueva Rendición** y completaremos los datos en el formulario: 

- primero el nombre de quien rinde el **Responsable**, la aplicación normalmente pondra ahí el nombre del usuario que presiono el botón pero se puede editar;
- el **Cargo** donde la aplicación pondra el rol (guiadora, dirigente, apoderado, presidente, secretaria, etc);
- la **Fecha Reporte**;
- el **Motivo / Actividad** de la rención, es decir, una explicación de por qué se esta generando esta rendición, por ejemplo, visita de evaluación de lugar de campamento.
- la **Unidad** que esta generando esta rendición, este campo es clave para hacer el balance anual, si seleccionamos una unidad se basara en los datos ingresados para esa unidad, si seleccionamos grupo utilizara los datos ingresados al grupo.
- los **Movimientos a Rendir** es el espacio donde seleccionamos los gastos e ingresos que aparecen en el **[Libro de Control Financiero](#612-registrar-movimiento)** y que serán los gastos e ingresos que se rendiran, entregandonos si hay un saldo a devolver o un saldo a reembolsar al que esta rindiendo.
- más abajo tenemos los **montos totales** que se explican en si mismos, sólo aclarar que el primer cuadro **MONTO A RENDIR $** esta destinado al balance del año para mostrar a apoderadas, apoderados o al distrito.
- y al final del formulario los **Datos para Reembolso (Si aplica)** en caso que sea necesario reembolsar a la persona que esta haciendo la rendición. 

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

![Nueva Rendición](./docs/manual/screenshots/062_rendiciones_nueva.png)
![Formulario de rendición](./docs/manual/screenshots/062_rendiciones_formulario.png)
![Vista de Rendiciones](./docs/manual/screenshots/062_rendiciones_cuentas.png)
![Comprobante de Rendición](./docs/manual/screenshots/062_rendiciones_comprobante.png)

</details>

---

- **Fotografía de Boletas**: Desde la Aplicación, los dirigentes pueden usar la cámara de su celular para capturar el comprobante al momento de la compra en el supermercado o ferretería.
- **Figura "Vale Por"**: Para gastos de movilización local en transporte público o compras en ferias donde no se emite boleta formal, se utiliza la opción de *Vale Por*, especificando el concepto, monto y responsable que rinde.
- **Impresión de Planilla de Rendición**: Genera un documento con la misma disposición exigida por los auditores de distrito y la oficina nacional.

---

### 6.3. Gestión de Recaudaciones (Cuotas, Rifas y Campamentos)
- **Creación de Cobros**: El tesorero crea un evento recaudatorio indicando título, monto sugerido o fijo, fecha de inicio y fecha tope de pago.
- **Asignación**: Se define si aplica a todo el grupo o a unidades específicas. Solo aparecen los beneficiarios activos.
- **Descuentos Justificados**: Es posible aplicar descuentos (por ejemplo, beneficio de hermanos o becas socioeconómicas). **El sistema exige registrar el motivo del descuento** para asegurar la transparencia contable en asambleas.
- **Flujo de Pago por Apoderados**:
  1. El apoderado ingresa a `/panel/tesoreria/recaudaciones` desde su celular.
  2. Sube la fotografía o comprobante PDF de su transferencia bancaria.
  3. El tesorero revisa el comprobante en su bandeja de entrada:
     - Si es correcto, presiona **"Aprobar"** y el saldo del beneficiario se actualiza en verde.
     - Si hay inconsistencias, presiona **"Rechazar"** y **escribe obligatoriamente el motivo** (ej: *"El monto transferido ($15.000) no coincide con la cuota fijada ($20.000)"*).
  4. El apoderado recibe una notificación inmediata para corregir y reenviar su comprobante.

<details>
<summary><strong>Ver Imagen de Referencia</strong></summary>

Primero debemos crear la recaudación.

![Nueva Recaudación](./docs/manual/screenshots/063_recaudacion_nueva.png)

Ingresamos los datos solicitados para crear la recaudación

![Crear Recaudación](./docs/manual/screenshots/063_recaudacion_crear.png)

Así se vera una recaudación activa, toda apoderada y apoderado podrá enviar un comprobante, presionando el botón **✉️ Enviar comprobante**

![Gestionar Recaudaciones](./docs/manual/screenshots/063_recaudacion_gestion.png)

Para enviar el comprobante el o la apoderada debe buscar y seleccionar a la persona que esta pagando la recaudación, luego indicar el monto y la fecha **DEL COMPROBANTE**, adjuntar el comprobante y presionar el botón **ENVIAR COMPROBANTE**

![Enviar comprobantes](./docs/manual/screenshots/063_recaudacion_enviar_comprobante.png)

Cada comprobante debe ser validado por el o la tesorera, veremos la notificación **⚠️ XX comprobante por validar** para validar, hacemos clic en el botón **🔎 Ver Detalle**

![Validar comprobantes](./docs/manual/screenshots/063_recaudacion_validar.png)

Luego la o el tesorero pueden aprobar o rechazar la evidencia de transferencia o pago, una notificación comunicará al usuario el estado de su comprobante.

![Aprobar o rechazar comprobates](./docs/manual/screenshots/063_recaudacion_aprobar_rechazar.png)

Si decidimos rechazar debemos dejar indicado un motivo, por ejemplo, comprobante adjunto no corresponde, o monto en comprobante incompleto, etc. para ello al presionar rechazar se abrira una ventana que le preguntará el motivo.

![Indicar el motivo del rechazo](./docs/manual/screenshots/063_recaudacion_motivo_rechazo.png)

Ahora si el usuario tiene algún descuento, por ejemplo, por haber participado en alguna actividad economica y la repartición le entrego un monto, o por tener alguna beca o premio, etc podemos colocar el monto del descuento en la recaudación.

![Aplicar descuentos](./docs/manual/screenshots/063_recaudacion_dcto.png)

</details>

---

### 6.4. Fondos Específicos de Unidad y Coherencia Grupal
- Aunque las unidades recauden fondos propios para sus proyectos (ej. venta de completos de la Tropa para su campamento de verano), **todos los dineros se registran contablemente en el libro general del grupo**.
- El sistema permite filtrar por unidad para conocer su saldo disponible real, manteniendo la cuenta bancaria comunitaria en regla y previniendo desórdenes financieros.

---

## 7. Ciclo de Programa de Unidad (El Núcleo Pedagógico)

El ciclo de programa es la herramienta que materializa el Método Scout en las unidades, estructurando períodos de 3 a 6 meses a través de 5 fases progresivas.

```mermaid
flowchart LR
    F1["1. Diagnóstico y Énfasis"] --> F2["2. Propuestas y Lluvia de Ideas"]
    F2 --> F3["3. Juego Democrático (Votación)"]
    F3 --> F4["4. Calendarización y Vinculación"]
    F4 --> F5["5. Evaluación y Radar de Progresión"]
    F5 -.->|Nuevo Ciclo| F1
```

Dentro del ciclo, hay 3 pestañas que se explican práctimente por si solas, la primera es el ciclo de la unidad del dirigente o guiadora, el momento y la fase en la que se encuentran del **CICLO ACTIVO**, la segunda pestaña es el **HISTORIAL** de ciclos, donde podemos revisar los ciclos anteriores de la unidad para ver en que estaba la unidad antes de este momento, y la última pestaña es donde podemos ver en que se encuentra el ciclo de las **OTRAS UNIDADES** de nuestro grupo.

la segunda y tercera pestaña sólo nos permiten visualizar y no interactuar con esos ciclos, por supuesto que podemos hacer acciones como copiar y pegar o ver detalles de actividades, pero nada profundo porque no podemos intervenir en ciclos completados o de otras unidades.

**¡¡IMPORTANTE!!** no se puede volver atras en una fase del ciclo, si nos falto incorporar algo debemos eliminar el ciclo y volverlo a crear, esto porque no queremos que lo que este consolidado sea alterado posteriormente.

### 7.1. Fase 1: Diagnóstico y Énfasis

![Gestor del Ciclo de Programa](./docs/manual/screenshots/07_ciclo_nuevo.png)

*Figura 7.1: Vista del ciclo de programa de unidad y navegación entre sus fases pedagógicas.*

- La jefatura de unidad y los jóvenes analizan la realidad de la rama.
- Se define un **Lema o Énfasis del Ciclo** (ej: *"Guardianes de la Naturaleza"* o *"Forjando la Autonomía"*), una fecha de inicio y una fecha de término.
- Se cargan los objetivos de desarrollo que se priorizarán durante el período.

### 7.2. Fase 2: Lluvia de Ideas y Propuestas Juveniles
- Los jóvenes proponen actividades, juegos, proyectos y excursiones que sueñan realizar.
- Cada propuesta puede redactarse libremente o seleccionarse desde el banco de actividades de la plataforma.

### 7.3. Fase 3: Juego Democrático y Votación
- El dirigente configura las reglas de votación según la rama (por ejemplo, cada patrulla tiene 5 votos ponderados, o votación individual en Manada).
- Los beneficiarios votan democráticamente sus actividades favoritas directamente en la aplicación.
- Las actividades más votadas pasan automáticamente a la nómina de preselección.

### 7.4. Fase 4: Calendarización, Vinculación y Flexibilidad
- **El Calendario Visual**: Las actividades seleccionadas se distribuyen en los sábados del ciclo, asignando horarios y responsables.
- **Códigos de Color**: El calendario distingue con claridad actividades propias de unidad y **actividades grupales o distritales** programadas mediante actas (ej: Aniversario del Grupo o San Jorge).
- **Regla de Avance Sin Retorno**:
  > [!CAUTION]
  > Una vez que se confirma el avance entre fases del ciclo, el sistema consolida la etapa. Asegúrate de tener todas las actividades cargadas y acordadas antes de pasar a la fase siguiente.
- **Flexibilidad ante Imprevistos**: Si un sábado llueve o surge un evento imprevisto, el dirigente puede reorganizar actividades en el calendario o incorporar compromisos aprobados en actas de consejo de unidad sin romper la estructura pedagógica.

---






## 8. Banco de Actividades, Técnicas y Recursos (Blog Educativo)

![Banco de Recursos y Blog](./docs/manual/screenshots/08_banco_actividades_blog.png)
*Figura 8.1: Repositorio público e interoperable de actividades scouts.*

El blog no es solo un portal de noticias, sino un banco de recursos pedagógicos para planificar el programa de sábado a sábado.

### 8.1. Creación de Contenidos y Taxonomías

![Formulario de Creación de Actividades](./docs/manual/screenshots/08_creador_actividades_formulario.png)
*Figura 8.2: Editor de actividades con selección multi-categoría y objetivos educativos.*

- **Categorías Estructuradas**:
  - *Actividades*: Dinámicas, Juegos, Juegos Nocturnos, Talleres.
  - *Técnicas*: Cabuyería, Campismo, Primeros Auxilios, Cocina, Pionerismo, Claves y Pistas, Animación.
  - *Historia y Marco Simbólico*: Historia Scout, Historias Scouts, Biografías.
- **Metadatos Técnicos Obligatorios**:
  - Unidad objetivo (Manada, Compañía, Tropa, Avanzada, Clan).
  - Áreas de desarrollo prioritarias.
  - Duración estimada (ej: 20 minutos) y cantidad recomendada de participantes.
  - Lugares aptos (Interior/Exterior, Campo Abierto, Salón, etc.).
  - Lista de materiales requeridos.
  - Variaciones y recomendaciones metodológicas de seguridad.

### 8.2. Metadatos Educativos y Fichas en PDF
- **Objetivos Educativos Oficiales**: Toda actividad debe vincularse con los objetivos del catálogo oficial de la progresión y detallar el campo: **"¿Cómo se cumple en esta actividad?"**.
- **Generación de Ficha Técnica PDF**:
  - Genera un documento PDF oficial con el logo institucional del grupo estampado en el encabezado.
  - Cuenta con un selector interactivo por Rama y Área de desarrollo, garantizando que el PDF descargado solo incluya los objetivos pertinentes al momento formativo.

### 8.3. Interoperabilidad (Compartir entre Grupos y Distritos)
- Cada actividad publicada cuenta con un botón **"Compartir Ficha"**.
- Permite transferir la actividad completa (título, descripción, HTML, objetivos, materiales y tiempos) a otro grupo o distrito mediante:
  1. Enlace directo de importación remota.
  2. Paquete de datos en formato JSON estructurado.
- El sistema normaliza automáticamente objetivos, categorías y etiquetas al importarse en la plataforma receptora.

---

## 9. Libro de Mowha / Tally y Bitácoras Juveniles

![Libro de Mowha / Tally](./docs/manual/screenshots/07_libro_mowha_tally.png)
*Figura 7.1: Bitácora de tradiciones y registros de patrulla con privacidad de rama.*

El *Tally* es la bitácora viva donde las patrullas, seisenas y equipos plasman sus anécdotas, crónicas de campamento, fotografías y tradiciones.

- **Creación por Beneficiarios**: Los jóvenes pueden redactar crónicas desde sus dispositivos, agregando imágenes tomadas durante las actividades.
- **Privacidad y Mística Juvenil**:
  - Una entrada puede marcarse como **Privada de Unidad**: en este caso, queda visible solo para los integrantes de la rama y oculta para los dirigentes regulares, fomentando la intimidad de patrulla.
  - **Supervisión de Protección**: Para salvaguardar la seguridad de los menores, los administradores maestros siempre tienen capacidad de auditoría sobre el contenido global.

---

## 8. Banco de Actividades, Técnicas y Recursos (Blog Educativo)

![Banco de Recursos y Blog](./docs/manual/screenshots/08_banco_actividades_blog.png)
*Figura 8.1: Repositorio público e interoperable de actividades scouts.*

El blog no es solo un portal de noticias, sino un banco de recursos pedagógicos para planificar el programa de sábado a sábado.

### 8.1. Creación de Contenidos y Taxonomías

![Formulario de Creación de Actividades](./docs/manual/screenshots/08_creador_actividades_formulario.png)
*Figura 8.2: Editor de actividades con selección multi-categoría y objetivos educativos.*

- **Categorías Estructuradas**:
  - *Actividades*: Dinámicas, Juegos, Juegos Nocturnos, Talleres.
  - *Técnicas*: Cabuyería, Campismo, Primeros Auxilios, Cocina, Pionerismo, Claves y Pistas, Animación.
  - *Historia y Marco Simbólico*: Historia Scout, Historias Scouts, Biografías.
- **Metadatos Técnicos Obligatorios**:
  - Unidad objetivo (Manada, Compañía, Tropa, Avanzada, Clan).
  - Áreas de desarrollo prioritarias.
  - Duración estimada (ej: 20 minutos) y cantidad recomendada de participantes.
  - Lugares aptos (Interior/Exterior, Campo Abierto, Salón, etc.).
  - Lista de materiales requeridos.
  - Variaciones y recomendaciones metodológicas de seguridad.

### 8.2. Metadatos Educativos y Fichas en PDF
- **Objetivos Educativos Oficiales**: Toda actividad debe vincularse con los objetivos del catálogo oficial de la progresión y detallar el campo: **"¿Cómo se cumple en esta actividad?"**.
- **Generación de Ficha Técnica PDF**:
  - Genera un documento PDF oficial con el logo institucional del grupo estampado en el encabezado.
  - Cuenta con un selector interactivo por Rama y Área de desarrollo, garantizando que el PDF descargado solo incluya los objetivos pertinentes al momento formativo.

### 8.3. Interoperabilidad (Compartir entre Grupos y Distritos)
- Cada actividad publicada cuenta con un botón **"Compartir Ficha"**.
- Permite transferir la actividad completa (título, descripción, HTML, objetivos, materiales y tiempos) a otro grupo o distrito mediante:
  1. Enlace directo de importación remota.
  2. Paquete de datos en formato JSON estructurado.
- El sistema normaliza automáticamente objetivos, categorías y etiquetas al importarse en la plataforma receptora.

---

## 10. Evaluación, Progresión Personal y Especialidades

### 10.1. Evaluación Cualitativa Juvenil de Actividades
- Al finalizar una reunión de sábado, **los beneficiarios evalúan la actividad jugada** (no los adultos).
- A través de botones simples (*"Me gustó"* / *"No me gustó"* / Comentarios libres), el equipo dirigente recibe retroalimentación real sobre el impacto y diversión de su programa.

### 10.2. Autoevaluación de Objetivos Educativos (Escala 1 al 8)

![Seguimiento de Progresión](./docs/manual/screenshots/10_progresion_evaluacion.png)
*Figura 10.1: Panel de progresión personal y desafíos educativos.*

- Periódicamente, cada joven ingresa a su perfil de progresión y evalúa sus desafíos educativos en una **escala cuantitativa del 1 al 8**:
  - `1 - 2`: Desafío no iniciado o en fase de descubrimiento.
  - `3 - 4`: Desafío en práctica inicial.
  - `5 - 6`: Conducta consolidada y demostrada habitualmente en la patrulla.
  - `7 - 8`: Maestría y capacidad de enseñar o inspirar a otros compañeros.

### 10.3. Cierre de Ciclo y Radar Comparativo (Joven, Dirigente, Apoderado)
Al finalizar el ciclo, la plataforma genera un gráfico tipo radar sobre las 6 áreas de desarrollo (*Corporalidad, Creatividad, Carácter, Afectividad, Sociabilidad y Espiritualidad*) comparando 3 miradas:
1. **La autopercepción del joven**: Su propia autoevaluación.
2. **La mirada pedagógica del dirigente**: Calificación asignada por el equipo de unidad.
3. **La percepción familiar**: Evaluación completada por el apoderado desde el hogar.

Esta comparativa triangular permite una conversación rica y constructiva en el consejo de unidad al momento de planificar el siguiente ciclo. Al cerrar oficialmente el ciclo, los datos se archivan en el historial histórico y la unidad queda lista para un nuevo diagnóstico.

### 10.4. Ceremonias e Hitos de Progresión
- Registro formal de investiduras de etapas (ej. *Cernícalo, Halcón, Cóndor* en Tropa o *Pista, Senda, Rumbo* en Manada) y entrega de Promesas Scouts.
- Se registra la fecha exacta, lugar del campamento, dirigentes presentes, testigos de patrulla y la fotografía oficial de la ceremonia.

### 10.5. Módulo de Especialidades en 4 Fases Metodológicas

![Módulo de Especialidades](./docs/manual/screenshots/10_especialidades_4fases.png)
*Figura 10.2: Las 4 fases metodológicas de una especialidad (Sondeo, Exploración, Planificación, Ejecución).*

El sistema acompaña al scout en el desarrollo de sus especialidades vocacionales mediante sus 4 etapas reglamentarias:
1. **Sondeo**: El participante elige un tema de interés (ej: Astronomía, Primeros Auxilios, Cocina, Fotografía).
2. **Exploración**: Se asigna un **Monitor de Especialidad** (dirigente del grupo o profesional externo de la comunidad) y se pactan los objetivos a cumplir.
3. **Planificación**: Se diseñan tareas concretas con plazos definidos y vinculación con las actividades de campamento.
4. **Ejecución**: El beneficiario demuestra prácticamente sus conocimientos ante su unidad o comunidad y el monitor aprueba la entrega de la insignia.

---

## 11. Inventario y Custodia de Materiales

![Gestión de Inventario](./docs/manual/screenshots/06_inventario_materiales.png)
*Figura 6.1: Inventario institucional, estado de conservación y custodia por unidad.*

Permite llevar el inventario físico del grupo sin perder rastro de los equipos de campamento:
- **Ficha de Artículo**: Nombre, categoría (Cocina, Campamento, Herramientas, Transmisiones, Sanidad), cantidad total, modelo y número de serie.
- **Estado de Conservación**: Clasificado en *Excelente*, *Bueno*, *En Reparación* o *Dado de Baja*.
- **Garantías y Procedencia**: Registro de factura de compra, fecha de vencimiento de garantía o nombre del donante.
- **Responsable de Custodia**: Dirigente o miembro del equipo asignado como guardalmacén del ítem.

---

## 12. Seguro Scout de Accidentes (AGSCh / MAPFRE)

Ante cualquier lesión ocurrida durante una actividad oficial scout, el sistema guía al dirigente en un flujo automatizado para no perder la cobertura de la póliza nacional:
- **Plazo Fatal**: La notificación a la Asociación Nacional debe realizarse dentro de un **plazo máximo de 8 días hábiles** desde ocurrido el siniestro.
- **Asistente en 4 Pasos**:
  1. Identificación del accidentado, fecha, hora y lugar geográfico del hecho.
  2. Relato circunstanciado del accidente y registro de testigos presenciales.
  3. Constatación de atención médica, centro asistencial, diagnóstico y médico tratante.
  4. Firma digital del dirigente responsable en pantalla.
- **Documentos Generados**: El sistema emite automáticamente el Formulario Oficial de Declaración de Accidentes de MAPFRE y la constancia de notificación institucional listos para ser enviados al correo oficial de seguros de la AGSCh.

---

## 13. Planificación y Organización de Campamentos

## 14. Panel de Administración del Sitio (`/administracion`)

![Panel de Administración CMS](./docs/manual/screenshots/12_panel_administracion_cms.png)
*Figura 12.1: Panel de administración para páginas fijas, menús y configuración distrital.*

Acceso exclusivo para el Administrador de la plataforma (`rol_id = 1`) para personalizar la presencia digital del grupo o distrito:

- **Header y Marca**: Subida del logotipo institucional en SVG o PNG, personalización de colores de la barra de navegación y botones de acceso.
- **Páginas de Contenido Fijo**: Editor enriquecido para actualizar *¿Quiénes Somos?*, *Misión y Visión*, *Ley y Promesa*, *Método Scout* e información de la institución patrocinante.
- **Menú de Navegación**: Administrador de enlaces para agregar botones, organizar submenús desplegables y restringir accesos según roles.
- **Identidad de Unidades**: Personalización de banderas, pañolines, lemas, colores institucionales y configuración de ramas independientes (ej: segunda Tropa o Manada).
- **SEO y Redes Sociales**: Configuración de meta-etiquetas para Google y enlaces directos a Instagram, Facebook, TikTok y canal de YouTube del grupo.

---

*¡Buena Caza, Buena Ruta y Siempre Listos para Servir!* ⚜️
