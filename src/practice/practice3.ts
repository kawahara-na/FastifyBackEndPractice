//DB接続 postgres

import Fastify, { FastifyRegister, FastifyRequest } from "fastify";
import fastifyPostgres, { PostgresDb } from "@fastify/postgres";

const fastify = Fastify({
  logger: true,
});

fastify.register(fastifyPostgres, {
  user: "postgres",
  password: "admin",
  host: "localhost",
  database: "practiceDB",
  port: 5432,
});

const GetFruitsSchema = {
  querystring: {
    type: "object",
    properties: {
      fruitsId: { type: "string" },
    },
    require: ["userId"],
  },
};

interface GetFruitsRequest {
  Querystring: {
    userId: string;
  };
}

try {
  await fastify.listen({ port: 3000 });
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
