import { createServer } from 'node:http';
import { handleExport } from './routes/export.ts';
import { handleNotes } from './routes/notes.ts';

const PORT = Number(process.env.PORT ?? 8787);

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', `http://${request.headers.host}`);

  try {
    if (url.pathname.startsWith('/notes')) return await handleNotes(request, response, url);
    if (url.pathname.startsWith('/export')) return await handleExport(request, response, url);
    response.writeHead(404, { 'content-type': 'application/json' }).end('{"error":"not found"}');
  } catch (error) {
    console.error(error);
    response.writeHead(500, { 'content-type': 'application/json' }).end('{"error":"internal"}');
  }
});

server.listen(PORT, () => console.log(`api listening on ${PORT}`));
