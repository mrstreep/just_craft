import cron from 'node-cron';
import { Prisma, PrismaClient } from "../../../generated/prisma/client.js";
import type { KonturProductsResponse, RestProductsResponse } from "./types.js";
import { PrismaPg } from "@prisma/adapter-pg";

let isSynced = false;

cron.schedule('*/5 * * * *', async () => {
    console.log('i\'m started!')
    if (isSynced) {
        console.log('syncing right now');
        return;
    }

    isSynced = true;

    try {
        const productsData = await fetch('https://api.kontur.ru/market/v1/shops/8fe5cf98-49a8-431d-88ac-e4a83fd95f75/products', {
            headers: {
                'x-kontur-apikey': '62ade162-1da3-37f4-fb54-afbc4ea5aecc'
            },
        });
        const products: KonturProductsResponse = await productsData.json();

        const restData = await fetch('https://api.kontur.ru/market/v1/shops/8fe5cf98-49a8-431d-88ac-e4a83fd95f75/product-rests', {
            headers: {
                'x-kontur-apikey': '62ade162-1da3-37f4-fb54-afbc4ea5aecc'
            },
        });
        const rest: RestProductsResponse = await restData.json();


        const preparedData = products.items.map((item) => {
            const inventory = rest.items.find((rest) => rest.productId === item.id);

            return {
                product_id: item.id,
                name_official: item.name,
                name: null,
                price: item.sellPricePerUnit ? parseFloat(item.sellPricePerUnit.replace(',', '.')) : 0,
                product_type: item.productType,
                shop_id: item.shopId,
                rest: inventory ? inventory.rest : 0
            };
        });

        const prisma = new PrismaClient({
            adapter: new PrismaPg('postgresql://postgres.drasmlicfjpefxqfrvoi:q2Cwg3Y%2Bw%2FVDN2Z@aws-1-eu-west-2.pooler.supabase.com:6543/postgres?pgbouncer=true')
        });

        async function importData() {
            await prisma.$executeRaw`
              INSERT INTO products (product_id, name_official, name, product_type, shop_id, rest, price)
              VALUES ${Prisma.join(preparedData.map(item =>
                    Prisma.sql`(${item.product_id}, ${item.name_official}, ${item.name}, ${item.product_type}, ${item.shop_id}, ${item.rest}, ${item.price})`
                ))}
              ON CONFLICT (product_id) DO UPDATE SET
                rest = EXCLUDED.rest,
                price = EXCLUDED.price,
                name_official = EXCLUDED.name_official,
                updated_at = now()
            `
        }

        importData()
            .catch(e => console.error('❌ Ошибка:', e))
            .finally(async () => await prisma.$disconnect());
    } catch(err) {
        console.error('Cron dropped with error!', err);
    } finally {
        isSynced = false;
        console.log('that\'s all!');
    }
})