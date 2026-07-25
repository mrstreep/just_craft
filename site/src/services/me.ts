import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../../generated/prisma/client.js";

const prisma = new PrismaClient({
    adapter: new PrismaPg(process.env.DATABASE_URL!)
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
