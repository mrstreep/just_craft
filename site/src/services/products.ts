import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../../generated/prisma/client.js";

const prisma = new PrismaClient({
    adapter: new PrismaPg('postgresql://postgres.drasmlicfjpefxqfrvoi:q2Cwg3Y%2Bw%2FVDN2Z@aws-1-eu-west-2.pooler.supabase.com:6543/postgres?pgbouncer=true')
});

export async function findAllProducts(type: number, page: number = 1, limit: number = 20) {
    const [data, total] = await Promise.all([
        prisma.products.findMany({
            where: {
                product_type_id: type,
            },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.products.count({
            where: {
                product_type_id: type,
            }
        })
    ]);

    return { data, total, page, limit };
}
