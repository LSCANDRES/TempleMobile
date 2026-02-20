# 📋 Bitácora del Proyecto - Sistema de Negocio

> Este archivo registra el progreso diario, decisiones tomadas y problemas encontrados.

---

## ═══════════════════════════════════════
## 19/02/2026 - Día 1
## ═══════════════════════════════════════

### ✅ Lo que se hizo:
- Creación del plan de desarrollo (TODO.md)
- Creación de la bitácora del proyecto (CHANGELOG.md)
- Definición de tecnologías y estructura
- Se removió módulo de Auth/Login/Roles (se integra sistema externo)
- Se renumeraron las fases (14 fases totales)
- Docker: docker-compose.yml, Dockerfiles backend y frontend, .dockerignore
- PostgreSQL corriendo en Docker (puerto 5433 → 5432 interno)
- Backend completo: estructura, controllers, services, routes, middlewares
- Prisma: schema, migración init, seed con 5 categorías y 10 productos
- API funcionando: health, categories, products, stock, sales, reports
- Frontend Vite+React+TS creado y corriendo en localhost:5173

### 🧠 Decisiones tomadas:
- Stack: React + TypeScript + Tailwind (Frontend) | Node.js + Express + TypeScript (Backend) | PostgreSQL + Prisma (BD)
- Se usará monorepo con carpetas /backend y /frontend
- Se seguirá desarrollo por fases secuenciales
- Login/Auth/Roles se integrará desde sistema externo existente
- PostgreSQL en Docker, puerto 5433 externo (5432 local ya ocupado)
- Soft delete en productos y categorías (campo active)
- Número de venta correlativo: V{YYYYMMDD}-{NNNN}

### ❌ Problemas encontrados:
- Puerto 5432 ya ocupado → se cambió a 5433 en docker-compose
- tsx watch desde raíz del monorepo no resuelve paths → usar npm run dev --workspace=backend

### 📌 Próximos pasos:
- Fase 7: Frontend - Layout (sidebar, navegación, tema)
- Instalar Tailwind CSS, React Router, Axios en frontend
- Configurar cliente HTTP y rutas

---

<!-- PLANTILLA PARA NUEVOS DÍAS:

## ═══════════════════════════════════════
## DD/MM/AAAA - Día X
## ═══════════════════════════════════════

### ✅ Lo que se hizo:
- 

### 🧠 Decisiones tomadas:
- 

### ❌ Problemas encontrados:
- 

### 📌 Próximos pasos:
- 

-->
