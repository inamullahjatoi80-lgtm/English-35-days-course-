import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_GRADES = new Set([
  'اولیٰ',
  'ثانیہ',
  'ثالثہ',
  'رابعہ',
  'خامسہ',
  'سادسہ',
  'سابعہ',
  'دورۂ حدیث',
  'دیگر',
]);

// Simple in-memory sliding-window rate limiter per IP for public admission submissions
const rateBucket = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 15;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBucket.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBucket.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBucket.set(ip, recent);
  return false;
}

let cachedSupabase: { cacheKey: string; client: SupabaseClient } | null = null;

const DEFAULT_SUPABASE_URL = 'https://ovogsqwnnssxkhppuwag.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_B6l4FC-Lplj0vQ-AfgE4dw_SH5Z9iDp';

function normalizeSupabaseUrl(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return DEFAULT_SUPABASE_URL;
  const candidate = /^[a-z0-9]{12,32}$/i.test(trimmed)
    ? `https://${trimmed}.supabase.co`
    : trimmed;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' || !parsed.hostname.endsWith('.supabase.co')) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function getSupabaseConfig(): {
  url: string;
  key: string;
  keyKind: 'sb_secret' | 'sb_publishable' | 'jwt';
} {
  const envSecret = process.env.SUPABASE_SECRET_KEY?.trim() || '';
  const envPublishable = process.env.SUPABASE_PUBLISHABLE_KEY?.trim() || '';

  if (envSecret && !envSecret.startsWith('sb_publishable_')) {
    const url = normalizeSupabaseUrl(process.env.SUPABASE_URL) || DEFAULT_SUPABASE_URL;
    return {
      url,
      key: envSecret,
      keyKind: envSecret.startsWith('sb_secret_') ? 'sb_secret' : 'jwt',
    };
  }

  return {
    url: DEFAULT_SUPABASE_URL,
    key: envPublishable || DEFAULT_SUPABASE_PUBLISHABLE_KEY,
    keyKind: 'sb_publishable',
  };
}

function getSupabaseAdmin(): {
  client: SupabaseClient;
  keyKind: 'sb_secret' | 'sb_publishable' | 'jwt';
} {
  const { url, key, keyKind } = getSupabaseConfig();

  const cacheKey = `${url}|${key}`;
  if (cachedSupabase && cachedSupabase.cacheKey === cacheKey) {
    return { client: cachedSupabase.client, keyKind };
  }

  const isOpaqueKey = key.startsWith('sb_secret_') || key.startsWith('sb_publishable_');

  const client = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: isOpaqueKey
      ? {
          fetch: (input, init) => {
            const headers = new Headers(init?.headers);
            if (!headers.has('apikey')) {
              headers.set('apikey', key);
            }
            const authHeader = headers.get('Authorization') || headers.get('authorization');
            if (authHeader === `Bearer ${key}`) {
              headers.delete('Authorization');
              headers.delete('authorization');
            }
            return fetch(input, { ...init, headers });
          },
        }
      : undefined,
  });

  cachedSupabase = { cacheKey, client };
  return { client, keyKind };
}

interface ValidatedAdmission {
  name: string;
  father_name: string;
  grade: string;
  madrasa: string;
  age: number;
  mobile: string;
}

const PNG_PREFIX = 'data:image/png;base64,';
const MAX_SLIP_BYTES = 1_500_000;

function extractValidatedPngBuffer(rawSlip: unknown): Buffer | null {
  if (typeof rawSlip !== 'string' || !rawSlip.startsWith(PNG_PREFIX)) {
    return null;
  }
  const b64 = rawSlip.slice(PNG_PREFIX.length);
  if (!/^[A-Za-z0-9+/=]+$/.test(b64)) {
    return null;
  }
  const buf = Buffer.from(b64, 'base64');
  if (buf.length === 0 || buf.length > MAX_SLIP_BYTES) {
    return null;
  }
  // Verify PNG magic signature (89 50 4E 47 0D 0A 1A 0A)
  const isPng =
    buf.length > 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47;
  return isPng ? buf : null;
}

function validateAdmissionPayload(body: unknown): {
  data?: ValidatedAdmission;
  slipBuffer?: Buffer | null;
  error?: string;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'فارم کی تفصیلات درست نہیں ہیں۔' };
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const fatherName = typeof raw.fatherName === 'string' ? raw.fatherName.trim() : '';
  const grade = typeof raw.grade === 'string' ? raw.grade.trim() : '';
  const madrasa = typeof raw.madrasa === 'string' ? raw.madrasa.trim() : '';
  const ageRaw = typeof raw.age === 'number' ? raw.age : Number(raw.age);
  const mobile = typeof raw.mobile === 'string' ? raw.mobile.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return { error: 'براہِ کرم اپنا درست نام لکھیں۔' };
  }
  if (fatherName.length < 2 || fatherName.length > 120) {
    return { error: 'براہِ کرم ولدیت کا درست نام لکھیں۔' };
  }
  if (!ALLOWED_GRADES.has(grade)) {
    return { error: 'براہِ کرم فہرست میں سے درست درجہ منتخب کریں۔' };
  }
  if (madrasa.length < 2 || madrasa.length > 180) {
    return { error: 'براہِ کرم مدرسے کا درست نام لکھیں۔' };
  }
  if (!Number.isInteger(ageRaw) || ageRaw < 10 || ageRaw > 60) {
    return { error: 'عمر 10 سے 60 سال کے درمیان ہونی چاہیے۔' };
  }
  if (!/^03\d{9}$/.test(mobile)) {
    return { error: 'براہِ کرم درست پاکستانی موبائل نمبر درج کریں (مثال: 03113238021)۔' };
  }

  return {
    data: {
      name,
      father_name: fatherName,
      grade,
      madrasa,
      age: ageRaw,
      mobile,
    },
    slipBuffer: extractValidatedPngBuffer(raw.slipDataUrl),
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '2mb' }));

  // Server-side admission submission endpoint backed by Supabase
  app.post('/api/admissions', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        saved: false,
        error: 'بہت زیادہ درخواستیں موصول ہوئیں، براہِ کرم چند منٹ بعد کوشش کریں۔',
      });
      return;
    }

    const { data, slipBuffer, error } = validateAdmissionPayload(req.body);
    if (!data || error) {
      res.status(400).json({
        ok: false,
        saved: false,
        error: error || 'فارم کا ڈیٹا درست نہیں ہے۔',
      });
      return;
    }

    const { client: supabase, keyKind } = getSupabaseAdmin();

    try {
      const admissionId = crypto.randomUUID();
      const { error: dbError } = await supabase
        .from('admissions')
        .insert([{ id: admissionId, ...data }]);

      if (dbError) {
        console.error('Supabase insert error:', dbError.code || 'UNKNOWN', dbError.message || '');
        let userMessage = 'Supabase میں ڈیٹا محفوظ کرنے میں مسئلہ پیش آیا۔';
        if (dbError.code === '42P01' || dbError.code === 'PGRST205') {
          userMessage = 'Supabase میں admissions ٹیبل موجود نہیں — براہِ کرم SQL Editor میں supabase-schema.sql چلائیں۔';
        } else if (dbError.code === '42501' || dbError.code === 'PGRST301') {
          userMessage =
            keyKind === 'sb_publishable'
              ? 'Secrets میں Publishable Key لگی ہوئی ہے؛ براہِ کرم Secret Key (sb_secret_) لگائیں یا Insert پالیسی چلائیں۔'
              : 'Supabase Secret Key یا اجازت (permissions) درست نہیں ہیں۔';
        }
        res.status(502).json({
          ok: false,
          saved: false,
          error: userMessage,
        });
        return;
      }

      let slipSaved = false;
      if (slipBuffer) {
        const slipPath = `slips/${admissionId}.png`;
        const { error: storageError } = await supabase.storage
          .from('admission-slips')
          .upload(slipPath, slipBuffer, {
            contentType: 'image/png',
            upsert: false,
          });

        if (!storageError) {
          slipSaved = true;
          await supabase
            .from('admissions')
            .update({ slip_path: slipPath })
            .eq('id', admissionId);
        }
      }

      res.status(201).json({
        ok: true,
        saved: true,
        slipSaved,
        id: admissionId,
      });
    } catch {
      console.error('Unexpected Supabase request failure');
      res.status(502).json({
        ok: false,
        saved: false,
        error: 'ڈیٹا بیس سے رابطے میں عارضی دشواری پیش آئی۔',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
});
