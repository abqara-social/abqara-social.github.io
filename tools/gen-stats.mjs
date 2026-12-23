#!/usr/bin/env node
/* بيولّد stats/stats.json لصفحة /stats/ من GoatCounter API.
   المفتاح بييجي من متغير البيئة GOATCOUNTER_TOKEN (Secret في إعدادات الريبو)
   ومابيتكتبش في أي ملف. لو المفتاح مش موجود، السكربت بيقف ومابيلمسش الملف القديم. */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SITE = process.env.GOATCOUNTER_SITE || 'https://abqara.goatcounter.com';
const TOKEN = process.env.GOATCOUNTER_TOKEN;
const TZ = 'Africa/Cairo';
const OUT = fileURLToPath(new URL('../stats/stats.json', import.meta.url));

if (!TOKEN) {
  console.error('GOATCOUNTER_TOKEN مش موجود — مافيش تحديث.');
  process.exit(1);
}

function localYMD(d) {
  const p = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(d).reduce((a, x) => { a[x.type] = x.value; return a; }, {});
  return p.year + '-' + p.month + '-' + p.day;
}

function tzOffsetMs(date) {
  const p = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).formatToParts(date).reduce((a, x) => { a[x.type] = x.value; return a; }, {});
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second);
  return asUTC - date.getTime();
}

function localMidnightUTC(ymd) {
  const p = ymd.split('-');
  const guess = Date.UTC(+p[0], +p[1] - 1, +p[2], 0, 0, 0);
  return new Date(guess - tzOffsetMs(new Date(guess)));
}

function addDays(ymd, delta) {
  const p = ymd.split('-');
  const d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

const isoZ = (d) => d.toISOString().replace(/\.\d{3}Z$/, 'Z');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(path, params) {
  const qs = new URLSearchParams(params).toString();
  let lastErr;
  for (let tries = 0; tries < 4; tries++) {
    const res = await fetch(`${SITE}${path}?${qs}`, {
      headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    });
    if (res.status === 429) { await sleep(1500 * (tries + 1)); lastErr = new Error(`${path}: rate limited`); continue; }
    if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`);
    return res.json();
  }
  throw lastErr || new Error(`${path}: failed`);
}

const now = new Date();
const today = localYMD(now);
const start30 = isoZ(localMidnightUTC(addDays(today, -29)));
const end = isoZ(now);

const days = [];
for (let i = 6; i >= 0; i--) days.push(addDays(today, -i));

const total = await api('/api/v0/stats/total', { start: start30, end });
await sleep(1500); // حد العدّاد ٤ طلبات في الثانية
const hits = await api('/api/v0/stats/hits', { start: start30, end, limit: 100 });

const byDay = {};
for (const d of total.stats || []) {
  byDay[d.day] = (d.hourly || []).reduce((a, b) => a + (Number(b) || 0), 0);
}

const daily = {};
for (const d of days) daily[d] = byDay[d] || 0;

const out = {
  generated_at: now.toISOString(),
  timezone: TZ,
  today_ymd: today,
  days,
  daily,
  totals: {
    today: daily[today] || 0,
    week: days.reduce((a, d) => a + daily[d], 0),
    month: Number(total.total) || 0,
  },
  hits: (hits.hits || []).map((h) => ({
    path: h.path || '',
    title: h.title || '',
    count: Number(h.count) || 0,
  })),
};

await writeFile(OUT, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(
  `stats.json: اليوم ${out.totals.today} · ٧ أيام ${out.totals.week} · ٣٠ يوم ${out.totals.month} · صفحات ${out.hits.length}`
);
