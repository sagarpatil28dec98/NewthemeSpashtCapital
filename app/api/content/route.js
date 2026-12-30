import { NextResponse } from 'next/server';
import { Pool } from 'pg';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'site-content.json');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

let pool;
function getPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    });
  }
  return pool;
}

async function ensureTable(db) {
  await db.query(`
    CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY DEFAULT 1,
      data JSONB NOT NULL,
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function GET() {
  try {
    const db = getPool();
    if (db) {
      await ensureTable(db);
      const { rows } = await db.query('SELECT data FROM site_content WHERE id = 1');
      return NextResponse.json(rows[0]?.data || {}, { headers: corsHeaders });
    }
    if (!fs.existsSync(DATA_FILE)) {
      return NextResponse.json({}, { headers: corsHeaders });
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return NextResponse.json(JSON.parse(raw), { headers: corsHeaders });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to read content' }, { status: 500, headers: corsHeaders });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const db = getPool();
    if (db) {
      await ensureTable(db);
      await db.query(
        `INSERT INTO site_content (id, data, updated_at)
         VALUES (1, $1::jsonb, NOW())
         ON CONFLICT (id) DO UPDATE SET data = $1::jsonb, updated_at = NOW()`,
        [JSON.stringify(body)]
      );
      return NextResponse.json({ ok: true, storage: 'postgres', savedAt: new Date().toISOString() }, { headers: corsHeaders });
    }
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(body, null, 2), 'utf-8');
    return NextResponse.json({ ok: true, storage: 'json', savedAt: new Date().toISOString() }, { headers: corsHeaders });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to save content' }, { status: 500, headers: corsHeaders });
  }
}
