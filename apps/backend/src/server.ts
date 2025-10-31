import Fastify from 'fastify';
import fastifyCors from '@fastify/cors';
import { registerHealthRoutes } from './routes/health.js';
import { registerMrmsRoutes } from './routes/mrms.js';

export async function createServer() {
  const server = Fastify({ logger: true });

  await server.register(fastifyCors, {
    origin: true,
    credentials: false
  });

  await registerHealthRoutes(server);
  await registerMrmsRoutes(server);

  return server;
}

