import Fastify, { FastifyInstance, RouteShorthandOptions } from "fastify";
import { Server, IncomingMessage, ServerResponse } from "http";
import swaggerUi from "@fastify/swagger-ui";
import swagger from "@fastify/swagger";

const server: FastifyInstance = Fastify({});

await server.register(swagger, {
  openapi: {
    info: {
      title: "マイ練習用API",
      version: "1.0.0",
    },
  },
});

// 2. UI（見た目）の登録
await server.register(swaggerUi, {
  routePrefix: "/documentation", // ここにアクセスすると見れる
});

const opts: RouteShorthandOptions = {
  schema: {
    response: {
      200: {
        type: "object",
        properties: {
          pong: {
            type: "string",
          },
        },
      },
    },
  },
};

server.get("/ping", opts, async (request, reply) => {
  return { pong: "it worked!" };
});

const start = async () => {
  try {
    await server.listen({ port: 3000 });

    const address = server.server.address();
    const port = typeof address === "string" ? address : address?.port;
  } catch (error) {
    server.log.error(error);
    process.exit(1);
  }
};

start();
