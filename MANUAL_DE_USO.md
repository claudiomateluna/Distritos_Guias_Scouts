# Manual de Uso Oficial de la Plataforma Web ⚜️
### Sistema de Gestión Integral y Pedagógica para Grupos y Distritos de Guías y Scouts

Este manual detalla paso a paso el funcionamiento técnico y pedagógico de la plataforma, integrando todas las directrices, metodologías y recomendaciones explicadas en la capacitación oficial de la jefatura.

---

## 🧭 Tabla de Contenidos

0. [Configuración Inicial](#0-configuración-inicial)
1. [Arquitectura General y Acceso a la Plataforma](#1-arquitectura-general-y-acceso-a-la-plataforma)
   - [1.1. Instalación PWA (iOS y Android)](#11-instalación-pwa-ios-y-android)
   - [1.2. Notificaciones Push](#12-notificaciones-push)
   - [1.3. Modelo de Seguridad y Credenciales](#13-modelo-de-seguridad-y-credenciales)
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

Una vez dentro de la extensión (`/setup`) veremos la siguiente pantalla de configuración.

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

### 0.2. Primer Ingreso en la aplicación

Una vez completados los pasos de configuración de la aplicación ya podremos iniciar sesión ingresando en la URL con la extensión `/login` o directamente haciendo clic en el botón **`ACCEDER`**

![Iniciar Sesión por Primera Vez](./docs/manual/screenshots/00_login.png)
*Figura 0.2.1: Iniciar Sesión por Primera Vez.*

Ingresaremos con el **R.U.T.** y la **CONTRASEÑA** que configuramos en el *paso 3* de la configuración de la aplicación.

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
*Figura 1.2: Acceso protegido al portal mediante R.U.N. y contraseña cifrada.*

- **Política de Recuperación**: Por estrictas normas de protección de datos de menores de edad, **no existe botón de reseteo automático anónimo**. 
- Si un apoderado o dirigente pierde su contraseña, debe solicitar el restablecimiento a la directiva o administrador del grupo, quien validará su identidad y emitirá un enlace temporal seguro desde `/panel/usuarios`.

---

## 2. Gestión de Miembros, Fichas Médicas y Autorizaciones

### 2.1. El Asistente de Registro y Ficha Familiar (18 Pasos)

![Asistente de Registro](./docs/manual/screenshots/02_asistente_registro.png)
*Figura 2.1: Asistente guiado de registro familiar con validación de RUT y datos de contacto.*

El registro inicial de un beneficiario se realiza a través de un asistente guiado de 18 pasos diseñado para garantizar exhaustividad sin fatiga:
1. **Datos Básicos del Pupilo**: Nombres, apellidos, RUT chileno (con validación automática de dígito verificador), fecha de nacimiento y género.
2. **Ubicación y Vivienda**: Dirección, comuna y región de residencia.
3. **Escolaridad**: Establecimiento educativo y nivel escolar en curso.
4. **Vínculo Familiar y Apoderados**: Identificación de madre, padre o tutor legal, teléfonos de contacto permanente y correo electrónico.

### 2.2. Importancia de la Información Médica y Alertas Visuales

![Ficha Médica y Alertas](./docs/manual/screenshots/02_ficha_medica_alertas.png)
*Figura 2.2: Ficha médica del participante y visor de antecedentes clínicos prioritarios.*

- **Peso y Estatura**: Es un requisito enfático del equipo de salud. **El peso y la estatura son obligatorios para calcular dosis pediátricas exactas** si un beneficiario debe ser atendido de urgencia en campamento.
- **Alergias e Intolerancias**: Registro específico diferenciando alergias alimentarias (ej. maní, mariscos, huevo), medicamentosas (ej. penicilina, AINEs) e intolerancias (celiaquía, lactosa), con campo de texto libre para detallar protocolos de emergencia.
- **Enfermedades Crónicas y Medicación Habitual**: Asma (y uso de inhaladores), diabetes, epilepsia, cardiopatías, indicando horarios y dosis.
- **Salud Mental y Necesidades de Apoyo**: Diagnósticos médicos, dificultades sensoriales o necesidades de contención emocional, permitiendo al equipo dirigente anticipar adaptaciones pedagógicas con empatía y confidencialidad.
- **Alertas Visuales en Nómina**: En la vista de unidad de los dirigentes, los miembros con condiciones críticas muestran un **distintivo médico rojo** que despliega su protocolo de emergencia en un toque.

### 2.3. Autorizaciones Legales y Firma Digital en Pantalla
- **Vinculación con Actividades**: Cuando un dirigente programa una salida o campamento, se genera automáticamente la solicitud de autorización legal para todos los miembros convocados.
- **Pre-llenado de Textos Legales**: La plataforma inserta automáticamente el nombre completo del apoderado, su RUT, el nombre del beneficiario, destino de la actividad, fechas y jefatura a cargo.
- **Firma Táctil**: El apoderado firma directamente con el dedo o lápiz táctil en el recuadro digital. El sistema aplica un algoritmo de auto-recorte transparente para estampar la firma sobre el documento legal.
- **Semáforo de Cumplimiento**: En el panel del dirigente, las autorizaciones se ordenan en tiempo real:
  - 🔴 **Rojo**: Autorización pendiente de firma.
  - 🟢 **Verde**: Autorizada y firmada.
  - 📄 **Descarga en PDF**: Permite generar un archivo consolidado con todas las autorizaciones listas para presentar ante la Dirección de Distrito o inspecciones en transporte.

### 2.4. Modo Offline: Herramienta "Preparar Campamento"
> [!IMPORTANT]
> En la mayoría de los campamentos scouts la señal móvil es precaria o nula. No dependas de la conexión a internet en terreno.

- Antes de salir de la ciudad, el dirigente a cargo ingresa a `/panel/ficha` y pulsa **"Preparar Campamento"**.
- El sistema descarga de forma segura al almacenamiento local del navegador (`IndexedDB`) las fichas médicas completas, contactos telefónicos de apoderados y autorizaciones vigentes de toda su unidad.
- Durante el campamento, la PWA funciona **100% offline**: permite consultar alergias, teléfonos y registrar asistencias. Al recuperar cobertura, los datos se sincronizan solos con el servidor central.

---

## 3. Nómina de Unidad y Contacto en Terreno

![Nómina de Unidad y Contacto](./docs/manual/screenshots/03_nomina_unidad_contacto.png)
*Figura 3.1: Nómina de miembros de la unidad con estado activo/inactivo y teléfonos directos.*

### 3.1. Nómina Activa vs. Miembros Inactivos
- Cuando un niño, niña o joven deja de asistir al grupo, **nunca se debe eliminar su perfil**.
- El dirigente marca al participante como **"Inactivo"**. Esto:
  1. Oculta al beneficiario de las listas de asistencia diaria y recaudaciones activas.
  2. Preserva intacto todo su historial de progresión, etapas alcanzadas, especialidades y actas pasadas.
  3. Permite reactivarlo inmediatamente si regresa en futuros años.

### 3.2. Asignación Multi-Unidad para Dirigentes
- Si un adulto voluntario apoya en más de una rama (por ejemplo, es dirigente de Manada pero apoya técnicamente en la Tropa):
  - Desde su perfil o en el selector superior de `/panel/unidad`, puede alternar entre sus unidades asignadas.
  - La interfaz adapta instantáneamente nóminas, asistencia, etapas de progresión y objetivos educativos a la rama activa.

### 3.3. Botón de Llamada Rápida de Emergencia
- En la lista de participantes de la unidad, cada fila incluye un ícono de teléfono directo al lado del nombre del apoderado.
- Al tocar el botón desde un smartphone, se abre el marcador del teléfono listo para llamar sin tener que copiar ni memorizar números en situaciones de estrés.

---

## 4. Sistema de Actas y Gobernanza

![Gestión de Actas y Acuerdos](./docs/manual/screenshots/04_actas_gobernanza.png)
*Figura 4.1: Panel de actas con estados de confidencialidad, puntos de tabla y acuerdos.*

El módulo de actas formaliza la toma de decisiones institucionales, consejos de unidad y comités de grupo, sustituyendo cuadernos de notas dispersos.

### 4.1. Tipos de Actas y Roles de Reunión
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

### 4.2. Los 4 Niveles de Confidencialidad

| Nivel | Quién puede verla | Cuándo utilizarla |
| :--- | :--- | :--- |
| **Pública** | Toda la comunidad del grupo y apoderados | Informativos generales, asambleas abiertas |
| **Pública Interna** *(Por defecto)* | Todos los dirigentes del grupo | Consejos de grupo de los sábados, coordinación de campamentos |
| **Restringida** | Únicamente los asistentes convocados en el acta | Consejos de unidad específicos, evaluaciones de equipo |
| **Confidencial** | Solo el creador y la Directiva del Grupo | Asuntos disciplinarios delicados, becas sociales, situaciones médicas privadas |

### 4.3. Estructura de Temas, Acuerdos y Firmas Electrónicas
- **Desglose de Temas**: Cada reunión se organiza por puntos de tabla. El sistema permite registrar el tiempo estimado versus tiempo real de discusión, resumen del debate y la conclusión aprobada.
- **Gestión de Acuerdos**: Cada tarea aprobada contiene un responsable individual, fecha límite y nivel de prioridad. Al guardarse, se notifica automáticamente al responsable en su panel.
- **Firma de Lectura y Aprobación**: Los asistentes reciben un aviso para firmar electrónicamente que leyeron el acta. El sistema estampa el registro con marca de tiempo inmutable.

---

## 5. Tesorería y Libro Financiero Digital

![Panel de Tesorería y Balance](./docs/manual/screenshots/05_tesoreria_general.png)
*Figura 5.1: Vista general de tesorería con balances y estados de cuenta.*

Diseñado para reemplazar planillas de Excel complejas por un sistema transparente, accesible y auditado bajo el manual de cuentas de la Asociación de Guías y Scouts de Chile.

### 5.1. Libro de Caja y los 6 Ítems Presupuestarios Oficiales

![Libro de Caja Digital](./docs/manual/screenshots/05_libro_caja_digital.png)
*Figura 5.2: Libro de caja estructurado en los 6 ítems oficiales AGSCh.*

Todos los movimientos se imputan estrictamente a uno de los 6 ítems oficiales:
1. **Administrativo**: Gastos de oficina, papelería, internet de sede, artículos de aseo.
2. **Operativo**: Cuotas anuales de registro distrital y nacional (AGSCh).
3. **Programa**: Insumos para actividades de sábado, pasajes de excursiones, arriendo de predios de campamento.
4. **Proyecto**: Fondos concursables, campañas económicas, venta de calendarios, bingos y rifas.
5. **Infraestructura**: Adquisición y mantención de carpas, toldos, herramientas de pionerismo y reparaciones de sede.
6. **Endeudamiento**: Amortización de deudas contraídas y préstamos internos transitorios.

### 5.2. Gestión de Recaudaciones (Cuotas, Rifas y Campamentos)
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

### 5.3. Rendiciones de Gastos, Captura de Boletas y "Vales Por"
- **Estructura Oficial AGSCh**: Las rendiciones consolidan el total gastado contra los fondos entregados, calculando automáticamente el saldo a reintegrar o reembolsar.
- **Fotografía de Boletas**: Desde la PWA, los dirigentes pueden usar la cámara de su celular para capturar el comprobante al momento de la compra en el supermercado o ferretería.
- **Figura "Vale Por"**: Para gastos de movilización local en transporte público o compras en ferias donde no se emite boleta formal, se utiliza la opción de *Vale Por*, especificando el concepto, monto y responsable que rinde.
- **Impresión de Planilla de Rendición**: Genera un documento con la misma disposición exigida por los auditores de distrito y la oficina nacional.

### 5.4. Fondos Específicos de Unidad y Coherencia Grupal
- Aunque las unidades recauden fondos propios para sus proyectos (ej. venta de completos de la Tropa para su campamento de verano), **todos los dineros se registran contablemente en el libro general del grupo**.
- El sistema permite filtrar por unidad para conocer su saldo disponible real, manteniendo la cuenta bancaria comunitaria en regla y previniendo desórdenes financieros.

---

## 6. Inventario y Custodia de Materiales

![Gestión de Inventario](./docs/manual/screenshots/06_inventario_materiales.png)
*Figura 6.1: Inventario institucional, estado de conservación y custodia por unidad.*

Permite llevar el inventario físico del grupo sin perder rastro de los equipos de campamento:
- **Ficha de Artículo**: Nombre, categoría (Cocina, Campamento, Herramientas, Transmisiones, Sanidad), cantidad total, modelo y número de serie.
- **Estado de Conservación**: Clasificado en *Excelente*, *Bueno*, *En Reparación* o *Dado de Baja*.
- **Garantías y Procedencia**: Registro de factura de compra, fecha de vencimiento de garantía o nombre del donante.
- **Responsable de Custodia**: Dirigente o miembro del equipo asignado como guardalmacén del ítem.

---

## 7. Libro de Mowha / Tally y Bitácoras Juveniles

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

## 9. Ciclo de Programa de Unidad (El Núcleo Pedagógico)

El ciclo de programa es la herramienta que materializa el Método Scout en las unidades, estructurando períodos de 2 a 3 meses a través de 4 fases progresivas.

```mermaid
flowchart LR
    F1["1. Diagnóstico y Énfasis"] --> F2["2. Propuestas y Lluvia de Ideas"]
    F2 --> F3["3. Juego Democrático (Votación)"]
    F3 --> F4["4. Calendarización y Vinculación"]
    F4 --> F5["5. Evaluación y Radar de Progresión"]
    F5 -.->|Nuevo Ciclo| F1
```

### 9.1. Fase 1: Diagnóstico y Énfasis

![Gestor del Ciclo de Programa](./docs/manual/screenshots/09_ciclo_programa_fases.png)
*Figura 9.1: Vista del ciclo de programa de unidad y navegación entre sus fases pedagógicas.*

- La jefatura de unidad y los jóvenes analizan la realidad de la rama.
- Se define un **Lema o Énfasis del Ciclo** (ej: *"Guardianes de la Naturaleza"* o *"Forjando la Autonomía"*), una fecha de inicio y una fecha de término.
- Se cargan los objetivos de desarrollo que se priorizarán durante el período.

### 9.2. Fase 2: Lluvia de Ideas y Propuestas Juveniles
- Los jóvenes proponen actividades, juegos, proyectos y excursiones que sueñan realizar.
- Cada propuesta puede redactarse libremente o seleccionarse desde el banco de actividades de la plataforma.

### 9.3. Fase 3: Juego Democrático y Votación
- El dirigente configura las reglas de votación según la rama (por ejemplo, cada patrulla tiene 5 votos ponderados, o votación individual en Manada).
- Los beneficiarios votan democráticamente sus actividades favoritas directamente en la aplicación.
- Las actividades más votadas pasan automáticamente a la nómina de preselección.

### 9.4. Fase 4: Calendarización, Vinculación y Flexibilidad
- **El Calendario Visual**: Las actividades seleccionadas se distribuyen en los sábados del ciclo, asignando horarios y responsables.
- **Códigos de Color**: El calendario distingue con claridad actividades propias de unidad y **actividades grupales o distritales** programadas mediante actas (ej: Aniversario del Grupo o San Jorge).
- **Regla de Avance Sin Retorno**:
  > [!CAUTION]
  > Una vez que se confirma el avance entre fases del ciclo, el sistema consolida la etapa. Asegúrate de tener todas las actividades cargadas y acordadas antes de pasar a la fase siguiente.
- **Flexibilidad ante Imprevistos**: Si un sábado llueve o surge un evento imprevisto, el dirigente puede reorganizar actividades en el calendario o incorporar compromisos aprobados en actas de consejo de unidad sin romper la estructura pedagógica.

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

## 11. Seguro Scout de Accidentes (AGSCh / MAPFRE)

Ante cualquier lesión ocurrida durante una actividad oficial scout, el sistema guía al dirigente en un flujo automatizado para no perder la cobertura de la póliza nacional:
- **Plazo Fatal**: La notificación a la Asociación Nacional debe realizarse dentro de un **plazo máximo de 8 días hábiles** desde ocurrido el siniestro.
- **Asistente en 4 Pasos**:
  1. Identificación del accidentado, fecha, hora y lugar geográfico del hecho.
  2. Relato circunstanciado del accidente y registro de testigos presenciales.
  3. Constatación de atención médica, centro asistencial, diagnóstico y médico tratante.
  4. Firma digital del dirigente responsable en pantalla.
- **Documentos Generados**: El sistema emite automáticamente el Formulario Oficial de Declaración de Accidentes de MAPFRE y la constancia de notificación institucional listos para ser enviados al correo oficial de seguros de la AGSCh.

---

## 12. Panel de Administración del Sitio (`/administracion`)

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
