// Firestore'daki kayıtları CSV olarak dışa aktarır (yalnızca proje sahipleri için, kendi bilgisayarınızda çalıştırın).
// Kurulum: npm i firebase-admin
// Firebase konsolu > Proje ayarları > Hizmet hesapları > "Yeni özel anahtar oluştur" ile indirilen dosyayı
// serviceAccount.json adıyla bu klasöre koyun. Bu dosyayı ASLA GitHub'a yüklemeyin.
// Çalıştırma: node tools/export.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import admin from 'firebase-admin';
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(readFileSync('serviceAccount.json', 'utf8'))) });
const db = admin.firestore();
const cell = v => { if (v && typeof v.toDate === 'function') v = v.toDate().toISOString(); if (typeof v === 'object' && v !== null) v = JSON.stringify(v); const s = String(v ?? ''); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
mkdirSync('export', { recursive: true });
for (const name of ['events', 'snapshots', 'consents', 'leads', 'feedback']) {
  const snap = await db.collection(name).get();
  const rows = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  const cols = [...new Set(rows.flatMap(r => Object.keys(r)))];
  writeFileSync(`export/${name}.csv`, '﻿' + [cols.join(','), ...rows.map(r => cols.map(c => cell(r[c])).join(','))].join('\n'));
  console.log(`${name}: ${rows.length} kayıt → export/${name}.csv`);
}
