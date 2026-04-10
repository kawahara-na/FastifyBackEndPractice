import { FastifySchema } from "fastify";

const GetFruitsSchema: FastifySchema = {
  querystring: {
    type: "object",
    properties: {
      fruitsId: { type: "string" },
    },
    required: ["fruitsId"],
  },
};

export interface GetFruitsRequest {
  Querystring: {
    fruitsId: string;
  };
}

export interface GetFruitsReply {
  fruitsId: string;
  fruitsName: string;
  fruitsInfo: string;
}

export default { GetFruitsSchema };
