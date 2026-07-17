import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../../generated/prisma/client.js";

const prisma = new PrismaClient({
    adapter: new PrismaPg('postgresql://postgres.drasmlicfjpefxqfrvoi:q2Cwg3Y%2Bw%2FVDN2Z@aws-1-eu-west-2.pooler.supabase.com:6543/postgres?pgbouncer=true')
});

export async function getUserInfo(phoneNumber: string, telegramId?: number) {
    return prisma.users.findFirst({
        where: {
            phone_number: phoneNumber,
        }
    })

    // if (telegramId!) {
    //     return prisma.users.findFirst({
    //         where: {
    //             phone_number: phoneNumber,
    //         }
    //     })
    // }
    //
    // return prisma.users.findFirst({
    //     where: {
    //         OR: [
    //             { telegram_id: telegramId },
    //         ]
    //     }
    // })
}
