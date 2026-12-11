(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.AtlasAnalytics=api;})(typeof self!=='undefined'?self:this,function(){
const num=v=>Number.isFinite(Number(v))&&v!==null&&v!==''?Number(v):null;
function cohort(mcap){if(mcap==null)return'unknown';if(mcap>=1e9)return'large';if(mcap>=1e8)return'mid';if(mcap>=1e7)return'small';return'micro';}
function enrich(c){const mcap=num(c.market_cap),vol=num(c.total_volume),price=num(c.current_price),ath=num(c.ath);
 const ch24=num(c.price_change_percentage_24h_in_currency??c.price_change_percentage_24h);
 const ch7=num(c.price_change_percentage_7d_in_currency),ch30=num(c.price_change_percentage_30d_in_currency);
 const moves=[ch24,ch7].filter(v=>v!=null);
 return{id:c.id,name:c.name,symbol:(c.symbol||'').toUpperCase(),image:c.image||'',rank:num(c.market_cap_rank),price,marketCap:mcap,fdv:num(c.fully_diluted_valuation),volume24h:vol,volumeMcap:mcap&&vol!=null?vol/mcap:null,change24h:ch24,change7d:ch7,change30d:ch30,volatility:moves.length?Math.sqrt(moves.reduce((s,v)=>s+v*v,0)/moves.length):null,ath,athDrawdown:price!=null&&ath?((price-ath)/ath)*100:null,athDate:c.ath_date||null,cohort:cohort(mcap),lastUpdated:c.last_updated||null};}
function median(a){const x=a.filter(v=>v!=null).sort((p,q)=>p-q);if(!x.length)return null;const m=Math.floor(x.length/2);return x.length%2?x[m]:(x[m-1]+x[m])/2;}
function summarize(rows){const by={};for(const r of rows){by[r.cohort]=(by[r.cohort]||0)+1;}
 const liquid=[...rows].filter(r=>r.volumeMcap!=null).sort((a,b)=>b.volumeMcap-a.volumeMcap);
 const volatile=[...rows].filter(r=>r.volatility!=null).sort((a,b)=>b.volatility-a.volatility);
 return{count:rows.length,cohorts:by,totalMarketCap:rows.reduce((s,r)=>s+(r.marketCap||0),0),totalVolume24h:rows.reduce((s,r)=>s+(r.volume24h||0),0),medianVolumeMcap:median(rows.map(r=>r.volumeMcap)),medianVolatility:median(rows.map(r=>r.volatility)),medianDrawdown:median(rows.map(r=>r.athDrawdown)),mostLiquid:liquid[0]||null,mostVolatile:volatile[0]||null,missingVolumeMcap:rows.filter(r=>r.volumeMcap==null).length,missingDrawdown:rows.filter(r=>r.athDrawdown==null).length};}
function filterRows(rows,f={}){const q=(f.query||'').toLowerCase();return rows.filter(r=>(!q||r.name.toLowerCase().includes(q)||r.symbol.toLowerCase().includes(q))&&(!f.cohort||f.cohort==='all'||r.cohort===f.cohort)&&(f.minVolumeMcap==null||(r.volumeMcap!=null&&r.volumeMcap>=f.minVolumeMcap))&&(f.maxDrawdown==null||(r.athDrawdown!=null&&r.athDrawdown>=f.maxDrawdown)));}
function sortRows(rows,key='marketCap'){return[...rows].sort((a,b)=>(b[key]??-Infinity)-(a[key]??-Infinity));}
function toCsv(rows){const cols=['rank','id','name','symbol','cohort','price','marketCap','fdv','volume24h','volumeMcap','change24h','change7d','change30d','volatility','athDrawdown','lastUpdated'];const esc=v=>v==null?'':`"${String(v).replaceAll('"','""')}"`;return[cols.join(','),...rows.map(r=>cols.map(c=>esc(r[c])).join(','))].join('\n');}
return{enrich,summarize,filterRows,sortRows,toCsv,median,cohort};
});
