import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import contentRoutes from './routes/content.js';
import submissionRoutes from './routes/submissions.js';
import { query } from './db/pool.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

/* ------------------------------------------------------------ api */
app.get('/api/health', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ ok: true, database: 'up' });
  } catch (error) {
    res.status(503).json({ ok: false, database: 'down', error: error.message });
  }
});

app.use('/api', contentRoutes);
app.use('/api', submissionRoutes);
app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'no such endpoint' }));

/* ------------------------------------------------------- front end */
// In production Express serves the built React app, so the whole PERN stack
// runs from one port.
const dist = path.resolve(here, '../../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
    res.sendFile(path.join(dist, 'index.html'));
  });
}

/* ---------------------------------------------------------- errors */
app.use((error, req, res, next) => {
  console.error('[api]', error);
  res.status(500).json({ ok: false, error: 'internal server error' });
});

app.listen(port, '127.0.0.1', () => {
  const mode = fs.existsSync(dist) ? `serving ${dist}` : 'API only (run the Vite dev server for the front end)';
  console.log(`design studio API on http://127.0.0.1:${port} - ${mode}`);
});
