#!/usr/bin/env node
// Relais WebSocket <-> OSC UDP pour ETC Eos — aucune dépendance (Node.js 16+)
// La page web (index.html) lit l'APC mini mk2 en Web MIDI, pilote ses LED et fabrique les messages OSC ;
// ce relais ne fait que les transmettre en UDP à la console, et renvoyer les retours.

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dgram = require('dgram');
const os = require('os');
const { exec } = require('child_process');

const HTTP_PORT = +process.env.PORT || 8767;
const CFG_FILE = process.env.APC_CONFIG || path.join(__dirname, 'config.json');
const cfg = { eosIp: '', eosPort: 8000, listenPort: 8001 };
try { Object.assign(cfg, JSON.parse(fs.readFileSync(CFG_FILE, 'utf8'))); } catch {}
if (process.env.LISTEN_PORT) cfg.listenPort = +process.env.LISTEN_PORT;

const clients = new Set();
let udp = null;

function log(s) { console.log(new Date().toLocaleTimeString() + '  ' + s); }

function localIps() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces()))
    for (const a of list || []) if ((a.family === 'IPv4' || a.family === 4) && !a.internal) out.push({ name, address: a.address });
  return out;
}

function openUdp() {
  if (udp) { try { udp.close(); } catch {} }
  udp = dgram.createSocket({ type: 'udp4', reuseAddr: true });
  udp.on('message', msg => { for (const c of clients) sendFrame(c, msg, 0x2); });
  udp.on('error', e => {
    log('Erreur UDP : ' + e.message);
    broadcast({ type: 'error', message: 'UDP : ' + e.message });
  });
  udp.bind(cfg.listenPort, () => log(`Retours Eos / Eos feedback (OSC UDP) : port ${cfg.listenPort}`));
}

// ---------- WebSocket minimal (RFC 6455) ----------
function parseFrame(b) {
  if (b.length < 2) return null;
  const op = b[0] & 0x0f, masked = b[1] & 0x80;
  let len = b[1] & 0x7f, off = 2;
  if (len === 126) { if (b.length < 4) return null; len = b.readUInt16BE(2); off = 4; }
  else if (len === 127) { if (b.length < 10) return null; len = Number(b.readBigUInt64BE(2)); off = 10; }
  let mask = null;
  if (masked) { if (b.length < off + 4) return null; mask = b.subarray(off, off + 4); off += 4; }
  if (b.length < off + len) return null;
  const p = Buffer.from(b.subarray(off, off + len));
  if (mask) for (let i = 0; i < p.length; i++) p[i] ^= mask[i & 3];
  return { op, payload: p, size: off + len };
}

function sendFrame(sock, payload, op) {
  if (sock.destroyed) return;
  const n = payload.length;
  let h;
  if (n < 126) h = Buffer.from([0x80 | op, n]);
  else if (n < 65536) { h = Buffer.alloc(4); h[0] = 0x80 | op; h[1] = 126; h.writeUInt16BE(n, 2); }
  else { h = Buffer.alloc(10); h[0] = 0x80 | op; h[1] = 127; h.writeBigUInt64BE(BigInt(n), 2); }
  sock.write(Buffer.concat([h, payload]));
}

const sendText = (sock, obj) => sendFrame(sock, Buffer.from(JSON.stringify(obj)), 0x1);
const broadcast = obj => { for (const c of clients) sendText(c, obj); };
const cfgMsg = () => ({ type: 'config', ...cfg, localIps: localIps() });

function handleFrame(sock, op, p) {
  if (op === 0x8) { sendFrame(sock, Buffer.alloc(0), 0x8); sock.end(); return; }
  if (op === 0x9) { sendFrame(sock, p, 0xA); return; }
  if (op === 0x2) { // paquet OSC à envoyer à la console
    if (!cfg.eosIp) return;
    udp.send(p, cfg.eosPort, cfg.eosIp, err => { if (err) broadcast({ type: 'error', message: 'Envoi : ' + err.message }); });
    return;
  }
  if (op === 0x1) {
    let m; try { m = JSON.parse(p.toString()); } catch { return; }
    if (m.type === 'config') {
      const newListen = +m.listenPort || cfg.listenPort;
      const relisten = newListen !== cfg.listenPort;
      if (typeof m.eosIp === 'string') cfg.eosIp = m.eosIp.trim();
      cfg.eosPort = +m.eosPort || cfg.eosPort;
      cfg.listenPort = newListen;
      try { fs.writeFileSync(CFG_FILE, JSON.stringify(cfg, null, 2)); } catch {}
      if (relisten) openUdp();
      log(`Console : ${cfg.eosIp || '—'}:${cfg.eosPort} — écoute / listen ${cfg.listenPort}`);
      broadcast(cfgMsg());
    }
  }
}

// ---------- HTTP ----------
const FILES = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/i18n.js': ['i18n.js', 'text/javascript; charset=utf-8'],
  '/favicon.svg': ['docs/icon.svg', 'image/svg+xml'],
};
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  const f = FILES[url];
  if (f) {
    fs.readFile(path.join(__dirname, f[0]), (err, data) => {
      if (err) { res.writeHead(404); res.end(f[0] + ' introuvable'); return; }
      res.writeHead(200, { 'Content-Type': f[1], 'Cache-Control': 'no-store' });
      res.end(data);
    });
  } else if (/^\/fonts\/[\w.-]+\.woff2$/.test(url)) {
    fs.readFile(path.join(__dirname, url), (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': 'font/woff2', 'Cache-Control': 'max-age=86400' });
      res.end(data);
    });
  } else { res.writeHead(404); res.end(); }
});

// Seule la page servie par ce relais peut s'y connecter : un autre site ouvert dans le navigateur est refusé.
// Sans en-tête Origin, ce n'est pas un navigateur (outil local, test) : accepté.
const LOCAL_HOSTS = ['localhost', '127.0.0.1'];
function originOk(req) {
  const o = req.headers.origin;
  if (!o) return true;
  try {
    const u = new URL(o);
    return u.protocol === 'http:' && LOCAL_HOSTS.includes(u.hostname) && (+u.port || 80) === HTTP_PORT;
  } catch { return false; }
}

server.on('upgrade', (req, socket) => {
  if (!req.url.startsWith('/ws')) { socket.destroy(); return; }
  if (!originOk(req)) {
    log('Connexion refusée / refused : ' + req.headers.origin);
    socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
    return;
  }
  const key = req.headers['sec-websocket-key'];
  const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
  socket.setNoDelay(true);
  clients.add(socket);
  let buf = Buffer.alloc(0);
  socket.on('data', d => {
    buf = Buffer.concat([buf, d]);
    let f;
    while ((f = parseFrame(buf))) { buf = buf.subarray(f.size); handleFrame(socket, f.op, f.payload); }
  });
  const bye = () => clients.delete(socket);
  socket.on('close', bye); socket.on('error', bye);
  sendText(socket, cfgMsg());
});

server.on('error', e => {
  if (e.code === 'EADDRINUSE') log(`Port ${HTTP_PORT} déjà utilisé / already in use (relais déjà lancé ? / relay already running?) — PORT=8768`);
  else log('Erreur HTTP : ' + e.message);
  process.exit(1);
});

openUdp();
server.listen(HTTP_PORT, '127.0.0.1', () => {
  const url = `http://localhost:${HTTP_PORT}/`;
  log(`Interface : ${url}`);
  log('IP de cet ordinateur / this computer (Eos « OSC UDP TX IP ») : ' +
      (localIps().map(i => `${i.address} (${i.name})`).join(', ') || 'aucune'));
  log('Laisse cette fenêtre ouverte / keep this window open — Ctrl+C = stop');
  if (process.env.NO_OPEN) return;
  // Web MIDI : Chrome ou Edge (pas Safari)
  if (process.platform === 'darwin')
    exec(`open -a "Google Chrome" "${url}"`, e => e && exec(`open -a "Microsoft Edge" "${url}"`, e2 => e2 && exec(`open "${url}"`)));
  else if (process.platform === 'win32') exec(`start "" msedge "${url}"`, e => e && exec(`start "" "${url}"`));
  else exec(`xdg-open "${url}"`);
});
