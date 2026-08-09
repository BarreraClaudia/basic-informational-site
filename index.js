import { createServer } from 'node:http';
import fs from 'fs/promises';
import url from 'url';
import path from 'path';

const port = process.env.PORT || 3000;

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, 'public');

const pageRoutes = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact-me': 'contact-me.html',
};

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
};

const server = createServer(async (req, res) => {
  if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('Method Not Allowed');
    return;
  }

  // if the URL matches a known page route, use that mapped filename. otherwise, treat the URL itself as a path inside public/ (so /style.css is public/style.css)
  const relativePath = pageRoutes[req.url] || req.url;
  const filePath = path.join(publicDir, relativePath);

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  try {
    const data = await fs.readFile(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  } catch (error) {
    // ENOENT is node's specific "file/path doesn't exist" error code
    if (error.code === 'ENOENT') {
      const notFoundData = await fs.readFile(path.join(publicDir, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(notFoundData);
    } else {
      console.error(error);
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Server Error');
    }
  }
});

server.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
