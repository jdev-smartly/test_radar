import { createServer } from './server.js';

async function main() {
  const port = Number(process.env.PORT || 8080);
  const server = await createServer();
  try {
    await server.listen({ port, host: '0.0.0.0' });
    server.log.info(`Backend listening on http://localhost:${port}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

main();

