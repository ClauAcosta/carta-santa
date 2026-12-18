# SPEC — La Correspondencia de Santa 🎅

Especificación técnica y funcional de **La Correspondencia de Santa** (`la-correspondencia-de-santa`), aplicación web navideña para enviar cartas al Polo Norte y recibir una postal oficial de respuesta de Santa Claus.

---

## 1. Objetivo

Brindar una experiencia interactiva, cálida y festiva para que niños y familias puedan redactar su carta a Santa Claus (indicando su nombre, ciudad y mensaje), enviarla al Polo Norte y recibir al instante una postal personalizada con sello oficial y certificación de un duende, además de consultar un muro con las cartas recientes enviadas por otros remitentes.

---

## 2. Stack técnico

- **Framework:** [Next.js 15](https://nextjs.org/) (`15.1.0`) con App Router y salida `standalone` para contenedores.
- **Lenguaje:** TypeScript (`^5.7.2`).
- **UI & React:** React `19` (`^19.0.0`) y `lucide-react` (`^1.16.0`) para iconografía.
- **Estilos:** Tailwind CSS (`^3.4.16`), PostCSS y estilos personalizados en `src/app/globals.css` (paleta navideña: `festive-red`, `festive-gold`, `festive-green`, `festive-cream`, efecto pergamino y nieve).
- **Backend / API:** Route Handlers de Next.js (`src/app/api/carta/route.ts`).
- **Contenerización y despliegue:** Docker multi-etapa (`node:20-alpine`) listo para **Google Cloud Run** en el puerto `8080`.

---

## 3. Funcionalidades

La interfaz se organiza en un layout de dos paneles (`src/app/page.tsx`): el formulario a la izquierda y el buzón postal con pestañas a la derecha.

### 3.1. Formulario de carta (`src/components/FormularioCarta.tsx`)
- Campos obligatorios:
  - **Tu nombre** (`maxLength: 80`).
  - **Tu ciudad** (`maxLength: 80`).
  - **Tu carta para Santa** (`maxLength: 500`), con contador de caracteres en tiempo real.
- **Sugerencias rápidas:** 4 chips interactivos que permiten añadir frases predefinidas al cuerpo de la carta con un clic.
- **Validaciones:** tanto en cliente (`HomePage`) como en servidor (`POST /api/carta`), verificando presencia, tipo string y límites de longitud (`80` caracteres para nombre/ciudad y `500` para la carta).
- **Estado de carga (`src/components/EstadoCarga.tsx`):** animación temática de entrega por los elfos mientras se procesa la solicitud (con una pausa mínima de `1100 ms` para mejorar la experiencia visual).

### 3.2. Postal de Santa (`src/components/PostalSanta.tsx`)
- Muestra un estado vacío inicial invitando a completar el formulario.
- Al recibir la respuesta de `POST /api/carta`, renderiza una postal con estética de pergamino (`parchment`) y borde postal (`postal-border`) que incluye:
  - Encabezado de **Correo Aéreo del Polo Norte** con destinatario, ciudad y fecha formateada en español (`es-ES`).
  - Estampilla postal decorativa (`Polo Norte • EXPRESS`).
  - Cuerpo del mensaje personalizado con el nombre y la ciudad del remitente.
  - Firma de Santa Claus, nombre del duende certificador (`duendeAsignado`) y sello oficial (`sello`).
  - Botón **"Escribir otra carta"** para limpiar la postal actual y redactar un nuevo mensaje.

### 3.3. Cartas recientes (`src/components/ListaCartasRecientes.tsx` y `src/components/BuzonPostal.tsx`)
- Pestaña **"Cartas recientes"** dentro del Buzón Postal Navideño con indicador numérico de cantidad.
- Lista las últimas cartas almacenadas (hasta 25 desde `GET /api/carta`), mostrando inicial en avatar, nombre, ciudad, fecha y el texto de la carta.
- Incluye botón **"Actualizar"** para recargar manualmente las cartas desde `/api/carta`.
- Se precarga con 3 cartas iniciales de ejemplo (`Sofía M.`, `Mateo R.`, `Valentina G.`).

---

## 4. Estructura de archivos

```text
carta-santa/
├── Dockerfile                        # Build multi-etapa para Cloud Run (puerto 8080)
├── next.config.ts                    # Configuración de Next.js (output: "standalone")
├── package.json                      # Dependencias y scripts (dev, build, start, lint)
├── tailwind.config.ts                # Configuración de Tailwind y paleta festiva
├── postcss.config.mjs                # Configuración de PostCSS
├── tsconfig.json                     # Configuración de TypeScript
├── .dockerignore                     # Exclusiones para build de Docker
├── .gcloudignore                     # Exclusiones para gcloud builds/deploy
├── public/                           # Archivos estáticos públicos
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts          # Endpoints GET (listar) y POST (validar, guardar y responder)
    │   ├── globals.css               # Estilos globales, nieve, pergamino y animaciones
    │   ├── layout.tsx                # Layout raíz, idioma es y metadatos SEO/OpenGraph
    │   └── page.tsx                  # Página principal (estado global y layout de 2 paneles)
    ├── components/
    │   ├── BuzonPostal.tsx           # Contenedor con pestañas (Postal de Santa / Cartas recientes)
    │   ├── EstadoCarga.tsx           # Animación de carga mientras los elfos entregan la carta
    │   ├── FormularioCarta.tsx       # Formulario con contador y chips de sugerencias rápidas
    │   ├── ListaCartasRecientes.tsx  # Listado scrollable de cartas recientes
    │   └── PostalSanta.tsx           # Tarjeta postal con respuesta, sello y duende asignado
    ├── lib/
    │   ├── santa.ts                  # Generador modular de respuestas de Santa (plantillas)
    │   └── storage.ts                # Almacén en memoria (globalThis) con cartas iniciales
    └── types/
        └── carta.ts                  # Interfaces TypeScript (CartaInput, CartaGuardada, RespuestaSanta, etc.)
```

---

## 5. Cómo correr en local

### Requisitos previos
- Node.js 20 o superior
- npm

### Pasos
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir en el navegador:
   [http://localhost:3000](http://localhost:3000)

### Otros scripts disponibles
- `npm run build`: compila la aplicación para producción (genera `.next/standalone`).
- `npm run start`: ejecuta la versión compilada de producción.
- `npm run lint`: ejecuta el linter de Next.js.

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye un `Dockerfile` multi-etapa optimizado para **Google Cloud Run** (`output: "standalone"` en `next.config.ts`, usuario no-root `nextjs` y escucha en `0.0.0.0:8080`).

### Despliegue directo desde el código fuente
Asegúrate de tener instalado y autenticado [Google Cloud CLI (`gcloud`)](https://cloud.google.com/sdk/docs/install):

```bash
gcloud run deploy la-correspondencia-de-santa \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

> Puedes ajustar `--region` según tu preferencia (por ejemplo, `southamerica-east1` o `europe-west1`).

### Prueba local con Docker (opcional)
```bash
docker build -t carta-santa .
docker run -p 8080:8080 carta-santa
```
Luego visita `http://localhost:8080`.

---

## 7. Decisiones tomadas

1. **Respuestas prediseñadas por ahora (`src/lib/santa.ts`):**
   - `generarRespuesta` selecciona aleatoriamente una de 5 plantillas festivas en español e interpola `nombre` y `ciudad`, asignando también un `duendeAsignado` y un `sello` al azar.
   - La función ya es `async` y mantiene una firma limpia (`(input: CartaInput) => Promise<RespuestaSanta>`) para poder sustituir la lógica interna por una llamada a un LLM sin modificar los endpoints ni el frontend.
2. **Cartas guardadas en memoria (`src/lib/storage.ts`):**
   - Se utiliza `globalThis.__cartasEnMemoria` para almacenar las cartas durante el ciclo de vida del proceso Node.js (evitando que se reinicie con Hot Module Replacement en desarrollo).
   - Se precargan 3 cartas de ejemplo (`CARTAS_INICIALES`) para que la pestaña "Cartas recientes" tenga contenido desde el primer momento.
   - *Implicación en Cloud Run:* al ser almacenamiento en memoria por instancia, las cartas nuevas se pierden si el contenedor se escala a cero o se reinicia, y no se comparten entre múltiples instancias concurrentes.
3. **Salida `standalone` de Next.js:**
   - Configurada en `next.config.ts` para reducir drásticamente el tamaño de la imagen Docker final y acelerar el arranque en frío (cold start) en Cloud Run.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda:**
  - Reemplazar las plantillas estáticas en `generarRespuesta` (`src/lib/santa.ts`) por una integración con un LLM (por ejemplo, **Google Gemini API** mediante `@google/genai`) usando el texto real de la carta para generar respuestas únicas, coherentes y seguras para todo público.
  - Gestionar la clave de API (`GEMINI_API_KEY`) mediante variables de entorno / Secret Manager en Cloud Run.
- **Guardar las cartas de forma permanente:**
  - Reemplazar `src/lib/storage.ts` por una base de datos persistente (por ejemplo, **Cloud Firestore**, **PostgreSQL / Cloud SQL** o **Supabase**) para que las cartas sobrevivan a reinicios y escalado de instancias en Cloud Run.
- **Mejoras opcionales futuras:**
  - Guardar y mostrar también la respuesta de Santa asociada a cada carta reciente, o permitir descargar/compartir la postal generada.
  - Agregar moderación de contenido y control de tasa (rate limiting) en `POST /api/carta`.
