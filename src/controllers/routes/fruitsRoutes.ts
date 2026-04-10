import { FastifyInstance } from "fastify";
import GetFruitsSchema from "../../schemas/fruits/fruitsSchema.js";
import getFruitsHandler from "../fruits/fruitsController.js";

const fruitsRoutes = async (fastify: FastifyInstance) => {
  fastify.get(
    "/fruits",
    {
      schema: GetFruitsSchema,
    },
    getFruitsHandler,
  );
};
export default fruitsRoutes;
