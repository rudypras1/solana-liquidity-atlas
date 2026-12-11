import assert from 'node:assert/strict';import {createRequire} from 'node:module';const A=createRequire(import.meta.url)('../analytics.js');
const plan=(process.env.COINGECKO_PLAN||'demo').toLowerCase(),key=process.env.COINGECKO_API_KEY||'',paid=['analyst','lite','pro','enterprise','paid'].includes(plan);
const base=paid?'https://pro-api.coingecko.com/api/v3':'https://api.coingecko.com/api/v3';const headers={accept:'application/json'};if(key)headers[paid?'x-cg-pro-api-key':'x-cg-demo-api-key']=key;
const q=new URLSearchParams({vs_currency:'usd',category:'solana-ecosystem',order:'market_cap_desc',per_page:'250',page:'1',sparkline:'false',price_change_percentage:'24h,7d,30d'});
const r=await fetch(`${base}/coins/markets?${q}`,{headers});console.log('CoinGecko /coins/markets category=solana-ecosystem',r.status);assert.equal(r.status,200);
const data=await r.json();assert.ok(Array.isArray(data)&&data.length>=20,'expected at least 20 Solana ecosystem markets');
const rows=data.map(A.enrich),s=A.summarize(rows);console.log(JSON.stringify({count:s.count,cohorts:s.cohorts,totalMarketCap:Math.round(s.totalMarketCap),totalVolume24h:Math.round(s.totalVolume24h),medianVolumeMcap:s.medianVolumeMcap,mostLiquid:s.mostLiquid?.symbol,missingVolumeMcap:s.missingVolumeMcap},null,2));
