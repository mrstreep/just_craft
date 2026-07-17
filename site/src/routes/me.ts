import type { FastifyPluginAsync } from "fastify";
import {getUserInfo} from "../services/me.js";

type MeQuery = {
    phoneNumber: string,
    telegramId: string;
};

type MeRoute = {
    Querystring: MeQuery,
}

export const meRoute: FastifyPluginAsync = async (app) => {
    app.get<MeRoute>('/me', async (req, res) => {
        console.log(req.query);
        const { telegramId, phoneNumber } = req.query;

        const user = await getUserInfo(phoneNumber, Number(telegramId))
        console.log(user);

        return user;
    })
}