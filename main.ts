import{readdirSync as R,readFileSync as D,writeFileSync as C,mkdirSync as M}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D0=-2209161600000;
const x=c=>{throw{e:c}};
let S;
const isE=v=>v&&v.e!==undefined;
function N(v){if(isE(v))throw v;if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;if(v===null)return 0;const t=v.trim(),p=t.endsWith('%'),u=p?t.slice(0,-1):t,n=+u;if(u===''||n!==n)x('#VALUE!');return p?n/100:n;}
function T(v){if(isE(v))throw v;if(typeof v==='string')return v;if(v===null)return'';if(typeof v==='boolean')return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15);}
function B(v){if(isE(v))throw v;if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;if(v===null)return false;if(/^true$/i.test(v))return true;if(/^false$/i.test(v))return false;x('#VALUE!');}
function V(a,b){if(typeof a==='number')return a<b?-1:a>b?1:0;if(typeof a==='string'){const y=a.toLowerCase(),z=b.toLowerCase();return y<z?-1:y>z?1:0;}return(a?1:0)-(b?1:0);}
const z=v=>typeof v==='number'?0:typeof v==='string'?'':false,RK={number:0,string:1,boolean:2};
function Q(a,b,op){if(a===null)a=z(b);if(b===null)b=z(a);const ra=RK[typeof a],rb=RK[typeof b],k=ra!==rb?ra<rb?-1:1:V(a,b);return op==='='?k===0:op==='<>'?k!==0:op==='<'?k<0:op==='>'?k>0:op==='<='?k<=0:k>=0;}
function L(val,get,len,ty){const tv=typeof val;let best=-1;for(let i=0;i<len;i++){const c=get(i);if(c===null||isE(c)||typeof c!==tv)continue;const k=V(c,val);if(ty===0){if(k===0)return i;}else if(ty===1){if(k>0)break;best=i;}else{if(k<0)break;best=i;}}return best;}
function Z(s){return s.match(/\d+\.?\d*|\.\d+|"[^"]*"|\$?[A-Za-z]+\$?\d*|<=|>=|<>|[<>=&+\-*/^%(),:]/g);}
const PR={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(t){
  let p=0;
  const pk=()=>t[p],nx=()=>t[p++],rm=w=>/^\$?([A-Za-z])\$?(\d+)$/.exec(w),cc=s=>s.charCodeAt(0)-65;
  function e(mn){
    let l;
    const k=pk();
    if(k==='-'||k==='+'){nx();const o=e(6);l=k==='-'?[6,'-',[0,0],o]:o;}
    else{
      const k2=nx();
      if(!k2)throw 0;
      if(/^\d/.test(k2))l=[0,+k2];
      else if(k2[0]==='"')l=[1,k2.slice(1,-1)];
      else if(/^[\$A-Za-z]/.test(k2)){
        const m=rm(k2);
        if(m){
          const c=cc(m[1]),r=+m[2]-1;
          if(pk()===':'){
            nx();
            const k3=nx(),m3=k3?rm(k3):null;
            if(!m3)throw 0;
            const c2=cc(m3[1]),r2=+m3[2]-1;
            l=[4,c,r,c2,r2];
          }else l=[3,c,r];
        }else if(pk()==='('){
          nx();
          const a=[];
          if(pk()!==')'){do{a.push(e(0));}while(pk()===','&&nx());}
          if(pk()!==')')throw 0;
          nx();
          l=[5,k2,a];
        }else{
          l=k2==='TRUE'?[2,true]:k2==='FALSE'?[2,false]:[9,'#NAME?'];
        }
      }
      else if(k2==='('){l=e(0);if(pk()!==')')throw 0;nx();}
      else throw 0;
    }
    for(;;){
      const k=pk();
      if(k==='%'){nx();l=[6,'/',l,[0,100]];continue;}
      if(!k)break;
      const pr=PR[k[0]];
      if(pr===undefined||pr<mn)break;
      nx();
      l=[6,k,l,e(pr+1)];
    }
    return l;
  }
  const r=e(0);
  if(p!==t.length)throw 0;
  return r;
}
function gv(c,r){
  const k=r*1000+c;
  const cl=S[k];
  if(cl===undefined)return null;
  if(!Array.isArray(cl))return cl;
  S[k]={e:'#CIRC!'};
  let v;
  try{v=ev(cl);}catch(e){v=e;}
  S[k]=v;
  return v;
}
function rg(t){if(t[0]!==3&&t[0]!==4)x('#VALUE!');return[t[1],t[2],t[0]===3?1:t[3]-t[1]+1,t[0]===3?1:t[4]-t[2]+1];}
function gi(a){return Math.trunc(N(ev(a)));}
function ev(n){
  switch(n[0]){
    case 0:case 1:case 2:return n[1];
    case 3:{const v=gv(n[1],n[2]);if(isE(v))throw v;return v;}
    case 4:x('#VALUE!');
    case 9:x(n[1]);
    case 6:{
    const op=n[1],l=ev(n[2]),r=ev(n[3]);
    if(op==='&')return T(l)+T(r);
    if(op==='='||op[0]==='<'||op[0]==='>')return Q(l,r,op);
    const a=N(l),b=N(r);
    if(op==='/'){if(b===0)x('#DIV/0!');const v=a/b;return isFinite(v)?v:x('#NUM!');}
    if(op==='^'){
      if(a===0)return b===0?x('#NUM!'):b<0?x('#DIV/0!'):0;
      if(a<0&&b%1!==0)x('#NUM!');
      const v=a**b;return isFinite(v)?v:x('#NUM!');
    }
    const v=op==='+'?a+b:op==='-'?a-b:a*b;
    return isFinite(v)?v:x('#NUM!');
    }
    case 5:{const v=fn(n);if(isE(v))throw v;return v;}
  }
}
function red(m,a){
  const ns=[];let s='';
  for(const g of a){
    if(g[0]===3||g[0]===4){
      const[oc,orr,w,h]=rg(g);
      for(let r=orr;r<orr+h;r++)for(let c=oc;c<oc+w;c++){
        const v=gv(c,r);
        if(isE(v)){if(m===4)continue;throw v;}
        if(m===5)s+=T(v);
        else if(typeof v==='number')ns.push(v);
      }
    }else{
      let v;
      try{v=ev(g);}catch(e){v=e;}
      if(isE(v)){if(m===4)continue;throw v;}
      if(m===5)s+=T(v);
      else if(m===4){
        if(typeof v==='number'||typeof v==='boolean')ns.push(1);
        else if(typeof v==='string')try{N(v);ns.push(1);}catch(e){}
      }
      else ns.push(N(v));
    }
  }
  if(m===5)return s;
  if(m===4)return ns.length;
  let t=0;for(const x of ns)t+=x;
  if(m===0){if(!isFinite(t))x('#NUM!');return t;}
  if(m===1){if(!ns.length)x('#DIV/0!');const v=t/ns.length;if(!isFinite(v))x('#NUM!');return v;}
  return ns.length?(m===2?Math.min(...ns):Math.max(...ns)):0;
}
function lr(f,a){
  const s=T(ev(a[0]));
  let n=1;
  if(a.length===2)n=gi(a[1]);
  if(n<0)x('#VALUE!');
  return f?s.slice(0,n):n===0?'':s.slice(-n);
}
function vl(a){
  const v=ev(a[0]);
  if(v===null)x('#N/A');
  const[oc,orr,w,h]=rg(a[1]);
  const col=gi(a[2]);
  const ap=a.length===4?B(ev(a[3])):true;
  if(col<1)x('#VALUE!');
  if(col>w)x('#REF!');
  const ix=L(v,i=>gv(oc,orr+i),h,ap?1:0);
  if(ix<0)x('#N/A');
  return gv(oc+col-1,orr+ix);
}
function ix(a){
  const[oc,orr,w,h]=rg(a[0]);
  const rn=gi(a[1]);
  const row=a.length===3?rn:h===1&&w>1?1:rn,col=a.length===3?gi(a[2]):h===1&&w>1?rn:1;
  if(row<1||col<1)x('#VALUE!');
  if(row>h||col>w)x('#REF!');
  return gv(oc+col-1,orr+row-1);
}
function mt(a){
  const v=ev(a[0]);
  if(v===null)x('#N/A');
  const[oc,orr,w,h]=rg(a[1]);
  const ty=a.length===3?Math.sign(gi(a[2])):1;
  if(h>1&&w>1)x('#N/A');
  const ix=L(v,i=>w===1?gv(oc,orr+i):gv(oc+i,orr),w===1?h:w,ty);
  return ix<0?x('#N/A'):ix+1;
}
function dt(a){
  const y=gi(a[0]),mo=gi(a[1]),d=gi(a[2]);
  if(y<1900||y>9999)x('#NUM!');
  const s=Math.round((Date.UTC(y,mo-1,d)-D0)/86400000);
  if(s<61||s>2958465)x('#NUM!');
  return s;
}
function yd(f,a){
  const s=Math.floor(N(ev(a[0])));
  if(s<61||s>2958465)x('#NUM!');
  const d=new Date(D0+s*86400000);
  return f===0?d.getUTCFullYear():f===1?d.getUTCMonth()+1:d.getUTCDate();
}
const FT={SUM:a=>red(0,a),AVERAGE:a=>red(1,a),MIN:a=>red(2,a),MAX:a=>red(3,a),COUNT:a=>red(4,a),CONCAT:a=>red(5,a),LEFT:a=>lr(1,a),RIGHT:a=>lr(0,a),VLOOKUP:vl,INDEX:ix,MATCH:mt,DATE:dt,YEAR:a=>yd(0,a),MONTH:a=>yd(1,a),DAY:a=>yd(2,a)};
function fn(n){
  const f=n[1],a=n[2],g=FT[f];
  if(g)return g(a);
  if(f==='IF'){
    if(B(ev(a[0])))return ev(a[1]);
    return a.length===3?ev(a[2]):false;
  }
  if(f==='LEN'){
    return T(ev(a[0])).length;
  }
  x('#NAME?');
}
for(const id of R(I)){
  const lines=D(I+'/'+id+'/workbook.txt','utf8').split('\n');
  S={};
  const F=[];
  for(const line of lines){
    if(!line)continue;
    const ti=line.indexOf('\t'),ref=line.slice(0,ti),ct=line.slice(ti+1);
    const c=ref.charCodeAt(0)-65,r=+ref.slice(1)-1,k=r*1000+c;
    if(ct[0]==='='){
      let a;
      try{a=P(Z(ct.slice(1)));}catch(e){}
      S[k]=a?a:{e:'#VALUE!'};
      F.push([ref,c,r]);
    }else S[k]=ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:ct!==''&&!isNaN(+ct)?+ct:ct;
  }
  let out='';
  for(const[ref,c,r]of F){const v=gv(c,r);out+=ref+'\t'+(v===null?'0':typeof v==='number'?''+v:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v.e)+'\n';}
  M(O+'/'+id,{recursive:true});
  C(O+'/'+id+'/values.txt',out);
}
