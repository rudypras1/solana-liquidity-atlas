import {spawn} from 'node:child_process';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
const port=4184,base=`http://127.0.0.1:${port}`;const child=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:String(port)},stdio:'ignore'});
try{for(let i=0;i<30;i++){try{if((await fetch(base+'/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
const health=await(await fetch(base+'/health')).json();assert.equal(health.app,'solana-liquidity-atlas');
const html=await(await fetch(base+'/')).text();assert.match(html,/Map the long tail/);assert.match(html,/EN \/ ID/);
const blocked=await fetch(base+'/api/coingecko/simple/price');assert.equal(blocked.status,403);
const src=await readFile('app.js','utf8');assert.match(src,/category:'solana-ecosystem'/);assert.doesNotMatch(src,/CG-[A-Za-z0-9_-]{10,}/);
console.log('smoke ok: health, English-first UI, toggle, proxy allowlist, no hardcoded key');}finally{child.kill();}
