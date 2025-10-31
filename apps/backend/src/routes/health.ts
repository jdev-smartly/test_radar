import type { FastifyInstance } from 'fastify';

export async function registerHealthRoutes(server: FastifyInstance) {
  server.get('/health', async (_req, reply) => {
    return reply.send({ status: 'ok' });
  });
}

