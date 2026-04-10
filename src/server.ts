import Fastify, { FastifyInstance } from "fastify";
import swaggerUi from "@fastify/swagger-ui";
import swagger from "@fastify/swagger";
import cors from "@fastify/cors";
import fastifyPostgres from "@fastify/postgres";
import fruitsRoutes from "./controllers/routes/fruitsRoutes.js";

const fastifyServer: FastifyInstance = Fastify({ logger: true });

await fastifyServer.register(swagger, {
  openapi: {
    info: {
      title: "練習用API",
      version: "1.0.0",
    },
  },
});

await fastifyServer.register(swaggerUi, {
  routePrefix: "/documentation",
});

await fastifyServer.register(cors, {
  origin:true,
  methods:['GET','POST','PUT','DELETE','UPDATE','PATCH']
});

await fastifyServer.register(fastifyPostgres, {
  user: "postgres",
  password: "admin",
  host: "localhost",
  database: "practiceDB",
  port: 5432,
});

await fastifyServer.register(fruitsRoutes);

try {
  await fastifyServer.listen({ port: 3000 });
} catch (error) {
  fastifyServer.log.error(error);
  process.exit(1);
}
