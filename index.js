import express from 'express';
import path from 'path';

const PORT = process.env.PORT || 3000;
const app = express();

const PUBLIC_DIR = path.join(import.meta.dirname, 'public');

// express.static() automatically serves index.html for a request to '/'. The extension option serves the other html files, so no need for routes. (express.static obviously serves the stylesheet as well)
app.use(express.static(PUBLIC_DIR, { extensions: ['html'] }));

app.use((req, res) => {
  res.status(404).sendFile(path.join(PUBLIC_DIR, '404.html'));
});

app.listen(PORT, (error) => {
  // This is important! Without this, any startup errors will silently fail instead of giving you a helpful error message.
  if (error) {
    throw error;
  }
  console.log(`Listening on port ${PORT}`);
});
