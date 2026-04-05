import { Bot, Keyboard } from "grammy";
import { PrismaClient } from "./generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import { BotButtons } from "./commands.ts";

const prisma = new PrismaClient({
    adapter: new PrismaPg('postgresql://postgres.drasmlicfjpefxqfrvoi:q2Cwg3Y%2Bw%2FVDN2Z@aws-1-eu-west-2.pooler.supabase.com:6543/postgres?pgbouncer=true')
});

const bot = new Bot("8265222523:AAHXmVf6_zIqtzBmpe811OpUz96-bPAGWr8");

const shareContactKeyboard = new Keyboard()
    .requestContact('Поделиться номером телефона')
    .resized()
    .oneTime();

const mainKeyboard = new Keyboard()
    .text("Получить пользователей")
    .row()
    .text("Получить товары")
    .resized();

await bot.api.setMyCommands([
    { command: 'start', description: 'Start the bot' },
    { command: 'help', description: 'Get help information' },
]);

bot.command("start", async (ctx) => {
    await ctx.reply("Привет! Давай знакомиться. Нажми на кнопку для регистрации или авторизации:", {
        reply_markup: shareContactKeyboard,
    });
});

// bot.hears(BotButtons.GetUsers, async (ctx) => {
//     const response = await fetch('https://api.kontur.ru/market/v1/organizations/6f177460-4383-4afe-96a5-edabc6552e48/customers?limit=5', {
//         headers: {
//             'x-kontur-apikey': '62ade162-1da3-37f4-fb54-afbc4ea5aecc'
//         },      
//     });

//     const result = await response.json();
//     await ctx.reply(JSON.stringify(result, null, 2));
// });

// bot.hears(BotButtons.GetProducts, async (ctx) => {
//     const count = await prisma.products.count();
//     const items = await prisma.products.findMany({
//         take: 5
//     });

//     const productList = items
//         .map((item) => `${item.name_official}, остатки: ${item.rest}`)
//         .join('\n');

//     await ctx.reply(`Всего товаров: ${count}. Первые 5 товаров:\n${productList}`);
// });

// bot.on("message", async (ctx) => {
//     await ctx.reply("Выберите опцию в меню ниже:", {
//         reply_markup: mainKeyboard
//     });
// });

bot.on('message:contact', async (ctx) => {
    const contact = ctx.message?.contact;
    console.log(contact);
    if (!contact) {
        await ctx.reply('Не удалось поделиться контактом. Попробуйте еще раз', {
            reply_markup: shareContactKeyboard
        });
        return;
    }

    const user = await prisma.users.findFirst({
        where: {
            phone_number: contact.phone_number
        }
    });
    if (!user) {
        await ctx.reply('Ой! Похоже мы не знакомы');
        return;
    }

    await ctx.reply(`Пользователь: ${user.name}, номер телефона: ${user.phone_number}, кол-во баллов: ${user.points}`);
});

bot.on("callback_query:data", async (ctx) => {
    console.log("Данные колбэка:", ctx.callbackQuery.data);
    await ctx.answerCallbackQuery();
});

bot.start();