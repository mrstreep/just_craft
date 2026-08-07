// import users from './users.json' with { type: 'json' };
import { PrismaClient, Prisma } from './generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

// console.log('🔄 Подготовка данных...');

// function importUsers() {
//   const preparedData = users.map((user) => {
//     const points = Number(user.points.earnedPoints) - Number(user.points.usedPoints);
//
//     let birthday = null;
//     if (user.birthday?.year && user.birthday.month && user.birthday.day) {
//       console.log(user.birthday);
//       const date = new Date(Number(user.birthday.year), Number(user.birthday.month) - 1, Number(user.birthday.day));
//       birthday = date.toISOString();
//     }
//
//     return {
//       user_id: user.id,
//       organization_id: user.organizationId,
//       name: user.name,
//       birthday: birthday,
//       phone_number: user.phone,
//       gender: user.gender ? user.gender : null,
//       is_deleted: user.isDeleted,
//       has_digital_card: user.hasDigitalCard,
//       creation_data: new Date(user.creationDate),
//       points: points
//     }
//   });
//
//   console.log(`📦 Готово к импорту: ${preparedData.length} записей`);
//
//   const prisma = new PrismaClient({
//       adapter: new PrismaPg('postgresql://postgres.drasmlicfjpefxqfrvoi:q2Cwg3Y%2Bw%2FVDN2Z@aws-1-eu-west-2.pooler.supabase.com:6543/postgres?pgbouncer=true')
//   });
//
//   async function importData() {
//     const result = await prisma.users.createMany({
//       data: preparedData,
//       skipDuplicates: true,
//     });
//
//     console.log(`Импортировано записей: ${result.count}`);
//   }
//
//   importData()
//     .catch(e => console.error('❌ Ошибка:', e))
//     .finally(async () => await prisma.$disconnect());
// }

// importUsers();
