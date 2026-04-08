import Fastify from "fastify";
const fastify = Fastify({ logger: true });

fastify.get("/HelloWorld", async function handler(request, reply) {
  return { hello: "world" };
});

try {
  fastify.listen({ port: 3000 });
} catch (error) {
  fastify.log.error(error);
  process.exit(1);
}
