import 'dotenv/config';

import Fastify from 'fastify';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findAllProducts } from "./site/src/services/products.js";
import {productRoute} from "./site/src/routes/product.js";
import {meRoute} from "./site/src/routes/me.js";
import {categoriesRoute} from "./site/src/routes/categories.js";
import {bookingRoute} from "./site/src/routes/booking.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const siteDir = path.join(__dirname, 'site');

const app = Fastify({
    logger: true,
});

console.log('ENV:', process.env.DATABASE_URL)

app.register(productRoute);
app.register(meRoute);
// app.register(categoriesRoute);
// app.register(bookingRoute);

app.get('/', async (_req, res) => {
    const html = await readFile(path.join(siteDir, 'view.html'), 'utf-8');

    return res
        .type('text/html; charset=utf-8')
        .send(html);
});

// app.get<ProductsRoute>('/product', async (req, res) => {
// })

app.get('/style.css', async (_req, res) => {
    const css = await readFile(path.join(siteDir, 'style.css'), 'utf-8');

    return res
        .type('text/css; charset=utf-8')
        .send(css);
});

app.get('/hello', async () => {
    return { message: 'hello, server!' };
});

const start = async () => {
    try {
        await app.listen({ port: 3000, host: '127.0.0.1' });
    } catch (error) {
        app.log.error(error);
        process.exit(1);
    }
}

await start();
