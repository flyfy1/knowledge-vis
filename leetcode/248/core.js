'use strict';
window.Strobo248 = (() => {
 const pairs=[['0','0'],['1','1'],['6','9'],['8','8'],['9','6']], centers=['0','1','8'];
 function trace(low,high){
  const frames=[{left:'',right:'',length:Math.max(1,Math.min(15,high.length)),status:'start',values:[]}];
  const values=[];
  function rec(rem,left,right,outer=true){
   frames.push({left,right,length:rem,status:'choose',values:values.slice()});
   if(rem===0){const s=left+right;if((s.length===1||s[0]!=='0')&&(s.length>low.length||(s.length===low.length&&s>=low))&&(s.length<high.length||(s.length===high.length&&s<=high)))values.push(s);frames.push({left,right,length:rem,status:'leaf',values:values.slice(),candidate:s,accepted:values.includes(s)});return;}
   if(rem===1){centers.forEach(c=>rec(0,left,c+right,false));return;}
   pairs.forEach(([a,b])=>{if(outer&&a==='0')return;rec(rem-2,left+a,b+right,false);});
  }
  for(let len=1;len<=high.length;len++)rec(len,'','',true);
  frames.push({left:'',right:'',length:0,status:'done',values:values.slice(),count:values.length});
  return {low,high,frames,values};
 }
 function oracle(low,high){let c=0;for(let n=Number(low);n<=Number(high)&&n<=1000000;n++){const s=String(n),r=s.split('').reverse().map(d=>({0:'0',1:'1',6:'9',8:'8',9:'6'}[d]));if(r.every(Boolean)&&r.join('')===s)c++;}return c;}
 return {trace,oracle};
})();
