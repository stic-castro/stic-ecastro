# STIC — Sitio web institucional

Proyecto Next.js + TypeScript para el sitio institucional de STIC (Sacaba, Cochabamba, Bolivia). Incluye sitio público bilingüe, temas claro/oscuro, catálogo visual, formularios comerciales, panel privado y estructura PostgreSQL/Supabase.

## 1. Requisitos

- Node.js 20.9 o superior (recomendado Node 22 LTS).
- npm.
- Proyecto Supabase para habilitar autenticación, solicitudes y administración.

## 2. Instalación local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abrir `http://localhost:3000/es`.

El sitio público y su contenido editorial funcionan sin credenciales de Supabase. Sin embargo, el formulario no guardará solicitudes y el panel administrativo no podrá autenticar usuarios hasta configurar Supabase.

## 3. Configurar Supabase

1. Crear un proyecto en Supabase.
2. Copiar la URL del proyecto y la clave pública/anon al archivo `.env.local`.
3. Copiar la clave `service_role` únicamente en `SUPABASE_SERVICE_ROLE_KEY`. Nunca colocarla en variables `NEXT_PUBLIC_`.
4. Ejecutar `drizzle/0001_initial_schema.sql` desde el SQL Editor de Supabase.
5. Crear un usuario desde Authentication → Users.
6. Activar ese usuario como administrador desde SQL Editor:

```sql
update public.profiles
set role = 'admin', is_active = true
where id = (select id from auth.users where email = 'CORREO_DEL_ADMIN');
```

7. Crear/configurar el bucket privado `inquiry-files` (la migración intenta crearlo). El formulario sube los adjuntos desde el servidor y guarda la ruta en `inquiries`.
8. Iniciar sesión en `/admin/login`.

La tabla `profiles` crea un perfil inactivo por defecto para cada usuario nuevo. Un administrador debe activar y asignar el rol de cada cuenta.

## 4. Diseño y experiencia premium

La interfaz pública fue rediseñada con una dirección visual industrial minimalista: fotografía a gran escala, paleta derivada del logotipo STIC, tipografía de alto contraste, navegación sticky, transiciones entre rutas, animaciones de entrada al desplazarse, microinteracciones en tarjetas y enlaces, y adaptación a `prefers-reduced-motion`. La referencia es el nivel de acabado de marcas industriales internacionales; no se replica la identidad ni el contenido de Toyota.

La ruta raíz `/` redirige a `/es` para evitar el 404 al abrir `http://localhost:3000/`.

## 5. Funcionalidades incluidas

- Rutas `/es` y `/en` con `next-intl`.
- Selector de idioma y tema.
- Landing institucional y páginas Nosotros, Servicios, Productos, Proyectos, Coaprendizaje y Contacto.
- Galería con fotografías reales entregadas por STIC.
- Formulario de cotización con validación, honeypot y adjunto opcional JPG/PNG/WEBP/PDF hasta 8 MB.
- API de recepción de solicitudes y almacenamiento privado con Supabase.
- Autenticación Supabase y verificación de rol para el panel.
- Dashboard y módulos de servicios, productos, proyectos y solicitudes.
- Alta de borradores, edición de título, publicación/despublicación, eliminación y avance de estado de solicitudes.
- Esquema SQL con entidades, traducciones, notas, medios, ajustes, relaciones, índices y políticas RLS.
- Sitemap y robots.

## 6. Datos institucionales cargados

- STIC, inicio de actividades: 2010.
- Ubicación: Sacaba, Cochabamba, Bolivia.
- WhatsApp: 62642431 (enlaces con prefijo internacional +591).
- Facebook: https://www.facebook.com/people/STIC/100085433059639/
- Instagram: https://www.instagram.com/stic.ecastro/
- TikTok: https://www.tiktok.com/@stic_industries
- Empresas mencionadas: Copelme, Coronilla, Protex, Tortitacos y Topdrinks.
- Reconocimiento: ganador Programa SuperStar Bolivia 2026, categoría Triple Impacto.

No se inventó un correo electrónico corporativo, dirección postal exacta, precios, compatibilidades automotrices, certificaciones ni testimonios.

## 7. Estructura de fotografías

Las imágenes originales se copiaron a `public/images/` y se renombraron de forma descriptiva. Consulta `docs/GUIA_FOTOGRAFIAS.md` para el inventario y los nombres recomendados para nuevas fotografías. La hoja `docs/preview-fotografias.jpg` muestra visualmente los recursos ya integrados.

## 8. Antes de producción

- Configurar `NEXT_PUBLIC_SITE_URL` con el dominio real.
- Conectar Supabase y probar autenticación, políticas RLS, Storage y formularios.
- Añadir rate limiting en el borde/API (por ejemplo, Vercel Firewall o un proveedor de rate limiting) antes de publicar formularios abiertos.
- Configurar notificaciones por correo con un proveedor (Resend u otro) si STIC proporciona una dirección receptora y credenciales.
- Revisar textos legales, aviso de privacidad y consentimiento de datos con asesoría local.
- Incorporar correos corporativos, dirección exacta, fotografías adicionales y cualquier certificación únicamente después de validarlos.
- Ejecutar `npm run typecheck`, `npm run lint` y `npm run build` antes del despliegue.

## 9. Despliegue

Preparado para Vercel. Importar el repositorio, configurar las variables de entorno de `.env.example`, ejecutar el build y asociar el dominio corporativo cuando esté disponible.

> Este paquete es el código fuente preparado para configurar y desplegar. No se ha creado un proyecto Supabase ni se ha publicado el sitio en internet porque no se proporcionaron credenciales ni acceso al dominio.
