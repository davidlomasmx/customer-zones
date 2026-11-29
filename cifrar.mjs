// Cifra datos.json con una contraseña (PBKDF2-SHA256 + AES-256-GCM) y escribe datos.enc.json.
// Uso: node cifrar.mjs <datos.json> <salida datos.enc.json>
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as wc } from 'node:crypto';
import readline from 'node:readline';
function pide(q) {
  return new Promise(res => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = s => { if (!s.startsWith(q)) return; rl.output.write(q); };
    rl.question(q, a => { rl.close(); process.stdout.write('\n'); res(a); });
  });
}
const [,, entrada, salida] = process.argv;
const p1 = await pide('Contraseña para la página: ');
const p2 = await pide('Repítela: ');
if (p1 !== p2) { console.error('No coinciden. No se cifró nada.'); process.exit(1); }
if (p1.length < 10) { console.error('Usa 10 caracteres o más. No se cifró nada.'); process.exit(1); }
const ITER = 310000;
const salt = wc.getRandomValues(new Uint8Array(16)), iv = wc.getRandomValues(new Uint8Array(12));
const base = await wc.subtle.importKey('raw', new TextEncoder().encode(p1), 'PBKDF2', false, ['deriveKey']);
const key = await wc.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = await wc.subtle.encrypt({ name: 'AES-GCM', iv }, key, readFileSync(entrada));
const b64 = u => Buffer.from(u).toString('base64');
writeFileSync(salida, JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(new Uint8Array(ct)) }));
console.log('Listo: ' + salida);
