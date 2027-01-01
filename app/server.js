import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const types = { html: 'text/html', js: 'text/javascript' };
let orders = 1000;

createServer(async (request, response) => {
    if (request.method === 'POST' && request.url === '/api/orders') {
        let body = '';
        for await (const chunk of request) body += chunk;
        const order = JSON.parse(body);
        if (!order.item?.length) {
            response.writeHead(400, { 'content-type': 'application/json' });
            response.end(JSON.stringify({ error: 'The order is empty' }));
            return;
        }
        orders += 1;
        response.writeHead(201, { 'content-type': 'application/json' });
        response.end(JSON.stringify({ number: orders }));
        return;
    }
    const name = request.url === '/' ? 'index.html' : request.url.slice(1);
    if (!/^[a-z]+\.(html|js)$/.test(name) || name === 'server.js') {
        response.writeHead(404).end('Not found');
        return;
    }
    const file = await readFile(new URL(name, import.meta.url));
    response.writeHead(200, { 'content-type': types[name.split('.')[1]] });
    response.end(file);
}).listen(3000, () => console.log('Paper Shop on http://localhost:3000'));
