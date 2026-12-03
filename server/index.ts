import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { apiRouter } from './routes.ts';
import { hasServiceRoleKey, isSupabaseConfigured } from './supabase.ts';

dotenv.config({ path: '.env.local' });
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '1mb' }));
  app.use('/api', apiRouter);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      root: rootDir,
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(rootDir, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Production build not found. Run `npm run build` first.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`🐾 暖爪领养全栈服务已启动: http://localhost:${port}`);
    if (!isSupabaseConfigured()) {
      console.warn(
        '⚠️  尚未检测到有效的 SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY，请参考 .env.example 配置环境变量。'
      );
    } else if (!hasServiceRoleKey()) {
      console.warn(
        '⚠️  当前仅配置了 SUPABASE_ANON_KEY，请在 .env.local 中填入 SUPABASE_SERVICE_ROLE_KEY 以确保后端可正常读写受 RLS 保护的表。'
      );
    } else {
      console.log('🗄️  Supabase 数据库连接已配置');
    }
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
