# 🧪 Registro de Tests - Sistema de Negocio

> Este archivo lleva el control de todos los tests del proyecto.
> Se actualiza cada vez que se agregan o ejecutan tests.
> **Nota:** El sistema de Login/Auth/Roles se integra desde un sistema externo.

---

## 📊 Resumen General

| Módulo | Total Tests | ✅ Pasados | ❌ Fallidos | ⏭️ Pendientes |
|--------|-------------|-----------|------------|--------------|
| Productos (Backend) | 5 | 0 | 0 | 5 |
| Stock (Backend) | 5 | 0 | 0 | 5 |
| Ventas (Backend) | 5 | 0 | 0 | 5 |
| Reportes (Backend) | 3 | 0 | 0 | 3 |
| Layout (Frontend) | 3 | 0 | 0 | 3 |
| Dashboard (Frontend) | 2 | 0 | 0 | 2 |
| Productos (Frontend) | 3 | 0 | 0 | 3 |
| Stock (Frontend) | 4 | 0 | 0 | 4 |
| POS (Frontend) | 6 | 0 | 0 | 6 |
| Reportes (Frontend) | 3 | 0 | 0 | 3 |
| E2E | 2 | 0 | 0 | 2 |
| **TOTAL** | **41** | **0** | **0** | **41** |

**Cobertura actual:** 0%
**Última ejecución:** _Pendiente_

---

## 🔬 Detalle por Módulo

### Backend - Productos y Categorías
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | CRUD completo de categorías | ⏭️ Pendiente | - |
| 2 | CRUD completo de productos | ⏭️ Pendiente | - |
| 3 | Paginación y filtros de productos | ⏭️ Pendiente | - |
| 4 | Validación de SKU duplicado | ⏭️ Pendiente | - |
| 5 | Producto con categoría inexistente → error | ⏭️ Pendiente | - |

### Backend - Control de Stock
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Entrada de mercadería actualiza stock | ⏭️ Pendiente | - |
| 2 | Ajuste manual registra movimiento con motivo | ⏭️ Pendiente | - |
| 3 | No permitir stock negativo | ⏭️ Pendiente | - |
| 4 | Historial de movimientos correcto | ⏭️ Pendiente | - |
| 5 | Alertas de stock bajo según umbral | ⏭️ Pendiente | - |

### Backend - Ventas
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Crear venta exitosa descuenta stock | ⏭️ Pendiente | - |
| 2 | Venta con stock insuficiente → error | ⏭️ Pendiente | - |
| 3 | Anular venta repone stock | ⏭️ Pendiente | - |
| 4 | Número correlativo se incrementa | ⏭️ Pendiente | - |
| 5 | No anular venta ya anulada | ⏭️ Pendiente | - |

### Backend - Reportes
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Reporte de ventas filtra por fechas | ⏭️ Pendiente | - |
| 2 | Dashboard devuelve estadísticas correctas | ⏭️ Pendiente | - |
| 3 | Top productos calcula cantidades correctamente | ⏭️ Pendiente | - |

### Frontend - Layout
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Layout renderiza correctamente | ⏭️ Pendiente | - |
| 2 | Navegación entre páginas funciona | ⏭️ Pendiente | - |
| 3 | Sidebar se colapsa en mobile | ⏭️ Pendiente | - |

### Frontend - Dashboard
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Dashboard muestra todas las cards | ⏭️ Pendiente | - |
| 2 | Datos se cargan correctamente de la API | ⏭️ Pendiente | - |

### Frontend - Productos
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Tabla de productos renderiza correctamente | ⏭️ Pendiente | - |
| 2 | Crear producto actualiza la tabla | ⏭️ Pendiente | - |
| 3 | Filtros y búsqueda funcionan | ⏭️ Pendiente | - |

### Frontend - Stock
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Entrada de mercadería actualiza vista | ⏭️ Pendiente | - |
| 2 | Ajuste requiere motivo obligatorio | ⏭️ Pendiente | - |
| 3 | Historial muestra movimientos correctos | ⏭️ Pendiente | - |
| 4 | Alertas se muestran correctamente | ⏭️ Pendiente | - |

### Frontend - Punto de Venta (POS)
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Agregar producto al carrito | ⏭️ Pendiente | - |
| 2 | Validación de stock al agregar | ⏭️ Pendiente | - |
| 3 | Cálculo correcto de totales | ⏭️ Pendiente | - |
| 4 | Cálculo correcto de cambio | ⏭️ Pendiente | - |
| 5 | Venta exitosa limpia carrito | ⏭️ Pendiente | - |
| 6 | No permitir venta con carrito vacío | ⏭️ Pendiente | - |

### Frontend - Reportes
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Filtros de período funcionan | ⏭️ Pendiente | - |
| 2 | Gráficos renderizan datos correctos | ⏭️ Pendiente | - |
| 3 | Exportación genera archivo | ⏭️ Pendiente | - |

### Tests E2E (End to End)
| # | Test | Estado | Fecha |
|---|------|--------|-------|
| 1 | Crear producto → Agregar stock → Vender → Verificar stock | ⏭️ Pendiente | - |
| 2 | Ver reportes con datos | ⏭️ Pendiente | - |

---

## 📝 Historial de Ejecuciones

| Fecha | Comando | Pasados | Fallidos | Duración |
|-------|---------|---------|----------|----------|
| _Pendiente_ | - | - | - | - |
