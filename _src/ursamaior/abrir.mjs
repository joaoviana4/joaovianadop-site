// node abrir.mjs <chave.txt> <pasta de destino>: decifra fonte.bin
import fs from 'fs'; import crypto from 'crypto'; import { execFileSync } from 'child_process';
const [kf, dest] = process.argv.slice(2), key = Buffer.from(fs.readFileSync(kf, 'utf8').trim(), 'base64'), b = fs.readFileSync(new URL('./fonte.bin', import.meta.url));
const d = crypto.createDecipheriv('aes-256-gcm', key, b.subarray(0, 12)); d.setAuthTag(b.subarray(-16)); const t = Buffer.concat([d.update(b.subarray(12, -16)), d.final()]);
fs.mkdirSync(dest, { recursive: true }); execFileSync('tar', ['xzf', '-', '-C', dest], { input: t, maxBuffer: 1e9 }); console.log('aberto em', dest);
