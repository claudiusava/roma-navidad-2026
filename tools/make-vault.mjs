// Cifra las reservas personales (secret/reservas.json y secret/img/*.jpg) para publicarlas
// sin exponerlas: public/vault/*.bin = IV (12 bytes) + AES-256-GCM.
// La clave vive en secret/key.txt (fuera del repo) y llega al móvil por el enlace .../#k=CLAVE
// Uso: node tools/make-vault.mjs
import { webcrypto as crypto } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const secret = join(root, 'secret');
const out = join(root, 'public', 'vault');
const keyFile = join(secret, 'key.txt');

const b64url = (buf) => Buffer.from(buf).toString('base64url');
if (!existsSync(keyFile)) writeFileSync(keyFile, b64url(crypto.getRandomValues(new Uint8Array(32))));
const rawKey = Buffer.from(readFileSync(keyFile, 'utf8').trim(), 'base64url');
const key = await crypto.subtle.importKey('raw', rawKey, 'AES-GCM', false, ['encrypt']);

async function seal(bytes) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
  const buf = new Uint8Array(iv.length + ct.length);
  buf.set(iv);
  buf.set(ct, iv.length);
  return buf;
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const data = JSON.parse(readFileSync(join(secret, 'reservas.json'), 'utf8'));
const imgDir = join(secret, 'img');
const imgs = existsSync(imgDir) ? readdirSync(imgDir).filter((f) => f.endsWith('.jpg')).sort() : [];
// Cada reserva con «files» recibe sus páginas en imagen (secret/img/<file>-<n>.jpg, de tools/pdf-to-png.py).
for (const item of Object.values(data.items)) {
  const pages = (item.files ?? []).flatMap((f) => imgs.filter((i) => i.startsWith(f.file + '-')).map((i) => i.replace(/\.jpg$/, '')));
  if (pages.length) item.pages = pages;
  delete item.files;
}
writeFileSync(join(out, 'index.bin'), await seal(Buffer.from(JSON.stringify(data))));
for (const f of imgs) writeFileSync(join(out, f.replace(/\.jpg$/, '.bin')), await seal(readFileSync(join(imgDir, f))));
console.log(`ok: index + ${imgs.length} imágenes cifradas en public/vault`);
console.log(`enlace: https://claudiusava.github.io/roma-navidad-2026/#k=${b64url(rawKey)}`);
