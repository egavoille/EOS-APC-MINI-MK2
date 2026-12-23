#!/usr/bin/env node
// Test du relais : page (WebSocket) → OSC UDP vers une fausse Eos, et retour Eos → page.
// Nécessite Node.js 22 ou plus récent (client WebSocket intégré). Lancer : npm test
'use strict';
const { spawn } = require('child_process');
const dgram = require('dgram');
const os = require('os');
const path = require('path');
const assert = require('assert');

if (typeof WebSocket === 'undefined') { console.log('Node.js 22+ requis pour ce test (WebSocket intégré) : test ignoré.'); process.exit(0); }

const HTTP = 18767, EOS_RX = 18000, LISTEN = 18001;
const cfgFile = path.join(os.tmpdir(), `apc-test-${process.pid}.json`);
require('fs').writeFileSync(cfgFile, JSON.stringify({ eosIp: '127.0.0.1', eosPort: EOS_RX, listenPort: LISTEN }));

function oscStr(s){ const b = Buffer.from(s); const o = Buffer.alloc((b.length + 4) & ~3); b.copy(o); return o; }
function osc(addr, f){ const p = [oscStr(addr), oscStr(f === undefined ? ',' : ',f')]; if (f !== undefined){ const b = Buffer.alloc(4); b.writeFloatBE(f); p.push(b); } return Buffer.concat(p); }

const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, PORT: HTTP, NO_OPEN: '1', APC_CONFIG: cfgFile }, stdio: ['ignore', 'pipe', 'inherit'] });
const eos = dgram.createSocket('udp4');
const fail = e => { console.error('ÉCHEC :', e.message || e); srv.kill(); eos.close(); process.exit(1); };
setTimeout(() => fail(new Error('délai dépassé')), 8000);

eos.bind(EOS_RX, () => {
  srv.stdout.on('data', async d => {
    if (!/Interface/.test(String(d))) return;
    try {
      const html = await (await fetch(`http://127.0.0.1:${HTTP}/`)).text();
      assert(html.includes('APC mini mk2'), 'page servie');
      const i18n = await (await fetch(`http://127.0.0.1:${HTTP}/i18n.js`)).text();
      assert(i18n.includes('const I18N'), 'i18n.js servi');
      const ws = new WebSocket(`ws://127.0.0.1:${HTTP}/ws`);
      ws.binaryType = 'arraybuffer';
      let gotCfg = false;
      ws.onmessage = e => {
        if (typeof e.data === 'string'){ const m = JSON.parse(e.data); if (m.type === 'config'){ gotCfg = true; assert.strictEqual(m.eosPort, EOS_RX); ws.send(osc('/eos/key/go_0', 1)); } return; }
        const b = Buffer.from(e.data);
        assert(b.toString().startsWith('/eos/out/ping'), 'retour Eos relayé vers la page');
        console.log('OK : page → Eos et Eos → page'); srv.kill(); eos.close(); ws.close(); process.exit(0);
      };
      eos.on('message', (m, r) => {
        assert(gotCfg, 'config reçue');
        assert(m.toString().startsWith('/eos/key/go_0'), 'OSC transmis à la console');
        assert.strictEqual(m.readFloatBE(m.length - 4), 1);
        eos.send(osc('/eos/out/ping'), LISTEN, '127.0.0.1');
      });
    } catch (e) { fail(e); }
  });
});
