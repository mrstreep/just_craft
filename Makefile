cert:
	bash ./scripts/generate-localhost-cert.sh

start:
	node --loader ts-node/esm index.ts

test:
	node --loader ts-node/esm test.ts

cron:
	npx tsx ./site/src/cron/cron.ts

bot:
	node --loader ts-node/esm bot.ts

start2:
	npx tsx index.ts



db:
	prisma db pull
	prisma generate

