# Interior AI Studio

Plataforma SaaS profesional para diseñadores de interiores, arquitectos y empresas de remodelación.

**Diseño con Inteligencia Artificial + Gestión completa de proyectos y cotizaciones.**

---

## 🚀 Estado Actual del Proyecto

**Fase completada:** Autenticación completa + Base del Dashboard

### Funcionalidades implementadas:
- ✅ Sistema de Autenticación con Firebase (Login, Registro, Recuperación)
- ✅ Roles: Admin, Diseñador, Cliente
- ✅ Multi-tenant (companyId)
- ✅ Onboarding de empresa al registrarse
- ✅ Dashboard premium con diseño glassmorphism
- ✅ Página de Clientes con búsqueda
- ✅ Estructura profesional lista para escalar

---

## 🔧 Próximas Fases

- [ ] Conexión real de Dashboard con Firestore + gráficos
- [ ] Módulo Interior AI (el más importante)
- [ ] CRUD de Proyectos
- [ ] Generador de Cotizaciones + PDF
- [ ] Agenda y Reportes

---

## 🔧 Configuración Rápida

### 1. Clonar
```bash
git clone https://github.com/esancheza-eng/interior-ai-studio.git
cd interior-ai-studio
npm install
```

### 2. Variables de entorno
Crea `.env.local` con tus credenciales de Firebase:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

### 3. Ejecutar
```bash
npm run dev
```

---

**Desarrollado con** Grok para Elhy Christian
