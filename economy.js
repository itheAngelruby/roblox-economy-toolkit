(function(root){
'use strict';
function analyze(items,cost,draws){
 if(!Array.isArray(items)||!items.length) throw Error('Add at least one reward.');
 if(!Number.isFinite(cost)||cost<0) throw Error('Cost must be non-negative.');
 if(!Number.isSafeInteger(draws)||draws<1||draws>1000000) throw Error('Draws must be an integer from 1 to 1,000,000.');
 for(const x of items){if(typeof x.name!=='string'||!x.name.trim()||!Number.isFinite(x.weight)||x.weight<=0||!Number.isFinite(x.value)||x.value<0) throw Error('Each reward needs a name, positive weight and non-negative value.');}
 const total=items.reduce((s,x)=>s+x.weight,0);if(!Number.isFinite(total))throw Error('Weight total is too large.');
 const rewards=items.map(x=>{const p=x.weight/total;return {...x,p,expectedDraws:1/p,atLeastOne:p===1?1:-Math.expm1(draws*Math.log1p(-p)),draws95:p===1?1:Math.ceil(Math.log(.05)/Math.log1p(-p))};});
 const expectedValue=rewards.reduce((s,x)=>s+x.p*x.value,0);return {rewards,expectedValue,net:expectedValue-cost,returnRate:cost?expectedValue/cost:null,totalCost:cost*draws};
}
const api={analyze};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Economy=api;
})(globalThis);
