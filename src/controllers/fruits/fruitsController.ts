import fastify, { FastifyReply, FastifyRequest } from "fastify";
import {
  GetFruitsReply,
  GetFruitsRequest,
} from "../../schemas/fruits/fruitsSchema.js";
import * as fruitsService from "../../services/fruits/fruitsService.js";

const getFruitsHandler = async (
  req: FastifyRequest<GetFruitsRequest>,
  reply: FastifyReply,
) => {
  const fruitsId: string = req.query.fruitsId;
  const fruits = await fruitsService.findFruitsById(req.server, fruitsId);
  reply.code(200)
  return reply.send(fruits);
};

export default getFruitsHandler;
