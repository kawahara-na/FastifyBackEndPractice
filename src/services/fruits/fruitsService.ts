import { GetFruitsReply } from "../../schemas/fruits/fruitsSchema.js";
import { FastifyInstance } from "fastify";

export const findFruitsById = async (
  fastify: FastifyInstance,
  fruitsId: string,
): Promise<GetFruitsReply | null> => {
  const query =
    "select fruitsId,fruitsName,fruitsInfo from fruits where fruitsId = $1";
  const value = [fruitsId];
  const { rows } = await fastify.pg.query(query, value);
  if (rows.length === 0) {
    const error = new Error(`Fruits with fruitsId ${fruitsId} not Found`);
    (error as any).statusCode = 404;
    throw error;
  }
  return rows[0];
};
