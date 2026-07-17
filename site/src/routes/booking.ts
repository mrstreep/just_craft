import type { FastifyPluginAsync } from "fastify";

export const bookingRoute: FastifyPluginAsync = async (app) => {
    app.get('booking', async (req, res) => {

    })
}