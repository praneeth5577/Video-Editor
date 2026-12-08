import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { handleContactHttp } from './contactHandler.js';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'praneeth-portfolio-backend',
    smtpConfigured: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
  });
});

app.post('/api/contact', (req, res) =>
  handleContactHttp(req, res, { allowFileStorage: true })
);

const distDir = path.resolve(process.cwd(), 'dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`[backend] Contact API running on http://localhost:${PORT}`);
});
