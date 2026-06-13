import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join, dirname, basename, extname } from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'hermes-dashboard-secret-change-in-production';
const PASSWORD_HASH = process.env.PASSWORD_HASH || ''; // Set via env, bcrypt hash of password

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Paths
const HERMES_HOME = '/home/charl/.hermes';
const MEMORIES_DIR = join(HERMES_HOME, 'memories');
const SESSIONS_DIR = join(HERMES_HOME, 'sessions');
const BACKUP_DIR = '/home/charl/hermes-backups';

// Auth middleware
const authenticateToken = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// Schemas
const loginSchema = z.object({
  password: z.string().min(1)
});

const fileWriteSchema = z.object({
  path: z.string(),
  content: z.string()
});

// Auth routes
app.post('/api/auth/login', async (req, res) => {
  try {
    const { password } = loginSchema.parse(req.body);
    
    if (!PASSWORD_HASH) {
      return res.status(500).json({ error: 'Server not configured: PASSWORD_HASH not set' });
    }
    
    const valid = await bcrypt.compare(password, PASSWORD_HASH);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid password' });
    }
    
    const token = jwt.sign({ authenticated: true }, JWT_SECRET, { expiresIn: '24h' });
    res.cookie('token', token, {
      httpOnly: true,
      secure: false, // Set true in production with HTTPS
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000
    });
    res.json({ success: true });
  } catch (e) {
    res.status(400).json({ error: 'Invalid request' });
  }
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

app.get('/api/auth/status', authenticateToken, (req, res) => {
  res.json({ authenticated: true });
});

// File reading utilities
function readTextFile(filePath: string): string {
  try {
    if (!existsSync(filePath)) {
      return '';
    }
    return readFileSync(filePath, 'utf-8');
  } catch {
    return '';
  }
}

function listFiles(dir: string, extensions: string[] = []): Array<{ name: string; path: string; size: number; mtime: Date }> {
  try {
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .filter(f => extensions.length === 0 || extensions.some(e => f.endsWith(e)))
      .map(f => {
        const fullPath = join(dir, f);
        const stat = statSync(fullPath);
        return { name: f, path: fullPath, size: stat.size, mtime: stat.mtime };
      })
      .sort((a, b) => b.mtime.getTime() - a.mtime.getTime());
  } catch {
    return [];
  }
}

// File API routes
app.get('/api/files/soul', authenticateToken, (req, res) => {
  const content = readTextFile(join(HERMES_HOME, 'SOUL.md'));
  res.json({ path: 'SOUL.md', content });
});

app.get('/api/files/memory', authenticateToken, (req, res) => {
  const content = readTextFile(join(MEMORIES_DIR, 'MEMORY.md'));
  res.json({ path: 'MEMORY.md', content });
});

app.get('/api/files/user', authenticateToken, (req, res) => {
  const content = readTextFile(join(MEMORIES_DIR, 'USER.md'));
  res.json({ path: 'USER.md', content });
});

app.get('/api/files/config', authenticateToken, (req, res) => {
  const content = readTextFile(join(HERMES_HOME, 'config.yaml'));
  res.json({ path: 'config.yaml', content });
});

app.get('/api/files/sessions', authenticateToken, (req, res) => {
  const files = listFiles(SESSIONS_DIR, ['.jsonl', '.json']);
  res.json({ files });
});

app.get('/api/files/backups', authenticateToken, (req, res) => {
  const files = listFiles(BACKUP_DIR, ['.jsonl', '.json', '.tar.gz']);
  res.json({ files });
});

app.get('/api/files/session/:filename', authenticateToken, (req, res) => {
  const filename = req.params.filename;
  // Security: prevent path traversal
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return res.status(400).json({ error: 'Invalid filename' });
  }
  const content = readTextFile(join(SESSIONS_DIR, filename));
  res.json({ filename, content });
});

app.get('/api/files/backup/:filename', authenticateToken, (req, res) => {
  const filename = req.params.filename;
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return res.status(400).json({ error: 'Invalid filename' });
  }
  const content = readTextFile(join(BACKUP_DIR, filename));
  res.json({ filename, content });
});

// Write file (for restore)
app.post('/api/files/write', authenticateToken, (req, res) => {
  try {
    const { path: filePath, content } = fileWriteSchema.parse(req.body);
    
    // Security: only allow writing to specific directories
    const allowedDirs = [MEMORIES_DIR, HERMES_HOME, BACKUP_DIR];
    const isAllowed = allowedDirs.some(dir => filePath.startsWith(dir));
    
    if (!isAllowed) {
      return res.status(403).json({ error: 'Write not allowed to this path' });
    }
    
    writeFileSync(filePath, content, 'utf-8');
    res.json({ success: true });
  } catch (e) {
    res.status(400).json({ error: 'Invalid request' });
  }
});

// Create backup
app.post('/api/backup/create', authenticateToken, (req, res) => {
  try {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupName = `hermes-backup-${timestamp}.jsonl`;
    const backupPath = join(BACKUP_DIR, backupName);
    
    // Ensure backup dir exists
    if (!existsSync(BACKUP_DIR)) {
      require('fs').mkdirSync(BACKUP_DIR, { recursive: true });
    }
    
    // Export sessions using hermes CLI
    const { execSync } = require('child_process');
    execSync(`hermes sessions export ${backupPath}`, { stdio: 'pipe' });
    
    res.json({ success: true, backup: backupName });
  } catch (e) {
    res.status(500).json({ error: 'Backup failed' });
  }
});

// Download file
app.get('/api/download/:type/:filename', authenticateToken, (req, res) => {
  const { type, filename } = req.params;
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return res.status(400).json({ error: 'Invalid filename' });
  }
  
  let filePath = '';
  switch (type) {
    case 'session':
      filePath = join(SESSIONS_DIR, filename);
      break;
    case 'backup':
      filePath = join(BACKUP_DIR, filename);
      break;
    default:
      return res.status(400).json({ error: 'Invalid type' });
  }
  
  if (!existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' });
  }
  
  res.download(filePath);
});

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, '../dist')));
  app.get('*', (req, res) => {
    res.sendFile(join(__dirname, '../dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  if (!PASSWORD_HASH) {
    console.warn('WARNING: PASSWORD_HASH not set! Set it with: echo -n "yourpassword" | npx bcrypt');
  }
});

export default app;