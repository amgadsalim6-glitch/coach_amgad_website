import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { db } from './db';

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  return process.env.SESSION_SECRET?.trim() || EPHEMERAL_SECRET;
}

function getEnvAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE?.trim() || '';
}

function hashPasswordScrypt(password: string, saltHex: string): Buffer {
  return crypto.scryptSync(password, saltHex, 64);
}

export function getAdminAuthStatus(): { setupRequired: boolean; envOverrideActive: boolean } {
  const envPass = getEnvAdminPasscode();
  if (envPass.length > 0) {
    return { setupRequired: false, envOverrideActive: true };
  }
  const existing = db.prepare('SELECT id FROM admin_auth WHERE id = 1').get();
  return {
    setupRequired: !existing,
    envOverrideActive: false,
  };
}

export function claimInitialAdminPassword(password: string): { ok: boolean; error?: string } {
  const envPass = getEnvAdminPasscode();
  if (envPass.length > 0) {
    return { ok: false, error: 'تم تعيين كلمة مرور الإدارة عبر متغيرات البيئة.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPasswordScrypt(password, salt).toString('hex');
  const now = new Date().toISOString();

  // Atomic check-and-insert to lock setup once claimed
  const tx = db.transaction(() => {
    const existing = db.prepare('SELECT id FROM admin_auth WHERE id = 1').get();
    if (existing) {
      return false;
    }
    db.prepare(
      'INSERT INTO admin_auth (id, password_hash, salt, created_at) VALUES (1, ?, ?, ?)',
    ).run(hash, salt, now);
    return true;
  });

  const inserted = tx();
  if (!inserted) {
    return { ok: false, error: 'تم إعداد حساب الإدارة مسبقاً.' };
  }
  return { ok: true };
}

export function verifyAdminPassword(password: string): boolean {
  const envPass = getEnvAdminPasscode();
  if (envPass.length > 0) {
    const a = crypto.createHash('sha256').update(password).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }

  const row = db.prepare('SELECT password_hash, salt FROM admin_auth WHERE id = 1').get() as
    | { password_hash: string; salt: string }
    | undefined;
  if (!row) {
    return false;
  }

  const candidate = hashPasswordScrypt(password, row.salt);
  const stored = Buffer.from(row.password_hash, 'hex');
  if (candidate.length !== stored.length) {
    return false;
  }
  return crypto.timingSafeEqual(candidate, stored);
}

export function issueAdminToken(): string {
  const payload = {
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
    jti: crypto.randomUUID(),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

export function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Invalid or expired session token' });
    return;
  }
  next();
}
