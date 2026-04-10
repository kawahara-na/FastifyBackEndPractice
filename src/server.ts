import Fastify, { FastifyInstance } from "fastify";
import swaggerUi from "@fastify/swagger-ui";
import swagger from "@fastify/swagger";


const fastifyServer: FastifyInstance = Fastify({ logger:true});

await fastifyServer.register(swagger, {
  openapi: {
    info: {
      title: "練習用API",
      version: "1.0.0",
    },
  },
});

// 2. UI（見た目）の登録
await fastifyServer.register(swaggerUi, {
  routePrefix: "/documentation", // ここにアクセスすると見れる
});

try {
  fastifyServer.listen({ port: 3000 });
} catch (error) {
  fastifyServer.log.error(error);
  process.exit(1);
}
