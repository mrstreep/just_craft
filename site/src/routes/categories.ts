import type { FastifyPluginAsync } from "fastify";

export const categoriesRoute: FastifyPluginAsync = async (app) => {
    app.get('categories', async (req, res) => {

    })
}