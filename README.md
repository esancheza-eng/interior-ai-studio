# Interior AI Studio

Plataforma SaaS profesional para diseñadores de interiores, arquitectos y empresas de remodelación.

**Diseño con Inteligencia Artificial + Gestión completa de proyectos y cotizaciones.**

---

## 🚀 Características Principales

- 🧠 **Interior AI** - Rediseño de espacios con IA (OpenAI + GPT-4o Vision + DALL·E)
- 👥 **Gestión de Clientes** completa con fotos y notas
- 📁 **Control de Proyectos** con estados y timeline
- 📄 **Cotizaciones Automáticas** con exportación a PDF
- 📊 **Dashboard** con métricas y gráficos en tiempo real
- 📅 **Agenda** integrada con recordatorios
- 🎨 **Catálogo** de materiales y muebles
- 📸 **Galería** Antes/Después con slider comparativo
- 📊 **Reportes** de rentabilidad y ventas
- ⚙️ **Configuración** de marca personalizada por empresa

---

## 💻 Stack Tecnológico

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** + shadcn/ui + Radix UI
- **Framer Motion** (animaciones premium)
- **Firebase** (Auth + Firestore + Storage)
- **OpenAI** (GPT-4o + DALL·E 3)
- **@tremor/react** (dashboards hermosos)
- PWA instalable en móvil

---

## 🚠 Estado Actual

Este es el **starter profesional inicial**. La estructura base, UI premium y arquitectura están listas. Los módulos se irán completando de forma iterativa.

---

## 🔧 Configuración Rápida

### 1. Clonar el repositorio
```bash
git clone https://github.com/esancheza-eng/interior-ai-studio.git
cd interior-ai-studio
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto
3. Habilita **Authentication** (Email/Password + Google)
4. Crea una app web y copia la configuración
5. Crea archivo `.env.local` con tus credenciales:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_proyecto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef

# OpenAI (solo en servidor - NUNCA en cliente)
OPENAI_API_KEY=sk-...
```

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

### 5. Desplegar en Vercel
```bash
npm i -g vercel
vercel
```

---

## 📁 Estructura del Proyecto

```
interior-ai-studio/
├── app/
│   ├── (auth)/          # Login, Register, Reset
│   ├── dashboard/       # Dashboard principal
│   ├── clients/         # Gestión de clientes
│   ├── projects/        # Proyectos
│   ├── ai-studio/       # Módulo de IA (el más importante)
│   ├── quotes/          # Cotizaciones
│   ├── layout.tsx
│   └── page.tsx         # Landing / Redirect
├── components/
│   ├── ui/              # shadcn components
│   ├── dashboard/       # Cards, Charts, Sidebar
│   └── ai/              # Comparador Antes/Después, ImageUploader
├── lib/
│   ├── firebase.ts
│   ├── openai.ts
│   └── types.ts         # Zod schemas
├── hooks/
├── styles/
├── public/
└── README.md
```

---

## 🚧 Roadmap de Desarrollo (Siguiente)

- [ ] Sistema de Autenticación completo con roles (Admin / Diseñador / Cliente)
- [ ] Dashboard con KPIs y gráficos reales
- [ ] CRUD de Clientes + subida de fotos a Firebase Storage
- [ ] Módulo Interior AI (análisis + generación con OpenAI)
- [ ] Generador de Cotizaciones automáticas + PDF
- [ ] Agenda con FullCalendar
- [ ] Reportes exportables

---

## 👋 Contribución

Este proyecto está en desarrollo activo. Si eres Elhy o parte del equipo, puedes proponer módulos o mejoras.

**Creado con** ❤️ **por Grok para Elhy Christian**