import type { FastifyPluginAsync } from "fastify";
import {findAllProducts} from "../services/products.js";

type ProductsQuery = {
    type_id: string,
    page: string,
    limit: string,
};

type ProductsRoute = {
    Querystring: ProductsQuery,
}

export const productRoute: FastifyPluginAsync = async (app) => {
    app.get<ProductsRoute>('/product', async (req, res) => {
        // const { type_id, page, limit } = req.query;
        const { page, limit } = req.query;
        const type_id = 5;

        const data = await findAllProducts(
            Number(type_id),
            page ? Number(page) : 1,
            limit ? Number(limit) : 20
        );
        console.log(data);
        return data;
    })
}