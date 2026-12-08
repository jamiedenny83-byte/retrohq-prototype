/* Acquisition estimates are snapshots, never actual sale profit. */
(function(root){
'use strict';
const amount=x=>x==null||String(x).trim()===''?null:Number(x);
function estimate(value,paid,costs,rate){
 const price=amount(value),buy=amount(paid),c={};
 for(const k of ['feePercent','postage','packaging','preparation'])c[k]=amount(costs?.[k]);
 const invalid=[price,buy,...Object.values(c)].some(x=>x!==null&&(!Number.isFinite(x)||x<0))||c.feePercent>100;
 if(invalid)return {ready:false,reason:'Enter non-negative amounts and a fee percentage from 0 to 100.'};
 if(price===null||Object.values(c).some(x=>x===null))return {ready:false,reason:'Add a selling estimate and all costs, including explicit zeroes, to calculate profit.'};
 const fixed=amount(costs?.feeFixed)??0;
 if(!Number.isFinite(fixed)||fixed<0)return {ready:false,reason:'Enter a non-negative fixed fee.'};
 c.feeFixed=fixed;
 const round=n=>Math.round((n+Number.EPSILON)*100)/100;
 const fees=round(price*c.feePercent/100+fixed),total=round(fees+c.postage+c.packaging+c.preparation),net=round(price-total);
 const maxBuy=round(Math.max(0,Math.min(price*rate/100,net)));
 return {ready:true,price,paid:buy,costs:c,fees,total,net,maxBuy,profit:buy===null?null:round(net-buy),decision:buy===null?'Enter asking price':buy<=maxBuy?'Inside buying target':'Over buying target'};
}
function validPhoto(x){return typeof x==='string'&&x.length<=250000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(x);}
function lookupTitle(item){
 if(item.searchDescription)return item.searchDescription;
 const title=item.identity?.confirmedProduct||item.title||'';
 // CeX catalogue packaging suffixes are not part of the product's name.
 return item.cexProductId?title.replace(/,\s*(?:(?:w\/\s*Manual|w\/o\s*Manual),\s*Boxed|Unboxed|Boxed|Mint)$/i,''):title;
}
function currentEstimate(item,value,rate=45){
 const snapshot=item.sellingEstimate||item.buyingEstimate;
 const costs={...snapshot?.costs};
 // Preparation estimates and recorded preparation are the same cost category.
 // Keep the budget until the actual accumulated cost exceeds it; never add twice.
 if(amount(costs.preparation)!==null&&amount(item.processingCosts)!==null)costs.preparation=Math.max(Number(costs.preparation),Number(item.processingCosts));
 if(amount(item.buy)===null||amount(item.processingCosts)===null)return {ready:false,profit:null,margin:null,reason:'Purchase or preparation costs are unknown.'};
 const result=estimate(value,item.buy,costs,rate);
 return {...result,profit:result.ready?result.profit:null,margin:result.ready&&result.price>0?result.profit/result.price*100:null};
}
function tradeTotals(items,kind,bonus,cash,credit){
 const pence=(value,label)=>{const raw=String(value??'').trim();if(!/^\d+(?:\.\d{1,2})?$/.test(raw)||Number(raw)>1000000)throw Error('Enter a valid '+label+'.');return Math.round(Number(raw)*100);};
 if(!items.length)throw Error('Add an item first.');
 const multiplier=kind==='Store Credit'?1+Number(bonus)/100:1;
 if(!['Cash','Store Credit','Mixed'].includes(kind)||!Number.isFinite(multiplier)||multiplier<1)throw Error('Check the payment method and credit bonus.');
 const amounts=items.map(item=>Math.round(pence(item.buy,'agreed item amount')*multiplier));
 const total=amounts.reduce((sum,n)=>sum+n,0);
 const creditTotal=kind==='Store Credit'?total:kind==='Mixed'?pence(credit,'credit amount'):0;
 const cashTotal=kind==='Mixed'?pence(cash,'cash amount'):kind==='Cash'?total:0;
 if(cashTotal+creditTotal!==total)throw Error('Cash and credit must add up to the agreed total.');
 return {amounts,total,cash:cashTotal,credit:creditTotal};
}
const api={estimate,currentEstimate,lookupTitle,tradeTotals,validPhoto};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RetroBuying=api;
})(typeof globalThis!=='undefined'?globalThis:this);
