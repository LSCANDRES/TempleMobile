# 🏪 Sistema de Negocio - Plan de Desarrollo

> **Inicio:** 19/02/2026
> **Estado:** � En desarrollo
> **Tecnologías:** React + TypeScript | Node.js + Express | PostgreSQL + Prisma
> **Nota:** El sistema de Login/Auth/Roles se integrará desde un sistema externo existente.

---

## 📊 Progreso General

| Fase | Módulo | Estado | Progreso |
|------|--------|--------|----------|
| 1 | Configuración inicial + Docker | � Completado | 100% |
| 2 | Base de datos | � Completado | 100% |
| 3 | Backend - Productos | � Completado | 100% |
| 4 | Backend - Stock | � Completado | 100% |
| 5 | Backend - Ventas | � Completado | 100% |
| 6 | Backend - Reportes | � Completado | 100% |
| 7 | Frontend - Layout | 🔴 Pendiente | 0% |
| 8 | Frontend - Dashboard | 🔴 Pendiente | 0% |
| 9 | Frontend - Productos | 🔴 Pendiente | 0% |
| 10 | Frontend - Stock | 🔴 Pendiente | 0% |
| 11 | Frontend - POS (Ventas) | 🔴 Pendiente | 0% |
| 12 | Frontend - Reportes | 🔴 Pendiente | 0% |
| 13 | Testing | 🔴 Pendiente | 0% |
| 14 | Deploy | 🔴 Pendiente | 0% |

> 🔴 Pendiente | 🟡 En progreso | 🟢 Completado | 🔵 En testing | ⚪ Bloqueado

---

## ═══════════════════════════════════════
## FASE 1: Configuración Inicial del Proyecto
## ═══════════════════════════════════════

### 1.1 Estructura del proyecto
- [x] Crear estructura de carpetas backend
- [x] Crear estructura de carpetas frontend
- [x] Configurar monorepo (workspaces)

### 1.2 Docker
- [x] Crear docker-compose.yml (orquestador de todos los servicios)
- [x] Contenedor PostgreSQL (base de datos)
- [x] Contenedor Backend (Node.js + Express)
- [x] Contenedor Frontend (React + Vite)
- [x] Dockerfile para backend
- [x] Dockerfile para frontend
- [x] Configurar volúmenes persistentes para PostgreSQL
- [x] Configurar red interna entre contenedores
- [x] Configurar hot-reload en desarrollo (volumes para código)
- [x] Archivo .dockerignore para backend y frontend
- [x] Verificar que todos los contenedores levantan correctamente
- [x] Verificar conectividad backend → PostgreSQL

### 1.3 Backend - Setup
- [x] Inicializar package.json
- [x] Instalar dependencias (express, prisma, zod, cors)
- [x] Configurar TypeScript (tsconfig.json)
- [ ] Configurar ESLint + Prettier
- [x] Configurar variables de entorno (.env + .env.example)
- [x] Crear servidor Express básico
- [x] Configurar scripts (dev, build, start)

### 1.4 Frontend - Setup
- [x] Crear proyecto React + TypeScript (Vite)
- [ ] Instalar dependencias (tailwind, react-router, axios, zustand, react-icons)
- [ ] Configurar Tailwind CSS
- [ ] Configurar rutas base
- [ ] Configurar cliente HTTP (axios instance)

### 1.5 Base de datos
- [x] PostgreSQL corriendo en contenedor Docker
- [x] Configurar Prisma ORM
- [x] Crear conexión a BD

**📝 Notas de la fase:**
> PostgreSQL corre en Docker (puerto 5433 externo → 5432 interno). Puerto 5432 local ya estaba ocupado.

---

## ═══════════════════════════════════════
## FASE 2: Base de Datos - Schema y Migraciones
## ═══════════════════════════════════════

### 2.1 Modelos de datos
- [x] Modelo Category (id, nombre, descripción, activo, timestamps)
- [x] Modelo Product (id, sku, nombre, descripción, categoría, precioCompra, precioVenta, stock, stockMinimo, imagen, activo, timestamps)
- [x] Modelo Sale (id, numero, fecha, subtotal, descuento, total, metodoPago, estado, timestamps)
- [x] Modelo SaleDetail (id, venta, producto, cantidad, precioUnitario, subtotal)
- [x] Modelo StockMovement (id, producto, tipo, cantidad, stockAnterior, stockPosterior, motivo, timestamps)

### 2.2 Relaciones
- [x] Category → Product (1:N)
- [x] Product → SaleDetail (1:N)
- [x] Sale → SaleDetail (1:N)
- [x] Product → StockMovement (1:N)

### 2.3 Migraciones y Seed
- [x] Crear migración inicial
- [x] Ejecutar migración exitosamente
- [x] Crear seed con datos de prueba
- [x] Ejecutar seed exitosamente
- [x] Verificar datos en BD

**📝 Notas de la fase:**
> Migración `20260219174630_init` aplicada. Seed con 5 categorías, 10 productos (3 con stock bajo para alertas).

---

## ═══════════════════════════════════════
## FASE 3: Backend - Productos y Categorías
## ═══════════════════════════════════════

### 3.1 Endpoints Categorías
- [x] GET    /api/categories - Listar categorías
- [x] GET    /api/categories/:id - Obtener categoría
- [x] POST   /api/categories - Crear categoría
- [x] PUT    /api/categories/:id - Actualizar categoría
- [x] DELETE /api/categories/:id - Eliminar/desactivar categoría

### 3.2 Endpoints Productos
- [x] GET    /api/products - Listar productos (con filtros, paginación, búsqueda)
- [x] GET    /api/products/:id - Obtener producto
- [x] POST   /api/products - Crear producto
- [x] PUT    /api/products/:id - Actualizar producto
- [x] DELETE /api/products/:id - Eliminar/desactivar producto
- [x] GET    /api/products/low-stock - Productos con stock bajo

### 3.3 Validaciones
- [x] SKU único al crear/actualizar
- [x] Precio de venta > 0
- [x] Stock mínimo >= 0
- [x] Categoría debe existir y estar activa
- [x] Nombre del producto obligatorio

### 3.4 Tests
- [ ] Test: CRUD completo de categorías
- [ ] Test: CRUD completo de productos
- [ ] Test: Paginación y filtros de productos
- [ ] Test: Validación de SKU duplicado
- [ ] Test: Producto con categoría inexistente → error

**📝 Notas de la fase:**
> Endpoints y servicios creados. Validaciones implementadas en los services. Tests pendientes para Fase 13.

---

## ═══════════════════════════════════════
## FASE 4: Backend - Control de Stock
## ═══════════════════════════════════════

### 4.1 Endpoints
- [x] GET  /api/stock/movements - Historial de movimientos (con filtros)
- [x] GET  /api/stock/movements/:productId - Movimientos de un producto
- [x] POST /api/stock/entry - Registrar entrada de mercadería
- [x] POST /api/stock/adjustment - Ajuste manual de stock
- [x] GET  /api/stock/alerts - Productos con stock bajo

### 4.2 Lógica de negocio
- [x] Servicio para registrar movimiento de stock
- [x] Validar que stock no quede negativo en ajustes
- [x] Calcular stock anterior y posterior automáticamente
- [x] Registrar movimiento en historial
- [x] Motivo obligatorio en ajustes manuales

### 4.3 Tests
- [ ] Test: Entrada de mercadería actualiza stock correctamente
- [ ] Test: Ajuste manual registra movimiento con motivo
- [ ] Test: No permitir stock negativo
- [ ] Test: Historial de movimientos se genera correctamente
- [ ] Test: Alertas de stock bajo funcionan según umbral

**📝 Notas de la fase:**
> Implementado con transacciones de Prisma. Alertas usan raw query para comparar stock vs minStock.

---

## ═══════════════════════════════════════
## FASE 5: Backend - Ventas
## ═══════════════════════════════════════

### 5.1 Endpoints
- [x] POST /api/sales - Crear nueva venta
- [x] GET  /api/sales - Listar ventas
- [x] GET  /api/sales/:id - Detalle de una venta
- [x] PUT  /api/sales/:id/cancel - Anular venta (con motivo)

### 5.2 Lógica de negocio
- [x] Validar stock suficiente de cada producto antes de venta
- [x] Descontar stock automáticamente al crear venta
- [x] Generar número correlativo de venta
- [x] Calcular subtotales y total
- [x] Al anular: reponer stock automáticamente
- [x] No permitir anular venta ya anulada
- [x] Registrar movimientos de stock por cada item vendido

### 5.3 Tests
- [ ] Test: Crear venta exitosa descuenta stock
- [ ] Test: Venta con stock insuficiente → error
- [ ] Test: Anular venta repone stock
- [ ] Test: Número correlativo se incrementa
- [ ] Test: No anular venta ya anulada

**📝 Notas de la fase:**
> Número de venta formato: V20260219-0001. Toda la lógica en transacciones Prisma.

---

## ═══════════════════════════════════════
## FASE 6: Backend - Reportes
## ═══════════════════════════════════════

### 6.1 Endpoints
- [x] GET /api/reports/sales?from=&to= - Reporte de ventas por período
- [x] GET /api/reports/top-products - Productos más vendidos
- [x] GET /api/reports/inventory - Reporte de inventario actual
- [x] GET /api/reports/stock-movements - Reporte de movimientos
- [x] GET /api/reports/dashboard - Datos para dashboard (resumen)

### 6.2 Funcionalidades
- [x] Filtrar por rango de fechas
- [x] Agrupar ventas por día/semana/mes
- [x] Calcular totales y promedios
- [x] Top 10 productos más/menos vendidos
- [ ] Exportar a PDF
- [ ] Exportar a Excel

### 6.3 Tests
- [ ] Test: Reporte de ventas filtra por fechas correctamente
- [ ] Test: Dashboard devuelve estadísticas correctas
- [ ] Test: Top productos calcula cantidades correctamente

**📝 Notas de la fase:**
> Endpoints y lógica implementados. Exportar a PDF/Excel pendiente para más adelante.

---

## ═══════════════════════════════════════
## FASE 7: Frontend - Layout
## ═══════════════════════════════════════

### 7.1 Layout Principal
- [ ] Layout principal con sidebar
- [ ] Sidebar colapsable/responsive
- [ ] Header con navegación
- [ ] Breadcrumbs de navegación
- [ ] Toggle tema claro/oscuro

### 7.2 Configuración base
- [ ] Configurar React Router (rutas principales)
- [ ] Configurar cliente HTTP (axios instance)
- [ ] Componentes base reutilizables (botones, inputs, modales, tablas)
- [ ] Sistema de notificaciones toast

### 7.3 Tests
- [ ] Test: Layout renderiza correctamente
- [ ] Test: Navegación entre páginas funciona
- [ ] Test: Sidebar se colapsa en mobile

**📝 Notas de la fase:**
> _Sin notas aún_

---

## ═══════════════════════════════════════
## FASE 8: Frontend - Dashboard
## ═══════════════════════════════════════

### 8.1 Dashboard Principal
- [ ] Card: Ventas del día (cantidad y total $)
- [ ] Card: Ventas del mes
- [ ] Card: Total de productos activos
- [ ] Card: Productos con stock bajo (alerta)
- [ ] Gráfico: Ventas de los últimos 7 días
- [ ] Gráfico: Top 5 productos más vendidos
- [ ] Lista: Últimas 5 ventas realizadas
- [ ] Lista: Productos con stock bajo

### 8.2 Tests
- [ ] Test: Dashboard muestra todas las cards
- [ ] Test: Datos se cargan correctamente de la API

**📝 Notas de la fase:**
> _Sin notas aún_

---

## ═══════════════════════════════════════
## FASE 9: Frontend - Gestión de Productos
## ═══════════════════════════════════════

### 9.1 Categorías
- [ ] Tabla de categorías con búsqueda
- [ ] Modal crear categoría
- [ ] Modal editar categoría
- [ ] Confirmar eliminación de categoría
- [ ] Feedback visual (toasts)

### 9.2 Productos
- [ ] Tabla de productos con paginación, búsqueda y filtro por categoría
- [ ] Modal/página crear producto
- [ ] Modal/página editar producto
- [ ] Upload de imagen de producto
- [ ] Confirmar eliminación
- [ ] Indicador visual de stock bajo en la tabla
- [ ] Feedback visual (toasts)

### 9.3 Catálogo
- [ ] Vista de productos en grilla/lista
- [ ] Búsqueda y filtros
- [ ] Ver stock disponible

### 9.4 Tests
- [ ] Test: Tabla de productos renderiza correctamente
- [ ] Test: Crear producto actualiza la tabla
- [ ] Test: Filtros y búsqueda funcionan

**📝 Notas de la fase:**
> _Sin notas aún_

---

## ═══════════════════════════════════════
## FASE 10: Frontend - Control de Stock
## ═══════════════════════════════════════

### 10.1 Pantallas
- [ ] Vista de inventario actual (tabla con stock de cada producto)
- [ ] Formulario de entrada de mercadería
- [ ] Formulario de ajuste manual de stock
- [ ] Historial de movimientos (tabla con filtros)
- [ ] Panel de alertas de stock bajo
- [ ] Indicadores visuales por tipo de movimiento

### 10.2 Tests
- [ ] Test: Entrada de mercadería actualiza vista
- [ ] Test: Ajuste requiere motivo obligatorio
- [ ] Test: Historial muestra movimientos correctos
- [ ] Test: Alertas se muestran correctamente

**📝 Notas de la fase:**
> _Sin notas aún_

---

## ═══════════════════════════════════════
## FASE 11: Frontend - Punto de Venta (POS)
## ═══════════════════════════════════════

### 11.1 Interfaz del POS
- [ ] Buscador de productos (por nombre, SKU, categoría)
- [ ] Lista/grilla de productos para agregar rápido
- [ ] Carrito de compra lateral
- [ ] Modificar cantidad en el carrito
- [ ] Eliminar producto del carrito
- [ ] Mostrar subtotal en tiempo real
- [ ] Campo de descuento
- [ ] Selector de método de pago
- [ ] Campo de monto recibido (efectivo)
- [ ] Cálculo automático de cambio/vuelto
- [ ] Botón confirmar venta
- [ ] Modal de confirmación antes de procesar

### 11.2 Post-venta
- [ ] Mostrar resumen/ticket de la venta
- [ ] Opción de imprimir ticket
- [ ] Limpiar carrito después de venta exitosa
- [ ] Feedback visual de venta exitosa

### 11.3 Historial de ventas
- [ ] Tabla de ventas
- [ ] Ver detalle de cada venta
- [ ] Filtrar por fecha

### 11.4 Tests
- [ ] Test: Agregar producto al carrito
- [ ] Test: Validación de stock al agregar
- [ ] Test: Cálculo correcto de totales
- [ ] Test: Cálculo correcto de cambio
- [ ] Test: Venta exitosa limpia carrito
- [ ] Test: No permitir venta con carrito vacío

**📝 Notas de la fase:**
> _Sin notas aún_

---

## ═══════════════════════════════════════
## FASE 12: Frontend - Reportes
## ═══════════════════════════════════════

### 12.1 Pantallas
- [ ] Reporte de ventas con selector de período
- [ ] Gráficos de ventas (barras, líneas)
- [ ] Tabla de productos más vendidos
- [ ] Reporte de inventario completo
- [ ] Botón exportar a PDF
- [ ] Botón exportar a Excel

### 12.2 Tests
- [ ] Test: Filtros de período funcionan
- [ ] Test: Gráficos renderizan datos correctos
- [ ] Test: Exportación genera archivo

**📝 Notas de la fase:**
> _Sin notas aún_

---

## ═══════════════════════════════════════
## FASE 13: Testing General
## ═══════════════════════════════════════

### 13.1 Backend Tests
- [ ] Tests unitarios de servicios
- [ ] Tests de integración de endpoints
- [ ] Tests de middlewares
- [ ] Cobertura mínima: 80%

### 13.2 Frontend Tests
- [ ] Tests de componentes (React Testing Library)
- [ ] Tests de hooks personalizados
- [ ] Tests de flujos completos (E2E con Playwright/Cypress)

### 13.3 Tests E2E
- [ ] Flujo completo: Crear producto → Agregar stock → Vender → Verificar stock
- [ ] Flujo: Ver reportes con datos

**📝 Notas de la fase:**
> _Sin notas aún_

---

## ═══════════════════════════════════════
## FASE 14: Deploy y Producción
## ═══════════════════════════════════════

### 14.1 Preparación
- [ ] Configurar variables de entorno de producción
- [ ] Build de producción frontend
- [ ] Build de producción backend
- [ ] Configurar base de datos de producción
- [ ] Ejecutar migraciones en producción

### 14.2 Deploy
- [ ] Deploy backend (Railway / Render / VPS)
- [ ] Deploy frontend (Vercel / Netlify)
- [ ] Deploy base de datos (Railway / Supabase)
- [ ] Configurar dominio (opcional)
- [ ] Verificar HTTPS
- [ ] Test de humo en producción

**📝 Notas de la fase:**
> _Sin notas aún_

---

## 📝 Registro de Cambios

| Fecha | Cambio | Fase |
|-------|--------|------|
| 19/02/2026 | Creación del plan de desarrollo | - |
| 19/02/2026 | Se quita módulo Auth/Login/Roles (se integra sistema externo) | - |
| 19/02/2026 | Se agrega Docker (contenedores para BD, backend y frontend) | 1 |

---

## 🐛 Bugs Conocidos

| # | Descripción | Severidad | Estado | Fase |
|---|-------------|-----------|--------|------|
| - | _Sin bugs reportados_ | - | - | - |

---

## 💡 Ideas / Mejoras Futuras

- [ ] Módulo de clientes
- [ ] Módulo de proveedores
- [ ] Caja diaria (apertura/cierre)
- [ ] Múltiples sucursales
- [ ] Código de barras / lector
- [ ] Facturación electrónica
- [ ] App móvil
- [ ] Notificaciones push
- [ ] Backup automático de BD
