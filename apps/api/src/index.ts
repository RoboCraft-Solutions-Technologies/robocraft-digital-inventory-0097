import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
import express from 'express';
import cors from 'cors';
import { availabilityFor } from '@robocraft/contracts';
import { PrismaClient } from '@robocraft/database';

const app = express();
const prisma = new PrismaClient();
const port = Number(process.env.PORT ?? 4000);
app.use(cors({ origin: process.env.WEB_ORIGIN?.split(',') ?? true }));
app.use(express.json());

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = req.header('x-admin-token') || req.header('authorization')?.replace('Bearer ', '');
  if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

app.get('/health', (_req, res) => res.json({ ok: true, service: 'robocraft-inventory-api' }));

app.get('/api/products', async (_req, res, next) => {
  try {
    const products = await prisma.product.findMany({ where: { status: 'PUBLISHED' }, include: { images: { orderBy: { sortOrder: 'asc' } }, variants: { where: { status: 'ACTIVE' }, include: { inventory: true } } } });
    res.json(products.map((product) => ({ ...product, variants: product.variants.map(({ inventory, ...variant }) => ({ ...variant, availability: availabilityFor(variant.id, inventory?.onHandQuantity ?? 0, inventory?.reservedQuantity ?? 0, inventory?.lowStockThreshold ?? 5) })) })));
  } catch (error) { next(error); }
});

app.get('/api/products/:slug', async (req, res, next) => {
  try {
    const product = await prisma.product.findFirst({ where: { slug: req.params.slug, status: 'PUBLISHED' }, include: { images: { orderBy: { sortOrder: 'asc' } }, variants: { where: { status: 'ACTIVE' }, include: { inventory: true } } } });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ ...product, variants: product.variants.map(({ inventory, ...variant }) => ({ ...variant, availability: availabilityFor(variant.id, inventory?.onHandQuantity ?? 0, inventory?.reservedQuantity ?? 0, inventory?.lowStockThreshold ?? 5) })) });
  } catch (error) { next(error); }
});

app.get('/api/variants/:variantId/availability', async (req, res, next) => {
  try {
    const variant = await prisma.productVariant.findFirst({ where: { id: req.params.variantId, status: 'ACTIVE', product: { status: 'PUBLISHED' } }, include: { inventory: true } });
    if (!variant) return res.status(404).json({ error: 'Variant not found' });
    res.json(availabilityFor(variant.id, variant.inventory?.onHandQuantity ?? 0, variant.inventory?.reservedQuantity ?? 0, variant.inventory?.lowStockThreshold ?? 5));
  } catch (error) { next(error); }
});

// Admin: create product
app.post('/api/admin/products', requireAdmin, async (req, res, next) => {
  try {
    const { name, slug, description, status } = req.body;
  const productId = String(req.params.id);
    const product = await prisma.product.create({ data: { name, slug, description: description ?? '', status: status ?? 'DRAFT' } });
    res.status(201).json(product);
  } catch (error) { next(error); }
});

app.patch('/api/admin/products/:id', requireAdmin, async (req, res, next) => {
  try {
    const product = await prisma.product.update({ where: { id: String(req.params.id) }, data: req.body });
    res.json(product);
  } catch (error) { next(error); }
});

// Admin: create variant with inventory
app.post('/api/admin/products/:id/variants', requireAdmin, async (req, res, next) => {
  try {
    const { sku, name, attributes, priceInPaise, onHandQuantity, lowStockThreshold } = req.body;
    const variant = await prisma.productVariant.create({
      data: {
        productId: String(req.params.id),
        sku,
        name,
        attributes: attributes ?? {},
        priceInPaise,
        inventory: { create: { onHandQuantity: onHandQuantity ?? 0, reservedQuantity: 0, lowStockThreshold: lowStockThreshold ?? 5 } }
      },
      include: { inventory: true }
    });
    if (onHandQuantity && onHandQuantity > 0) {
      await prisma.inventoryMovement.create({ data: { inventoryId: variant.inventory!.id, variantId: variant.id, type: 'INITIAL_STOCK', quantityDelta: onHandQuantity, reason: 'Initial stock' } });
    }
    res.status(201).json(variant);
  } catch (error) { next(error); }
});

// Admin: adjust stock
app.post('/api/admin/variants/:variantId/adjust-stock', requireAdmin, async (req, res, next) => {
  try {
    const { delta, reason } = req.body;
    const variant = await prisma.productVariant.findUnique({ where: { id: String(req.params.variantId) }, include: { inventory: true } });
    if (!variant || !variant.inventory) return res.status(404).json({ error: 'Variant not found' });
    const inv = variant.inventory;
    const newOnHand = inv.onHandQuantity + delta;
    if (newOnHand < inv.reservedQuantity) return res.status(400).json({ error: 'Cannot reduce below reserved' });
    if (newOnHand < 0) return res.status(400).json({ error: 'Stock cannot be negative' });
    const [updated] = await prisma.$transaction([
      prisma.inventory.update({ where: { id: inv.id }, data: { onHandQuantity: newOnHand } }),
      prisma.inventoryMovement.create({ data: { inventoryId: inv.id, variantId: variant.id, type: 'ADJUSTMENT', quantityDelta: delta, reason: reason ?? 'Adjustment' } })
    ]);
    res.json(updated);
  } catch (error) { next(error); }
});

// Admin: low/out stock view
app.get('/api/admin/inventory', requireAdmin, async (_req, res, next) => {
  try {
    const variants = await prisma.productVariant.findMany({ where: { status: 'ACTIVE' }, include: { product: true, inventory: true } });
    const rows = variants.map(v => {
      const onHand = v.inventory?.onHandQuantity ?? 0;
      const reserved = v.inventory?.reservedQuantity ?? 0;
      const available = Math.max(0, onHand - reserved);
      const threshold = v.inventory?.lowStockThreshold ?? 5;
      let status = 'HEALTHY';
      if (available === 0) status = 'OUT_OF_STOCK';
      else if (available <= threshold) status = 'LOW_STOCK';
      return { sku: v.sku, productId: v.productId, productName: v.product.name, variant: v.name, onHand, reserved, available, status };
    });
    res.json(rows);
  } catch (error) { next(error); }
});

// Admin: movements
app.get('/api/admin/movements', requireAdmin, async (_req, res, next) => {
  try {
    const movements = await prisma.inventoryMovement.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
    res.json(movements);
  } catch (error) { next(error); }
});

// Reservation: create hold
app.post('/api/reservations', async (req, res, next) => {
  try {
    const { variantId, quantity, checkoutId } = req.body;
    const variant = await prisma.productVariant.findFirst({ where: { id: String(variantId), status: 'ACTIVE', product: { status: 'PUBLISHED' } }, include: { inventory: true } });
    if (!variant || !variant.inventory) return res.status(404).json({ error: 'Variant not found' });
    const inv = variant.inventory;
    const available = inv.onHandQuantity - inv.reservedQuantity;
    if (quantity > available) return res.status(409).json({ error: 'Insufficient stock' });
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    const [reservation] = await prisma.$transaction([
      prisma.inventory.update({ where: { id: inv.id }, data: { reservedQuantity: { increment: quantity } } }),
      prisma.inventoryReservation.create({ data: { inventoryId: inv.id, variantId, checkoutId, quantity, expiresAt } }),
      prisma.inventoryMovement.create({ data: { inventoryId: inv.id, variantId, type: 'RESERVED', quantityDelta: quantity, reason: 'Checkout reservation' } })
    ]);
    res.status(201).json(reservation);
  } catch (error) { next(error); }
});

// Reservation: commit (payment confirmed)
app.post('/api/reservations/:checkoutId/commit', async (req, res, next) => {
  try {
    const reservations = await prisma.inventoryReservation.findMany({ where: { checkoutId: req.params.checkoutId, status: 'ACTIVE' } });
    await prisma.$transaction(async (tx) => {
      for (const r of reservations) {
        const inv = await tx.inventory.findUnique({ where: { id: r.inventoryId } });
        if (!inv) continue;
        await tx.inventory.update({ where: { id: r.inventoryId }, data: { onHandQuantity: { decrement: r.quantity }, reservedQuantity: { decrement: r.quantity } } });
        await tx.inventoryReservation.update({ where: { id: r.id }, data: { status: 'COMMITTED' } });
        await tx.inventoryMovement.create({ data: { inventoryId: r.inventoryId, variantId: r.variantId, type: 'COMMITTED', quantityDelta: -r.quantity, reason: 'Payment confirmed' } });
      }
    });
    res.json({ ok: true });
  } catch (error) { next(error); }
});

// Reservation: release
app.post('/api/reservations/:checkoutId/release', async (req, res, next) => {
  try {
    const reservations = await prisma.inventoryReservation.findMany({ where: { checkoutId: req.params.checkoutId, status: 'ACTIVE' } });
    await prisma.$transaction(async (tx) => {
      for (const r of reservations) {
        await tx.inventory.update({ where: { id: r.inventoryId }, data: { reservedQuantity: { decrement: r.quantity } } });
        await tx.inventoryReservation.update({ where: { id: r.id }, data: { status: 'RELEASED' } });
        await tx.inventoryMovement.create({ data: { inventoryId: r.inventoryId, variantId: r.variantId, type: 'RELEASED', quantityDelta: -r.quantity, reason: 'Reservation released' } });
      }
    });
    res.json({ ok: true });
  } catch (error) { next(error); }
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => console.log(`Inventory API listening on http://localhost:${port}`));
