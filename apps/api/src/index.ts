import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
console.log('env path', path.resolve(__dirname, '../../../.env'), 'DB', !!process.env.DATABASE_URL);
import express from 'express';
import cors from 'cors';
import { availabilityFor } from '@robocraft/contracts';
import { PrismaClient } from '@robocraft/database';

const app = express();
const prisma = new PrismaClient();
const port = Number(process.env.PORT ?? 4000);
app.use(cors({ origin: process.env.WEB_ORIGIN?.split(',') ?? true }));
app.use(express.json());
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
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});
app.listen(port, () => console.log(`Inventory API listening on http://localhost:${port}`));
