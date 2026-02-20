import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de datos para TempleMobile...');

  // Limpiar datos existentes (en orden correcto por las FK)
  await prisma.stockMovement.deleteMany();
  await prisma.saleDetail.deleteMany();
  await prisma.sale.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  console.log('🗑️ Datos anteriores eliminados');

  // ═══════════════════════════════════════
  // Categorías de TempleMobile
  // ═══════════════════════════════════════
  const categories = await Promise.all([
    prisma.category.create({
      data: { name: 'Vidrios Templados', description: 'Protectores de pantalla de vidrio templado' },
    }),
    prisma.category.create({
      data: { name: 'Fundas', description: 'Fundas y carcasas para celulares' },
    }),
    prisma.category.create({
      data: { name: 'Auriculares', description: 'Auriculares y audífonos' },
    }),
    prisma.category.create({
      data: { name: 'Cargadores', description: 'Cargadores y cables' },
    }),
    prisma.category.create({
      data: { name: 'Accesorios', description: 'Otros accesorios para celulares' },
    }),
  ]);

  console.log(`✅ ${categories.length} categorías creadas`);

  const [vidrios, fundas, auriculares, cargadores, accesorios] = categories;

  // ═══════════════════════════════════════
  // Productos de TempleMobile
  // ═══════════════════════════════════════
  const products = [
    // Vidrios Templados
    {
      sku: 'VT-IP15PM',
      name: 'Vidrio Templado iPhone 15 Pro Max',
      description: 'Vidrio 9H dureza, bordes curvos',
      categoryId: vidrios.id,
      purchasePrice: 150,
      salePrice: 800,
      stock: 50,
      minStock: 10,
    },
    {
      sku: 'VT-IP15P',
      name: 'Vidrio Templado iPhone 15 Pro',
      description: 'Vidrio 9H dureza, bordes curvos',
      categoryId: vidrios.id,
      purchasePrice: 150,
      salePrice: 800,
      stock: 45,
      minStock: 10,
    },
    {
      sku: 'VT-IP15',
      name: 'Vidrio Templado iPhone 15',
      description: 'Vidrio 9H dureza, bordes curvos',
      categoryId: vidrios.id,
      purchasePrice: 120,
      salePrice: 600,
      stock: 60,
      minStock: 15,
    },
    {
      sku: 'VT-S24U',
      name: 'Vidrio Templado Samsung S24 Ultra',
      description: 'Vidrio curvo 9H para pantalla curva',
      categoryId: vidrios.id,
      purchasePrice: 180,
      salePrice: 1000,
      stock: 30,
      minStock: 8,
    },
    {
      sku: 'VT-S24',
      name: 'Vidrio Templado Samsung S24',
      description: 'Vidrio 9H dureza',
      categoryId: vidrios.id,
      purchasePrice: 130,
      salePrice: 700,
      stock: 40,
      minStock: 10,
    },
    {
      sku: 'VT-A54',
      name: 'Vidrio Templado Samsung A54',
      description: 'Vidrio 9H dureza',
      categoryId: vidrios.id,
      purchasePrice: 80,
      salePrice: 400,
      stock: 80,
      minStock: 20,
    },
    {
      sku: 'VT-MOTO',
      name: 'Vidrio Templado Motorola G54',
      description: 'Vidrio 9H dureza',
      categoryId: vidrios.id,
      purchasePrice: 70,
      salePrice: 350,
      stock: 60,
      minStock: 15,
    },
    {
      sku: 'VT-XRED',
      name: 'Vidrio Templado Xiaomi Redmi Note 13',
      description: 'Vidrio 9H dureza',
      categoryId: vidrios.id,
      purchasePrice: 60,
      salePrice: 300,
      stock: 100,
      minStock: 25,
    },

    // Fundas
    {
      sku: 'FU-IP15PM-SIL',
      name: 'Funda Silicona iPhone 15 Pro Max',
      description: 'Funda silicona suave varios colores',
      categoryId: fundas.id,
      purchasePrice: 200,
      salePrice: 1200,
      stock: 40,
      minStock: 10,
    },
    {
      sku: 'FU-IP15PM-TPU',
      name: 'Funda TPU Transparente iPhone 15 Pro Max',
      description: 'Funda transparente anti-golpes',
      categoryId: fundas.id,
      purchasePrice: 100,
      salePrice: 500,
      stock: 60,
      minStock: 15,
    },
    {
      sku: 'FU-S24U-TPU',
      name: 'Funda TPU Samsung S24 Ultra',
      description: 'Funda transparente reforzada',
      categoryId: fundas.id,
      purchasePrice: 120,
      salePrice: 600,
      stock: 35,
      minStock: 10,
    },
    {
      sku: 'FU-S24U-ARM',
      name: 'Funda Armor Samsung S24 Ultra',
      description: 'Funda ultra resistente con soporte',
      categoryId: fundas.id,
      purchasePrice: 300,
      salePrice: 1800,
      stock: 20,
      minStock: 5,
    },
    {
      sku: 'FU-A54-TPU',
      name: 'Funda TPU Samsung A54',
      description: 'Funda transparente anti-golpes',
      categoryId: fundas.id,
      purchasePrice: 60,
      salePrice: 300,
      stock: 80,
      minStock: 20,
    },
    {
      sku: 'FU-MOTO-TPU',
      name: 'Funda TPU Motorola G54',
      description: 'Funda transparente básica',
      categoryId: fundas.id,
      purchasePrice: 50,
      salePrice: 250,
      stock: 70,
      minStock: 20,
    },

    // Auriculares
    {
      sku: 'AU-AIRPODS3',
      name: 'AirPods 3ra Generación',
      description: 'Auriculares Apple originales',
      categoryId: auriculares.id,
      purchasePrice: 25000,
      salePrice: 45000,
      stock: 10,
      minStock: 3,
    },
    {
      sku: 'AU-AIRPODSPRO',
      name: 'AirPods Pro 2',
      description: 'Auriculares Apple con cancelación de ruido',
      categoryId: auriculares.id,
      purchasePrice: 35000,
      salePrice: 65000,
      stock: 8,
      minStock: 2,
    },
    {
      sku: 'AU-BUDS2PRO',
      name: 'Samsung Galaxy Buds 2 Pro',
      description: 'Auriculares Samsung ANC',
      categoryId: auriculares.id,
      purchasePrice: 18000,
      salePrice: 35000,
      stock: 12,
      minStock: 3,
    },
    {
      sku: 'AU-BT-ECO',
      name: 'Auriculares Bluetooth Económicos',
      description: 'TWS básicos buena calidad',
      categoryId: auriculares.id,
      purchasePrice: 1500,
      salePrice: 4500,
      stock: 100,
      minStock: 25,
    },
    {
      sku: 'AU-VINCHA',
      name: 'Auriculares Vincha Bluetooth',
      description: 'Over-ear con micrófono',
      categoryId: auriculares.id,
      purchasePrice: 3000,
      salePrice: 8000,
      stock: 30,
      minStock: 8,
    },

    // Cargadores
    {
      sku: 'CG-20W-IP',
      name: 'Cargador 20W USB-C iPhone',
      description: 'Cargador rápido para iPhone',
      categoryId: cargadores.id,
      purchasePrice: 800,
      salePrice: 2500,
      stock: 50,
      minStock: 15,
    },
    {
      sku: 'CG-25W-SAM',
      name: 'Cargador 25W Samsung Original',
      description: 'Cargador rápido Samsung',
      categoryId: cargadores.id,
      purchasePrice: 1200,
      salePrice: 3500,
      stock: 40,
      minStock: 10,
    },
    {
      sku: 'CG-65W-GAN',
      name: 'Cargador 65W GaN USB-C',
      description: 'Cargador rápido universal',
      categoryId: cargadores.id,
      purchasePrice: 2500,
      salePrice: 6500,
      stock: 25,
      minStock: 5,
    },
    {
      sku: 'CB-USBC-1M',
      name: 'Cable USB-C 1 Metro',
      description: 'Cable de carga y datos',
      categoryId: cargadores.id,
      purchasePrice: 200,
      salePrice: 800,
      stock: 150,
      minStock: 40,
    },
    {
      sku: 'CB-LIGHT-1M',
      name: 'Cable Lightning 1 Metro',
      description: 'Cable para iPhone certificado',
      categoryId: cargadores.id,
      purchasePrice: 400,
      salePrice: 1500,
      stock: 100,
      minStock: 30,
    },
    {
      sku: 'CG-AUTO',
      name: 'Cargador Auto USB Doble',
      description: 'Cargador 12V para auto',
      categoryId: cargadores.id,
      purchasePrice: 300,
      salePrice: 1200,
      stock: 60,
      minStock: 15,
    },
    {
      sku: 'CG-WIRELESS',
      name: 'Cargador Inalámbrico 15W',
      description: 'Base de carga Qi',
      categoryId: cargadores.id,
      purchasePrice: 1000,
      salePrice: 3000,
      stock: 35,
      minStock: 10,
    },

    // Accesorios
    {
      sku: 'AC-SOPORTE',
      name: 'Soporte Auto Magnético',
      description: 'Soporte para celular MagSafe',
      categoryId: accesorios.id,
      purchasePrice: 600,
      salePrice: 2000,
      stock: 45,
      minStock: 12,
    },
    {
      sku: 'AC-RING',
      name: 'Ring Holder',
      description: 'Anillo soporte para celular',
      categoryId: accesorios.id,
      purchasePrice: 100,
      salePrice: 400,
      stock: 200,
      minStock: 50,
    },
    {
      sku: 'AC-STYLUS',
      name: 'Stylus Universal',
      description: 'Lápiz táctil para celular/tablet',
      categoryId: accesorios.id,
      purchasePrice: 300,
      salePrice: 1000,
      stock: 40,
      minStock: 10,
    },
    {
      sku: 'AC-LIMPIEZA',
      name: 'Kit Limpieza Pantalla',
      description: 'Spray + paño microfibra',
      categoryId: accesorios.id,
      purchasePrice: 150,
      salePrice: 600,
      stock: 80,
      minStock: 20,
    },
    {
      sku: 'AC-POWERBANK',
      name: 'Power Bank 10000mAh',
      description: 'Batería externa con 2 USB',
      categoryId: accesorios.id,
      purchasePrice: 2000,
      salePrice: 5500,
      stock: 30,
      minStock: 8,
    },
    {
      sku: 'AC-POWERBANK20',
      name: 'Power Bank 20000mAh',
      description: 'Batería externa gran capacidad',
      categoryId: accesorios.id,
      purchasePrice: 3500,
      salePrice: 9000,
      stock: 20,
      minStock: 5,
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log(`✅ ${products.length} productos creados`);

  // ═══════════════════════════════════════
  // Ventas de ejemplo
  // ═══════════════════════════════════════
  
  // Obtener algunos productos para las ventas
  const allProducts = await prisma.product.findMany();
  const getProduct = (sku: string) => allProducts.find(p => p.sku === sku)!;

  // Venta 1 - Hace 2 días
  const sale1 = await prisma.sale.create({
    data: {
      saleNumber: 'V20260217-0001',
      subtotal: 2100,
      discount: 100,
      total: 2000,
      paymentMethod: 'CASH',
      status: 'COMPLETED',
      createdAt: new Date('2026-02-17T10:30:00'),
      details: {
        create: [
          {
            productId: getProduct('VT-IP15PM').id,
            quantity: 2,
            unitPrice: 800,
            subtotal: 1600,
          },
          {
            productId: getProduct('FU-IP15PM-TPU').id,
            quantity: 1,
            unitPrice: 500,
            subtotal: 500,
          },
        ],
      },
    },
  });

  // Actualizar stock de venta 1
  await prisma.product.update({
    where: { sku: 'VT-IP15PM' },
    data: { stock: { decrement: 2 } },
  });
  await prisma.product.update({
    where: { sku: 'FU-IP15PM-TPU' },
    data: { stock: { decrement: 1 } },
  });

  // Venta 2 - Ayer
  const sale2 = await prisma.sale.create({
    data: {
      saleNumber: 'V20260218-0001',
      subtotal: 49500,
      discount: 0,
      total: 49500,
      paymentMethod: 'CARD',
      status: 'COMPLETED',
      createdAt: new Date('2026-02-18T15:45:00'),
      details: {
        create: [
          {
            productId: getProduct('AU-AIRPODSPRO').id,
            quantity: 1,
            unitPrice: 65000,
            subtotal: 65000,
          },
        ],
      },
    },
  });

  await prisma.product.update({
    where: { sku: 'AU-AIRPODSPRO' },
    data: { stock: { decrement: 1 } },
  });

  // Venta 3 - Hoy temprano
  const sale3 = await prisma.sale.create({
    data: {
      saleNumber: 'V20260219-0001',
      subtotal: 5800,
      discount: 300,
      total: 5500,
      paymentMethod: 'TRANSFER',
      status: 'COMPLETED',
      createdAt: new Date('2026-02-19T09:15:00'),
      details: {
        create: [
          {
            productId: getProduct('AU-BT-ECO').id,
            quantity: 3,
            unitPrice: 4500,
            subtotal: 13500,
          },
          {
            productId: getProduct('CB-USBC-1M').id,
            quantity: 5,
            unitPrice: 800,
            subtotal: 4000,
          },
          {
            productId: getProduct('VT-A54').id,
            quantity: 2,
            unitPrice: 400,
            subtotal: 800,
          },
        ],
      },
    },
  });

  await prisma.product.update({ where: { sku: 'AU-BT-ECO' }, data: { stock: { decrement: 3 } } });
  await prisma.product.update({ where: { sku: 'CB-USBC-1M' }, data: { stock: { decrement: 5 } } });
  await prisma.product.update({ where: { sku: 'VT-A54' }, data: { stock: { decrement: 2 } } });

  // Venta 4 - Hoy - Anulada
  const sale4 = await prisma.sale.create({
    data: {
      saleNumber: 'V20260219-0002',
      subtotal: 1200,
      discount: 0,
      total: 1200,
      paymentMethod: 'CASH',
      status: 'CANCELLED',
      cancelReason: 'Cliente cambió de opinión',
      createdAt: new Date('2026-02-19T11:00:00'),
      details: {
        create: [
          {
            productId: getProduct('FU-IP15PM-SIL').id,
            quantity: 1,
            unitPrice: 1200,
            subtotal: 1200,
          },
        ],
      },
    },
  });

  // Venta 5 - Hoy
  const sale5 = await prisma.sale.create({
    data: {
      saleNumber: 'V20260219-0003',
      subtotal: 11000,
      discount: 500,
      total: 10500,
      paymentMethod: 'CARD',
      status: 'COMPLETED',
      createdAt: new Date('2026-02-19T14:30:00'),
      details: {
        create: [
          {
            productId: getProduct('CG-65W-GAN').id,
            quantity: 1,
            unitPrice: 6500,
            subtotal: 6500,
          },
          {
            productId: getProduct('AU-BT-ECO').id,
            quantity: 1,
            unitPrice: 4500,
            subtotal: 4500,
          },
        ],
      },
    },
  });

  await prisma.product.update({ where: { sku: 'CG-65W-GAN' }, data: { stock: { decrement: 1 } } });
  await prisma.product.update({ where: { sku: 'AU-BT-ECO' }, data: { stock: { decrement: 1 } } });

  console.log(`✅ 5 ventas de ejemplo creadas`);
  console.log('');
  console.log('� TempleMobile - Seed completado!');
  console.log('');
  console.log('📊 Resumen:');
  console.log('   - 5 categorías de telefonía');
  console.log('   - 34 productos (vidrios, fundas, auriculares, cargadores, accesorios)');
  console.log('   - 5 ventas de ejemplo (1 anulada)');
  console.log('');
  console.log('🎉 ¡Listo para usar!');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
