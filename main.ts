import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),er=v=>v&&v.e,th=e=>{throw e};
const V=E('#VALUE!'),J=E('#N/A'),K=E('#REF!'),U=E('#NUM!'),D=E('#DIV/0!'),H=E('#NAME?');
const R=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
let G;
function pa(s){const t=[...s.matchAll(R)];let i=0;G=[];
const o=v=>t[i]?.[5]===v,bi=(n,a)=>()=>{let x=n();while(a.includes(t[i]?.[5]))x=[7,t[i++][5],x,n()];return x};
const pr=()=>{const x=t[i++];if(x[1])return[0,+x[1]];if(x[2])return[0,x[2].slice(1,-1)];
if(x[3]){const p=x[3].replace(/\$/g,'').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]),a=p[0],b=p[1]||a,z=p[1]?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];G.push(z);return z}
if(x[4]){const w=x[4].toUpperCase(),g=[];if(!o('('))return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[3,w];for(i++;!o(')');o(',')&&i++)g.push(cm());i++;return[4,w,g]}
const e=cm();return++i,e};
const un=()=>{let a=o('-')||o('+')?[5,t[i++][5],un()]:pr();for(;o('%');i++)a=[6,a];return a};
const cm=bi(bi(bi(bi(bi(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm()}
function wb(t){const m=new Map(),ol=[];for(const l of t.split('\n'))if(l){const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={};
if(s[0]==='='){x.a=pa(s.slice(1));x.d=G;ol.push([r*32+c,f])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;m.set(r*32+c,x)}
const fs=[];for(const[k,x]of m)if(x.a)fs.push([k,k%32,(k-k%32)/32]);
const dp=new Map();
for(const[k]of fs){const o=new Set();for(const n of m.get(k).d){if(n[0]===1){const kk=n[2]*32+n[1],y=m.get(kk);if(y&&y.a)o.add(kk)}else for(const[k2,c2,r2]of fs)if(c2>=n[1]&&c2<=n[3]&&r2>=n[2]&&r2<=n[4])o.add(k2)}dp.set(k,[...o])}
const cy=new Set();
for(const[k]of fs){const sn=new Set([k]),st=[...dp.get(k)];while(st.length){const w=st.pop();if(w===k){cy.add(k);break}if(sn.has(w))continue;sn.add(w);for(const u of dp.get(w))st.push(u)}}
M=m;CY=cy;return ol.map(([k,f])=>{const v=vl(k%32,(k-k%32)/32);return f+'\t'+(er(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v))+'\n'}).join('')}
let M,CY,q;
const NR=/^\s*([+-]?\d+)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(q=NR.exec(v))?+q[1]/(q[2]?100:1):th(V);
const S=v=>typeof v=='string'?v:v===null?'':er(v)?th(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+Number(v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(q=v.toUpperCase())==='TRUE'?true:q==='FALSE'?false:th(V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(a,b)=>a===null?(rk(b)===0?0:rk(b)===1?'':false):a;
const or=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const vl=(c,r)=>{const k=r*32+c,x=M.get(k);if(!x||!x.a)return x?x.v:null;if(CY.has(k))return E('#CIRC!');if(x.v===undefined)try{x.v=ev(x.a)??0}catch(e){x.v=e};return x.v};
const rc=n=>n[0]&&n[0]<3?[n[1],n[2],n[0]>1?n[3]:n[1],n[0]>1?n[4]:n[2]]:null;
const co=a=>{const o=[];for(let r=a[1];r<=a[3];r++)for(let c=a[0];c<=a[2];c++)o.push(vl(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?co(q):[N(ev(n))]){if(er(v))th(v);if(typeof v=='number')o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||er(x)||rk(x)!==rk(v))continue;const o=or(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const W=a=>Math.trunc(N(ev(a)));
function ev(n){const k=n[0];if(k<2){const v=k?vl(n[1],n[2]):n[1];if(er(v))th(v);return v}if(k>1&&k<4)th(k===2?V:H);
if(k===5){const x=ev(n[2]);return n[1]==='+'?x:-N(x)||0}
if(k===6)return N(ev(n[1]))/100;
if(k===4){const f=FN[n[1]];if(!f)th(H);const v=f(n[2]);if(er(v))th(v);return v}
return bn(n[1],ev(n[2]),ev(n[3]))}
const bn=(o,a,b)=>{if(o==='&')return S(a)+S(b);
if('<><=>='.includes(o)){const d=or(a,b);return o==='='?d==0:o==='<>'?d!=0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=N(a),y=N(b);
if(o==='/'){if(y===0)th(D);return x/y}
if(o==='^'){if(!x)return y===0?th(U):y<0?th(D):0;const p=Math.pow(x,y);return isFinite(p)?p:th(U)}
return o==='+'?x+y:o==='-'?x-y:x*y};
const sd=(a,l)=>{const t=S(ev(a[0]));const n=a.length>1?W(a[1]):1;return l?t.slice(0,n):n?t.slice(-n):''};
const pd=n=>{const w=new Date((n-25569)*864e5);return[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()]};
const pt=(a,k)=>pd(Math.floor(N(ev(a[0]))))[k];
const sm=x=>x.reduce((s,y)=>s+y,0),ag=(a,f)=>f(ns(a));
const FN={SUM:a=>ag(a,x=>sm(x)),AVERAGE:a=>ag(a,x=>x.length?sm(x)/x.length:th(D)),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of co(q))n+=typeof v=='number';else{const v=ev(x);n+=+(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v))}}return n},
IF:a=>B(ev(a[0]))?ev(a[1]):a.length>2?ev(a[2]):false,
VLOOKUP:a=>{const v=ev(a[0]),q=rc(a[1]),c=W(a[2]),p=a.length>3?B(ev(a[3])):true;if(c>q[2]-q[0]+1)th(K);const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)th(J);return vl(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);let r=W(a[1]),c=1;if(a.length>2)c=W(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1)th(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)th(K);return vl(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]),q=rc(a[1]);let t=1;if(a.length>2)t=Math.sign(W(a[2]));const k=lk(v,co(q),t);if(k<0)th(J);return k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)])s+=S(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>S(ev(a[0])).length,
DATE:a=>{const y=W(a[0]),m=W(a[1]),d=W(a[2]);if(y<1900||y>9999)th(U);const mo=y*12+m-1,yy=Math.floor(mo/12),w=new Date(0);w.setUTCFullYear(yy,mo-yy*12,1);return w.getTime()/864e5+25569+d-1},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
