import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

const app = express();

// express.static() automatically serves index.html for a request to /
app.use(express.static(path.join(__dirname, 'public')));

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/contact-me', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact-me.html'));
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(PORT, (error) => {
  // This is important! Without this, any startup errors will silently fail instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`Listening on port ${PORT}`);
});
