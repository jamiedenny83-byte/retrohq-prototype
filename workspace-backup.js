/* Portable backups; restore is replacement, never a merge of sales ledgers. */
(function(root){
'use strict';
const fields=['items','customers','settings','creditIssued','researchHistory','ebaySync','transactions','liveEbay','opportunities','stockCsv','marketInsights','marketOverview','buyingBasket'];
const maxBytes=5*1024*1024;
const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
const fail=message=>{throw Error(message);};
function validate(state){
 if(!object(state)||!Array.isArray(state.items)||!Array.isArray(state.customers)||!object(state.settings)||!object(state.settings.fees))fail('This file is missing inventory, accounts or settings.');
 function walk(x,key='',depth=0,external=false){
  if(depth>30)fail('Backup nesting is too deep.');
  if(!external&&typeof x==='string'&&(/[<>`\u0000-\u0008]/.test(x)||(!['externalKey','key','productionKey'].includes(key)&&x.includes('"'))||/^\s*javascript:/i.test(x)))fail('Some backup text contains unsupported markup or quotation characters. Nothing was restored.');
  if(typeof x==='number'&&!Number.isFinite(x))fail('Invalid number in backup.');
  if(x&&typeof x==='object')for(const [k,v]of Object.entries(x)){
   if(['__proto__','prototype','constructor'].includes(k))fail('Unsupported object field in backup.');walk(v,k,depth+1,external||['liveEbay','opportunities','liveSnapshot','liveSku','marketInsights','marketOverview'].includes(k));
  }
 }
 walk(state);
 if(state.buyingBasket!=null){
  const b=state.buyingBasket;
  if(!object(b)||typeof b.id!=='string'||!b.id||!['Trade in','Sourcing Trip','Other Reseller'].includes(b.type)||!Array.isArray(b.items)||b.items.length>250||!['Cash','Store Credit','Mixed'].includes(b.kind))fail('Invalid buying basket.');
  for(const item of b.items)if(!object(item)||typeof item.title!=='string'||!item.title.trim()||typeof item.buy!=='number'||!Number.isFinite(item.buy)||item.buy<0||item.buy>1000000||!Array.isArray(item.timeline)||item.sale||item.listing)fail('Invalid draft buying item.');
 }
 const ids=new Set();
 for(const i of state.items){
  if(!object(i)||!Number.isSafeInteger(i.id)||ids.has(i.id)||typeof i.title!=='string'||!i.title.trim()||typeof i.status!=='string'||!Array.isArray(i.timeline)||i.timeline.some(t=>!Array.isArray(t)||t.length<2||t.some(v=>typeof v!=='string')))fail('Invalid or duplicate inventory record.');
  if(i.photoData!=null&&!(typeof i.photoData==='string'&&i.photoData.length<=250000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(i.photoData)))fail('Invalid reference photo.');
  ids.add(i.id);
  if(i.stockRemoval!==undefined){
   const removal=i.stockRemoval;
   if(!object(removal)||typeof removal.reason!=='string'||!removal.reason.trim()||removal.reason.length>240||
      typeof removal.date!=='string'||!Number.isFinite(Date.parse(removal.date))||i.sale||i.importHold||
      ['Sold','Packaged','Dispatched','Delivered','Completed'].includes(i.status))fail('Invalid manager stock removal.');
  }
  for(const k of ['buy','processingCosts'])if(!(i[k]===null&&(['eBay import','CSV import'].includes(i.source)&&['ebay-production','stock-csv'].includes(i.importedFrom)))&&(typeof i[k]!=='number'||!Number.isFinite(i[k])||i[k]<0))fail('Invalid purchase or processing cost.');
  if(i.sale!=null&&(!object(i.sale)||typeof i.sale.price!=='number'||i.sale.price<0||typeof i.sale.date!=='string'))fail('Invalid sale record.');
 }
 if(state.stockCsv!=null){if(!object(state.stockCsv)||!Array.isArray(state.stockCsv.imports)||!Array.isArray(state.stockCsv.quarantine))fail('Invalid stock CSV history.');const seen=new Set();for(const entry of state.stockCsv.imports){if(!object(entry)||!/^([a-f0-9]{64})$/.test(entry.hash)||seen.has(entry.hash)||!Array.isArray(entry.itemIds)||entry.itemIds.some(id=>!ids.has(id)||state.items.find(i=>i.id===id).csvImportHash!==entry.hash))fail('Invalid CSV duplicate protection.');seen.add(entry.hash);}}
 if(state.transactions!=null){
  if(!Array.isArray(state.transactions))fail('Invalid transactions.');
  const txIds=new Set();
  for(const t of state.transactions){
   if(!object(t)||typeof t.id!=='string'||txIds.has(t.id)||!Array.isArray(t.lines)||!t.lines.length||t.lines.some(l=>!object(l)||!ids.has(l.id))||new Set(t.lines.map(l=>l.id)).size!==t.lines.length)fail('Invalid transaction history.');txIds.add(t.id);
   for(const k of ['subtotal','discount','total','fee','credit','due'])if(!(k==='fee'&&t.source==='ebay-production'&&t.fee===null)&&(!Number.isSafeInteger(t[k])||t[k]<0))fail('Invalid transaction amount.');
   if(t.subtotal-t.discount!==t.total||t.total-t.credit!==t.due)fail('Transaction totals do not agree.');
   if(t.payment!==undefined){
    const p=t.payment,methods=t.due>0?['cash','card']:[t.credit>0?'store-credit':'no-charge'];
    if(!object(p)||t.channel!=='In Store EPOS'||p.recordedManually!==true||p.amount!==t.due||!methods.includes(p.method))fail('Invalid EPOS payment record.');
   }
   for(const [k,total] of [['listedPrice','subtotal'],['price','total'],['discount','discount'],['fee','fee'],['credit','credit']])if(k==='fee'&&t.source==='ebay-production'&&t.fee===null?t.lines.some(l=>l.fee!==null):(t.lines.some(l=>!Number.isSafeInteger(l[k])||l[k]<0)||t.lines.reduce((a,l)=>a+l[k],0)!==t[total]))fail('Transaction allocation does not agree.');
   if(t.lines.some(l=>l.listedPrice-l.discount!==l.price))fail('Invalid discounted item price.');
  }
 }
 const liveApi=typeof module!=='undefined'&&module.exports?require('./live-inventory'):root.RetroLive;
 liveApi.check(state);
 const stockApi=typeof module!=='undefined'&&module.exports?require('./stock-sync'):root.RetroStockSync;stockApi.check(state);
 if(state.opportunities!=null&&(!object(state.opportunities)||!Array.isArray(state.opportunities.rows)||state.opportunities.rows.some(r=>!object(r)||typeof r.id!=='string')))fail('Invalid opportunity watchlist.');

 if(state.marketInsights!=null)(typeof module!=='undefined'&&module.exports?require('./market-insights'):root.RetroMarket).validate(state.marketInsights);
 if(state.marketOverview!=null)(typeof module!=='undefined'&&module.exports?require('./market-overview'):root.RetroOverview).validate(state.marketOverview);
 const customerIds=new Set();
 for(const c of state.customers){
  if(!object(c)||!Number.isSafeInteger(c.id)||customerIds.has(c.id)||typeof c.name!=='string'||!Number.isFinite(c.credit)||!Array.isArray(c.ledger))fail('Invalid trade account.');
  for(const field of ['email','phone','addressLine1','addressLine2','town','county','postcode','country']){
   if(c[field]!=null&&(typeof c[field]!=='string'||c[field].length>160))fail('Invalid customer contact details.');
  }
  customerIds.add(c.id);
 }
 for(const k of ['offerPct','storeCreditBonus','greenMargin','yellowMargin'])if(!Number.isFinite(state.settings[k]))fail('Invalid business settings.');
 for(const fee of Object.values(state.settings.fees))if(!object(fee)||!['fixed','percent'].includes(fee.type)||!Number.isFinite(fee.value)||fee.value<0)fail('Invalid fee settings.');
 if(state.settings.acquisitionDefaults!==undefined){
  const defaults=state.settings.acquisitionDefaults;
  if(!object(defaults)||Object.values(defaults).some(preset=>!object(preset)||
   (preset.buy!==null&&(!Number.isFinite(preset.buy)||preset.buy<0))||
   [preset.area,preset.shelf].some(value=>typeof value!=='string'||value.length>80)))fail('Invalid product defaults.');
 }
 if(!Number.isFinite(state.creditIssued))fail('Invalid credit total.');
 const sync=state.ebaySync;
 if(sync!=null&&(!object(sync)||!Array.isArray(sync.lines)))fail('Invalid sales import history.');
 const keys=new Set();
 for(const row of sync?.lines||[]){
  if(!object(row)||typeof row.key!=='string'||keys.has(row.key)||!object(row.latest)||!Array.isArray(row.itemIds)||row.itemIds.some(id=>!ids.has(id))||new Set(row.itemIds).size!==row.itemIds.length)fail('Invalid or duplicate order history.');
  if(row.key!==JSON.stringify(['ebay','sandbox',row.latest.orderId,row.latest.lineItemId]))fail('Order identity does not match its history.');
  if(row.imported&&(!object(row.imported)||row.itemIds.length!==row.imported.quantity))fail('Incomplete stock allocation in order history.');
  keys.add(row.key);
 }
 for(const i of state.items)if(i.sale?.externalKey){const row=sync?.lines.find(r=>r.key===i.sale.externalKey);if(!row?.imported||row.outcome||!row.itemIds.includes(i.id))fail('A sale is missing its duplicate-protection history.');}
 for(const row of sync?.lines||[])if(row.imported&&!row.outcome&&row.itemIds.some(id=>state.items.find(i=>i.id===id)?.sale?.externalKey!==row.key))fail('Order history and stock do not agree.');
 const clean={};for(const k of fields)if(state[k]!==undefined)clean[k]=state[k];return clean;
}
function pack(state,mode){return JSON.stringify({format:'retrohq-backup',version:2,workspace:mode,exportedAt:new Date().toISOString(),state});}
function parse(text,mode){
 if(new TextEncoder().encode(text).length>maxBytes)fail('Backup exceeds the 5 MB limit.');
 let data;try{data=JSON.parse(text);}catch{fail('This is not a valid JSON backup.');}
 if(!object(data))fail('Unsupported backup.');
 const legacy=data.version===1&&data.format===undefined;
 if(!legacy&&(data.version!==2||data.format!=='retrohq-backup'||!['demo','saved'].includes(data.workspace)))fail('Unsupported backup version.');
 const state=validate(data.state);
 const demo=state.items.some(i=>i.source==='Demo fixture')||(state.ebaySync?.lines||[]).some(r=>String(r.latest.orderId).startsWith('DEMO-'));
 const workspace=legacy?(demo?'demo':'saved'):data.workspace;
 if(workspace!==mode||(mode==='saved'&&demo))fail('Demo and saved-workspace backups must be restored in their matching workspace.');
 return {state,legacy,exportedAt:data.exportedAt||null,items:state.items.length,sales:state.items.filter(i=>i.sale).length,accounts:state.customers.length};
}
function restore(storage,workspace,key,state){
 // Recovery copy must succeed before replacing anything. A failed final save leaves current stock intact.
 const previous=storage.getItem(key);if(!previous)fail('No current workspace to protect.');
 storage.setItem(key+'.before-restore',previous);
 workspace.save(state);
 return previous;
}
const api={fields,maxBytes,validate,pack,parse,restore};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RetroBackup=api;
})(typeof globalThis!=='undefined'?globalThis:this);
