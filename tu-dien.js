/* Từ điển Pháp - Việt, Việt - Pháp dùng chung cho các trang của mình.
   Nhúng: <script src="https://anhthi2525-png.github.io/Vocabulaire-TCF-CA-/tu-dien.js" defer></script>
   Dữ liệu: Free Vietnamese Dictionary Project (Hồ Ngọc Đức, GPL), Dicollecte (MPL 2.0),
   bảng chia động từ: Verbiste và verbecc (GPL). Xem tu-dien/README.md. */
(()=>{
if(window.TU_DIEN)return;
const BASE=new URL('tu-dien/',document.currentScript.src).href,H='tuDienSo';
const nm=s=>s.toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/đ/g,'d').normalize('NFD').replace(/\p{M}/gu,'').replace(/’/g,"'");
const sh=s=>nm(s).replace(/[^a-z]/g,'').slice(0,2)||'_';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ap=s=>s.replace(/['‘`´]/g,'’').replace(/\s+/g,' ').trim();
/* tải từng file nhỏ khi cần */
const mem={};const J=n=>mem[n]||=fetch(BASE+n+'.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete mem[n];throw e});
const NO={d:{},c:{},g:{},f:{}};
async function part(t,w){const m=(await J('muc'))[t],i=m[sh(w)];return i==null?(t==='f'?NO:{}):J(t+String(i).padStart(2,'0'))}
const idx=new WeakMap;/* dạng chia -> từ gốc; và bảng bỏ dấu */
function maps(S){let x=idx.get(S);if(!x){x={f:new Map,n:new Map};for(const l in S.f)for(const p of S.f[l].split(' ')){const k=parseInt(p),f=l.slice(0,k)+p.slice(String(k).length),a=x.f.get(f);a?a.push(l):x.f.set(f,[l])}
  for(const k of ['d','c','g'])for(const w in S[k]){const n=nm(w),a=x.n.get(n);a?a.includes(w)||a.push(w):x.n.set(n,[w])}idx.set(S,x)}return x}
const has=(S,w)=>S.d[w]||S.c[w]||S.g[w];
async function entry(w){const S=await part('f',w);if(!has(S,w)&&!/œ|oe/.test(w))return null;const alt=/oe/.test(w)?w.replace(/oe/g,'œ'):w.replace(/œ/g,'oe'),d=S.d[w]||S.d[alt],c=S.c[w]||S.c[alt],g=S.g[w]||S.g[alt];return d||c||g?{w,d,c,g}:null}
/* tìm một từ hoặc cụm: đúng chữ, dạng chia, bỏ mạo từ, bỏ dấu */
async function fr(q){q=ap(q).replace(/^[\s.,;:!?«»"()…–—-]+|[\s.,;:!?«»"()…–—-]+$/g,'');if(!q)return[];
 const out=[],add=async(w,via)=>{if(out.some(o=>o.w===w))return;const e=await entry(w);if(e){e.via=via;out.push(e)}};
 const one=async s=>{await add(s);if(out[0]&&out[0].d&&!out[0].c){const m=JSON.stringify(out[0].d[0]).match(/^\[\["[^"]*",\[\["xem ([a-zà-ÿœ’-]+)/i);if(m)await add(m[1],s)}const S=await part('f',s);for(const l of maps(S).f.get(s)||[])await add(l,s)};
 const lo=q.toLowerCase();await one(lo);
 if(!out.length){const s=lo.replace(/^(le|la|les|un|une|des|du|de la|au|aux|je|tu|il|elle|on|nous|vous|ils|elles|ne|se|me|te|ce|cette|ces|mon|ma|mes|son|sa|ses) /,'').replace(/^(l|d|j|n|s|m|t|c|qu)’/,'');if(s!==lo){if(/^(se |s’)/.test(lo)){const S=await part('f',s);for(const l of maps(S).f.get(s)||[])await add((/^[aeiouhéèêœ]/.test(l)?'s’':'se ')+l,q)}await one(s)}}
 if(!out.length){const s=lo.replace(/(-t)?-(je|tu|il|elle|on|nous|vous|ils|elles)$/,'').replace(/^(se |s’|me |m’|te |t’|nous |vous |ne |n’|y )+/,'');if(s!==lo)await one(s)}
 if(!out.length&&/-(je|tu|il|elle|on|nous|vous|ils|elles|le|la|les|lui|moi|toi|y|en|ci|là)$/.test(lo))await one(lo.replace(/(-t)?-[a-zà]+$/,''));
 if(!out.length){const S=await part('f',lo);for(const w of (maps(S).n.get(nm(lo))||[]).slice(0,3))await add(w)}
 const pr=e=>(/^(être|avoir)$/.test(e.w)?4:0)+(e.d||e.c?2:0)+(e.d&&!e.c&&/^\[\["[^"]*",\[\["xem /.test(JSON.stringify(e.d[0]))?-1:0);return out.sort((a,b)=>pr(b)-pr(a))}
async function vi(q){q=q.toLowerCase().replace(/\s+/g,' ').trim();const V=await part('v',q);if(V[q])return[[q,V[q]]];const n=nm(q);if(n!==q)return[];return Object.keys(V).filter(k=>nm(k)===n).slice(0,3).map(k=>[k,V[k]])}
async function hints(q){const n=nm(ap(q));if(n.length<2)return[];const[S,V]=await Promise.all([part('f',q),part('v',q)]),a=[];
 for(const[k,ws]of maps(S).n)if(k.startsWith(n))for(const w of ws)if(S.d[w]||S.c[w])a.push([w,'fr']);
 const vn=/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(q),lq=q.toLowerCase(),b=Object.keys(V).filter(k=>vn?k.startsWith(lq):nm(k).startsWith(n)).map(k=>[k,'vi']);
 const by=(x,y)=>(!!S.c[y[0]])-(!!S.c[x[0]])||x[0].length-y[0].length||x[0].localeCompare(y[0]);a.sort(by);b.sort((x,y)=>x[0].length-y[0].length);return vn?[...b,...a].slice(0,8):[...a.slice(0,6),...b.slice(0,2)]}
/* giọng Pháp: theo lựa chọn chung của các trang */
let vs=[];const lv=()=>{try{vs=speechSynthesis.getVoices()||[]}catch(e){}};try{lv();speechSynthesis.addEventListener('voiceschanged',lv)}catch(e){}
function say(t){try{lv();let v={};for(const k of ['editoVoiceA2','editoVoice']){try{v=JSON.parse(localStorage.getItem(k))||v}catch(e){}}const F=vs.filter(x=>/^fr/i.test(x.lang)),sc=x=>(/natural|neural/i.test(x.name)?40:0)+(/^google|online/i.test(x.name)?30:0)+(/premium/i.test(x.name)?25:0)+(/enhanced|siri/i.test(x.name)?15:0)+(/fr.FR/i.test(x.lang)?5:0);
 const want=v.voice&&v.voice.fr,x=F.find(y=>y.name===want)||F.sort((a,b)=>sc(b)-sc(a))[0];if(vs.length&&!x)return note('Máy bạn chưa có giọng đọc tiếng Pháp.');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';if(x)u.voice=x;u.rate=.9;speechSynthesis.speak(u)}catch(e){}}
const getH=()=>{try{const a=JSON.parse(localStorage.getItem(H));return Array.isArray(a)?a.filter(x=>typeof x==='string'):[]}catch(e){return[]}},setH=a=>{try{localStorage.setItem(H,JSON.stringify(a.slice(0,80)))}catch(e){}};

/* giao diện, tách riêng để không đụng kiểu dáng của trang */
const host=document.createElement('div');host.id='tu-dien';host.style.cssText='all:initial';const R=host.attachShadow({mode:'open'});
R.innerHTML=`<style>
:host{--bg:#fff;--ink:#1a2b3c;--soft:#54677a;--line:#d5dfe8;--tint:#eef4f8;--red:#b92a1a;--blue:#1a5fa8;--key:#ffd257}
:host(.dk){--bg:#1b2836;--ink:#edf3f8;--soft:#a9bac9;--line:#3a4c5e;--tint:#263748;--red:#ff9484;--blue:#8fc4ff}
*{box-sizing:border-box}[hidden]{display:none!important}
.w,.w *{font-family:"Be Vietnam Pro",system-ui,-apple-system,"Segoe UI",sans-serif}
button,input{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none}
:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.fab{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:flex;align-items:center;gap:8px;min-height:48px;padding:0 16px 0 13px;border-radius:24px;background:var(--key);color:#2b2100;font-weight:600;font-size:15px;box-shadow:0 2px 10px rgba(0,0,0,.28)}
.fab svg{width:22px;height:22px}
.chip{position:fixed;z-index:2147483001;min-height:44px;padding:0 16px;border-radius:12px;background:var(--key);color:#2b2100;font-weight:600;font-size:15px;box-shadow:0 2px 10px rgba(0,0,0,.3);max-width:80vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pan{position:fixed;right:14px;bottom:14px;z-index:2147483002;width:min(410px,calc(100vw - 28px));height:min(620px,calc(100dvh - 28px));display:grid;grid-template-rows:auto auto minmax(0,1fr);background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:0 8px 34px rgba(0,0,0,.32);font-size:16px;line-height:1.5;overflow:hidden}
.top{display:flex;gap:6px;padding:10px 6px 8px 12px;align-items:center}.top form{flex:1;min-width:0}
input{width:100%;height:44px;border:2px solid var(--line);border-radius:10px;background:var(--bg);padding:0 12px;font-size:17px}input:focus{outline:none;border-color:var(--blue)}
.x{width:44px;height:44px;border-radius:10px;font-size:24px;line-height:1}.x:hover,.say:hover{background:var(--tint)}
.bar{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px;border-bottom:1px solid var(--line)}.bar button,.hs button{min-height:36px;padding:0 12px;border-radius:9px;background:var(--tint);font-size:14px}.bar [aria-pressed=true]{background:var(--key);color:#2b2100;font-weight:600}
.bd{overflow:auto;padding:12px 16px 20px;overscroll-behavior:contain}
.hd{display:flex;align-items:center;gap:6px}.hd h2{margin:0;font:600 25px/1.25 Lora,Georgia,serif;overflow-wrap:anywhere}.say{width:44px;height:44px;border-radius:50%;color:var(--blue);display:grid;place-items:center;flex:none}.say svg{width:23px}
.via{color:var(--red);font-weight:600;margin:0}.best{background:var(--tint);border-radius:10px;padding:9px 12px;margin:8px 0}.best small{display:block;color:var(--soft);font-size:13px}.best b{font-size:18px;font-weight:600}
.pos{font-weight:600;color:var(--blue);margin:14px 0 2px;font-size:15px}ol{margin:0;padding-left:23px}li{margin:5px 0}.ex{margin:3px 0 3px;font-size:15px}.ex i{font:500 15.5px/1.45 Lora,Georgia,serif}.ex span{color:var(--soft);display:block}
details summary{cursor:pointer;color:var(--blue);font-size:14px;padding:4px 0}.p{color:var(--soft);font-size:14.500px;margin:8px 0}.ln{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:14px;padding-top:10px;border-top:1px solid var(--line);font-size:14.500px}a{color:var(--blue);padding:4px 0;display:inline-block}
article+article{border-top:3px solid var(--line);margin-top:18px;padding-top:12px}.hs{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}.wd{color:var(--blue);text-decoration:underline;text-underline-offset:3px;padding:0}
.tap{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:2147483001;display:flex;align-items:center;gap:10px;background:var(--key);color:#2b2100;border-radius:12px;padding:4px 6px 4px 16px;font-size:15px;box-shadow:0 2px 10px rgba(0,0,0,.3);width:max-content;max-width:calc(100vw - 20px)}.tap button{min-height:40px;padding:0 14px;border-radius:9px;background:#2b2100;color:#fff}
.cj{margin:10px 0;border-bottom:1px solid var(--line)}.cj>summary{font-weight:600;font-size:16px;padding:9px 0}.cj .hs [aria-pressed=true]{background:var(--key);color:#2b2100;font-weight:600}
.gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(164px,1fr));gap:12px 14px;margin:6px 0 10px}.dt{min-width:0}.dt h4{margin:0 0 2px;font-size:15px;font-weight:600;line-height:1.3;color:var(--blue)}.dt small{display:block;font-weight:400;font-size:13px;color:var(--soft)}
.dt button{display:block;width:100%;text-align:left;padding:4px 6px;margin-left:-6px;border-radius:7px;font-size:15px;line-height:1.35;overflow-wrap:anywhere}.dt button:hover{background:var(--tint)}.dt b{font-weight:600}.dt em{font-style:normal;white-space:nowrap}.dt .on{background:var(--key);color:#2b2100}
@media(max-width:560px){.pan{right:0;left:0;bottom:0;width:100%;height:min(66dvh,560px);border-radius:16px 16px 0 0}.fab{padding:0 13px}.fab span{display:none}}
</style><div class="w"><button class="fab" id="fab" aria-label="Tra từ điển"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a1 1 0 0 0 1 1h14M8.500 13l2.700-7 2.700 7M9.400 11h3.600"/></svg><span>Tra từ</span></button>
<button class="chip" id="chip" hidden></button><div class="tap" id="tap" hidden><span>Chạm vào từ tiếng Pháp để tra</span><button id="tapx">Tắt</button></div>
<section class="pan" id="pan" role="dialog" aria-label="Từ điển Pháp Việt" hidden><div class="top"><form id="fm"><input id="q" type="search" placeholder="Gõ từ tiếng Pháp hoặc tiếng Việt" aria-label="Từ cần tra" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"></form><button class="x" id="cl" aria-label="Đóng từ điển">×</button></div>
<div class="bar"><button id="bt" aria-pressed="false">Chạm để tra</button><button id="bh">Từ đã tra</button></div><div class="bd" id="bd" aria-live="polite"></div></section></div>`;
const $=i=>R.getElementById(i),pan=$('pan'),bd=$('bd'),q=$('q');
for(const e of['keydown','keyup','keypress'])R.addEventListener(e,x=>{if(e==='keydown'&&x.key==='Escape')close();x.stopPropagation()});
const note=t=>{const p=document.createElement('p');p.className='p';p.textContent=t;bd.prepend(p)};
const theme=()=>{let c='';for(const e of[document.body,document.documentElement]){c=getComputedStyle(e).backgroundColor;if(c&&!/, 0\)$|transparent/.test(c))break;c=''}const m=c.match(/[\d.]+/g);const dk=m?(/^rgb/.test(c)?(.3*m[0]+.59*m[1]+.11*m[2])<110:m[0]<.45):false;host.classList.toggle('dk',dk)};
const CL={n:'danh từ',v:'động từ',pp:'động từ',ppr:'động từ',a:'tính từ',adv:'trạng từ',pre:'giới từ',c:'liên từ',o:'từ ngữ pháp',i:'thán từ'},GE={m:'giống đực',f:'giống cái','m/f':'dùng cho cả nam và nữ'};
const cls=(c,g)=>[CL[c]||'',c==='n'?GE[(g||'').replace(' pl','')]||'':'',/ pl$/.test(g||'')?'số nhiều':''].filter(Boolean).join(' ');
const ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9zM17 8.500a5 5 0 0 1 0 7"/></svg>';
const exs=(E,vn)=>{const f=e=>`<div class="ex">${vn?`${esc(e[0])}${e[1]?`<span><i lang="fr">${esc(e[1])}</i></span>`:''}`:`<i lang="fr">${esc(e[0])}</i>${e[1]?`<span>${esc(e[1])}</span>`:''}`}</div>`;return E?E.slice(0,2).map(f).join('')+(E.length>2?`<details><summary>Thêm ${E.length-2} ví dụ</summary>${E.slice(2).map(f).join('')}</details>`:''):''};
const xem=s=>esc(s).replace(/^(xem) ([a-zà-ÿœ’-]+)/i,(_,a,b)=>`${a} <button class="wd" data-w="${b}">${b}</button>`);
const body=(P,vn)=>P.map(([p,S])=>`${p?`<p class="pos">${esc(p)}</p>`:''}<ol${S.length<2?' style="list-style:none;padding-left:0"':''}>${S.map(([s,E])=>`<li>${vn?`<span lang="fr">${esc(s).replace(/[a-zà-ÿœ’'-]{3,}/gi,w=>`<button class="wd" data-w="${w}">${w}</button>`)}</span>`:xem(s)}${exs(E,vn)}</li>`).join('')}</ol>`).join('');
const link=w=>{const u=encodeURIComponent(w.replace(/’/g,"'"));return`<div class="ln"><span>Tra thêm:</span><a target="_blank" rel="noopener" href="https://www.larousse.fr/dictionnaires/francais/${u}">Larousse</a><a target="_blank" rel="noopener" href="https://fr.wiktionary.org/wiki/${u}">Wiktionnaire</a><a target="_blank" rel="noopener" href="https://translate.google.com/?sl=fr&tl=vi&op=translate&text=${u}">Google Dịch</a></div>`};
/* BẢNG CHIA động từ. Cờ: e dùng être, b cả hai trợ động từ, o luôn phản thân, p có dạng phản thân, h là h bật hơi */
let VB=null;const chia=async()=>{if(VB)return;const d=await J('chia'),T=d.t.split('\n').map(l=>{const[end,c]=l.split('\t');return{end,c:c.split('|').map(t=>t?t.split(',').map(x=>x==='-'?[]:x.split('/')):[])}}),m=new Map;for(const l of d.v.split('\n')){const k=l.match(/^(.+) (\d+)(\D*)$/);m.set(k[1],{t:T[+k[2]],fl:k[3]})}VB=m};
const SUJ=['je','tu','il/elle','nous','vous','ils/elles'],REF=['me','te','se','nous','vous','se'],IMP=['-toi','-nous','-vous'];
const THI=[['Présent','hiện tại',0],['Passé composé','quá khứ kép',0,0],['Imparfait','quá khứ chưa hoàn thành',1],['Futur simple','tương lai đơn',2],['Conditionnel présent','điều kiện, hiện tại',4],['Subjonctif présent','giả định, hiện tại',5],['Impératif','mệnh lệnh',7],['Plus-que-parfait','tiền quá khứ',1,1],['Futur antérieur','tương lai hoàn thành',2,2],['Conditionnel passé','điều kiện, quá khứ',4,4],['Subjonctif passé','giả định, quá khứ',5,5],['Passé simple','quá khứ đơn, dùng khi viết',3]];
/* "se" là tân ngữ gián tiếp: phân từ không đổi */
const INV=/^(plaire|déplaire|complaire|parler|reparler|téléphoner|ressembler|succéder|sourire|rire|nuire|mentir|suffire|demander|imaginer|procurer|permettre|rappeler)$/,INT=/^(demander|imaginer|procurer|permettre|rappeler)$/;
function verbOf(e){const m=VB&&e.w.match(/^(se |s’)?(en |y )?([\p{L}-]+)$/u);if(!m||!VB.has(m[3])||m[2]&&!m[1])return null;const ps=e.d?e.d[0].map(x=>x[0]||''):[],cs=(e.c||[]).map(x=>x[0]);
 if(!m[1]&&(ps.length||cs.length)&&!ps.some(p=>/động từ/.test(p))&&!cs.some(c=>/^(v|pp|ppr)$/.test(c)))return null;
 const fl=VB.get(m[3]).fl,o=fl.includes('o');return{v:m[3],se:!!m[1]||o,sw:!m[1]&&!o&&fl.includes('p'),en:(m[2]||'').trim(),inv:INV.test(m[3]),
  iv:!/[eb]/.test(fl)&&(INV.test(m[3])&&!INT.test(m[3])||/^(pouvoir|falloir|pleuvoir|être|luire|reluire|dormir)$/.test(m[3])||ps.some(p=>/nội động từ/.test(p))&&!ps.some(p=>/ngoại động từ|^động từ/.test(p)))}}
const cells=(v,i)=>{const{t}=VB.get(v),a=v.slice(0,v.length-t.end.length);return t.c[i].map(c=>c.map(x=>a+x))};
function bang(o,from){const{v,se,en}=o,fl=VB.get(v).fl,asp=fl.includes('h'),el=(w,x,h)=>!h&&/^[aeiouàâäéèêëîïôöûùüœæh]/.test(x)?w.slice(0,-1)+'’':w+' ';
 const has=[0,1,2].map(i=>cells(v,i)),per=SUJ.map((_,i)=>has.some(c=>c[i]&&c[i].length)),imp=per.filter(Boolean).length===1&&per[2];
 const[ms,mp,fs,fp]=cells(v,9).map(c=>c[0]),both=fl.includes('b'),etre=se||fl.includes('e')||both,aux=etre?'être':'avoir';
 const pp=i=>{if(!etre||imp||se&&o.inv||!fs)return ms;const pl=i>2;return fs!==ms+'e'?(pl?mp+'/'+fp:ms+'/'+fs):i===4?ms+'(e)'+(mp===ms?'':'(s)'):pl?(mp===ms?ms+'(es)':ms+'(e)s'):ms+'(e)'};
 const cell=(i,f,sub,h,tail='')=>{const r=f.map(x=>{const p=!se?'':en?(/e$/.test(REF[i])?REF[i].slice(0,-1)+'’':REF[i]+' ')+en+' ':/e$/.test(REF[i])?el(REF[i],x,h):REF[i]+' ';return p+x+tail});
  let s=i===0?(se?'je ':el('je',f[0],h)):SUJ[i]+' ';if(imp&&i===2)s='il ';if(sub)s=(/^i/.test(s)?'qu’':'que ')+s;return{s,f:r,say:(s.replace(/\/elles?/,'')+r[0]).replace(/(\S+)\/\S+/g,'$1').replace(/\(e?s?\)/g,''),on:!!from&&!tail&&f.includes(from)}};
 const rows=([,,i,k])=>{if(k!==undefined){if(!ms)return[];const a=cells(aux,k);return SUJ.map((_,j)=>per[j]?cell(j,[a[j][0]],k===5,0,' '+pp(j)):null).filter(Boolean)}const c=cells(v,i);
  if(i===7)return en==='y'?[]:c.map((f,j)=>{if(!f.length)return null;const r=f.map(x=>!se?x:en?(j?x+IMP[j]+'-en':x+'-t’en'):x+IMP[j]);return{s:'',f:r,say:r[0],on:!!from&&f.includes(from)}}).filter(Boolean);
  return c.map((f,j)=>f.length?cell(j,f,i===5,asp):null).filter(Boolean)};
 const box=(n,vn,r)=>r.length?`<div class="dt"><h4><span lang="fr">${n}</span><small>${vn}</small></h4>${r.map(x=>`<button data-s="${esc(x.say)}" lang="fr"${x.on?' class="on"':''}>${esc(x.s)}<b>${x.f.map(y=>esc(y).replace(/\S+\(e\)\S*/,'<em>$&</em>')).join(' / ')}</b></button>`).join('')}</div>`:'';
 const all=THI.map(t=>[t,rows(t)]),pr=cells(v,8)[0]||[],seP=x=>se?(en?'s’'+en+' ':el('se',x,asp)):'',on=x=>!!from&&x===from,P=[];
 if(pr[0]){const g=seP(pr[0])+pr[0];P.push({s:'',f:pr.map(x=>seP(x)+x),say:g,on:pr.some(on)},{s:'en ',f:[g],say:'en '+g})}
 if(ms)P.push(...[...new Set((o.iv&&(!se||o.inv)?[ms]:[ms,fs,mp,fp]).filter(Boolean))].map(x=>({s:'',f:[x],say:x,on:on(x)})));
 const more=all.slice(4),hit=!all.slice(0,4).some(x=>x[1].some(r=>r.on))&&(more.some(x=>x[1].some(r=>r.on))||P.some(r=>r.on)),inf=x=>x?(en?'s’'+en+' ':el('se',v,asp))+v:v;
 const nt=both&&!se?`Có tân ngữ trực tiếp thì dùng <b lang="fr">avoir</b>: <i lang="fr">j’ai ${esc(ms)}…</i>`:etre&&ms&&!imp?`Các thì kép dùng <b lang="fr">être</b>${se&&o.inv?', phân từ không đổi.':', phân từ hợp giống và số với chủ ngữ.'}`:'';
 return`${o.sw?`<div class="hs"><button data-se="0" aria-pressed="${!se}" lang="fr">${esc(v)}</button><button data-se="1" aria-pressed="${se}" lang="fr">${esc(inf(1))}</button></div>`:''}<div class="gr">${all.slice(0,4).map(([t,r])=>box(t[0],t[1],r)).join('')}</div>${nt?`<p class="p">${nt}</p>`:''}<details${hit?' open':''}><summary>Các thì khác</summary><div class="gr">${more.map(([t,r])=>box(t[0],t[1],r)).join('')}${box('Participes, gérondif','phân từ, động danh từ',P)}</div></details>`}
const MO='tuDienChia',moBang=()=>{try{return localStorage.getItem(MO)==='1'}catch(e){return false}};
function chiaHTML(e){const o=verbOf(e);if(!o)return'';const from=(e.via||'').split(/[ ’]/).pop();return`<details class="cj"${moBang()?' open':''}><summary>Bảng chia động từ</summary><div data-v="${esc(JSON.stringify([o,from]))}">${bang(o,from)}</div></details>`}
function card(e){const seen=new Set,C=(e.c||[]).filter(([c,g,m])=>{const k=(c==='pp'||c==='ppr'?'v':c)+m;return!seen.has(k)&&seen.add(k)}).slice(0,3),g=e.g?e.g.split('|'):null;
 return`<article><div class="hd"><h2 lang="fr">${esc(e.w)}</h2><button class="say" data-s="${esc(e.w)}" aria-label="Nghe ${esc(e.w)}">${ICO}</button></div>${e.via?`<p class="via">${esc(e.via)} → ${esc(e.w)}</p>`:''}${C.map(([c,x,m])=>`<div class="best"><small>${c==='st'?`Cấu trúc ${esc(x)}`:`Nghĩa hay dùng nhất${cls(c,x)?', '+cls(c,x):''}`}</small><b>${esc(m)}</b></div>`).join('')}${chiaHTML(e)}${e.d?body(e.d[0])+(e.d[1]?`<p class="p">Trái nghĩa: <span lang="fr">${esc(e.d[1].join(' '))}</span></p>`:''):C.length?'':`<p>${g&&cls(g[0],g[1])?`Đây là ${cls(g[0],g[1])}. `:''}Từ điển của trang chưa có nghĩa tiếng Việt cho từ này. Bạn mở một trong các trang bên dưới.</p>`}${link(e.w)}</article>`}
let turn=0;
let tm;async function look(t,keep){clearTimeout(tm);const n=++turn;t=ap(t).slice(0,120);if(!t)return hist();open();if(!keep)q.value=t;bd.innerHTML='<p class="p">Đang tra…</p>';bd.scrollTop=0;
 try{const[F,V]=await Promise.all([fr(t),vi(t),chia().catch(()=>{})]);if(n!==turn)return;let h='';const vn=V.map(([w,P])=>`<article><div class="hd"><h2 style="font-family:inherit">${esc(w)}</h2></div><p class="p">Việt sang Pháp</p>${body(P,true)}</article>`).join('');
  if(F.length||V.length){const ex=F.some(e=>nm(e.w)===nm(t)||e.via);h=V.length&&/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(t)||!ex?vn+F.map(card).join(''):F.map(card).join('')+vn;setH([F[0]?F[0].w:V[0][0],...getH().filter(x=>x!==(F[0]?F[0].w:V[0][0]))])}
  else{const ws=[...new Set(t.split(/[\s,.;:!?«»"()]+/).filter(w=>nm(w).replace(/[^a-z]/g,'').length>1))].slice(0,14);const S=ws.length<2?await hints(t.slice(0,Math.max(3,t.length-2))):[];if(n!==turn)return;
   h=(ws.length>1?`<p>Không có cả cụm này. Tra từng từ:</p><div class="hs">${ws.map(w=>`<button data-w="${esc(w)}" lang="fr">${esc(w)}</button>`).join('')}</div>`:`<p>Không thấy “${esc(t)}”. Bạn xem lại chính tả, hoặc thử các trang bên dưới.</p>${S.length?`<div class="hs">${S.map(([w])=>`<button data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`:''}`)+link(t)}
  bd.innerHTML=h}catch(e){if(n===turn)bd.innerHTML=`<p>Không tải được từ điển. Bạn kiểm tra mạng rồi tra lại nhé.</p>${link(t)}`}}
function hist(){turn++;const a=getH();bd.innerHTML=a.length?`<p class="p">Các từ bạn đã tra, dùng chung cho mọi trang</p><div class="hs">${a.map(w=>`<button data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div><button class="wd" id="hx">Xóa danh sách</button>`:'<p>Gõ một từ tiếng Pháp hoặc tiếng Việt ở ô trên.</p><p class="p">Trên máy tính, bấm đúp vào một từ trong bài để tra ngay. Trên điện thoại và iPad, bật “Chạm để tra” rồi chạm vào từ.</p>'}
function open(){theme();if(pan.hidden){pan.hidden=false;$('fab').hidden=true}chip.hidden=true}
function close(){pan.hidden=true;$('fab').hidden=false;turn++}
const chip=$('chip');
$('fab').onclick=()=>{open();const s=sel();s?look(s):(hist(),q.focus())};$('cl').onclick=close;$('bh').onclick=hist;$('fm').onsubmit=e=>{e.preventDefault();look(q.value)};
q.oninput=()=>{clearTimeout(tm);tm=setTimeout(async()=>{const t=q.value;if(!t.trim())return hist();const n=++turn;try{const a=await hints(t);if(n===turn&&q.value===t)bd.innerHTML=a.length?`<div class="hs">${a.map(([w,l])=>`<button data-w="${esc(w)}" lang="${l}">${esc(w)}</button>`).join('')}</div>`:'<p class="p">Bấm Enter để tra.</p>'}catch(e){}},140)};
R.addEventListener('click',e=>{const b=e.target.closest('[data-w],[data-s],[data-se],#hx');if(!b)return;if(b.dataset.se){const x=b.closest('[data-v]'),[o,f]=JSON.parse(x.dataset.v);o.se=b.dataset.se==='1';x.innerHTML=bang(o,f);x.querySelector(`[data-se="${b.dataset.se}"]`).focus();return}if(b.dataset.w)look(b.dataset.w);else if(b.dataset.s)say(b.dataset.s);else{setH([]);hist()}});
R.addEventListener('toggle',e=>{if(e.target.classList.contains('cj')&&e.target.isConnected)try{localStorage.setItem(MO,e.target.open?'1':'0')}catch(x){}},true);
const sel=()=>{const s=getSelection();if(!s||s.isCollapsed||document.activeElement===host)return'';const t=ap(s.toString());return t.length>1&&t.length<90&&/\p{L}{2}/u.test(t)?t:''};
const inUi=e=>e.composedPath().includes(host);
/* bôi đen: hiện nút tra; bấm đúp: tra ngay */
let st;document.addEventListener('selectionchange',()=>{clearTimeout(st);st=setTimeout(()=>{const t=sel();if(!t||tapOn){chip.hidden=true;return}const r=getSelection().getRangeAt(0).getBoundingClientRect();if(!r.width)return;chip.textContent=`Tra “${t}”`;chip.dataset.t=t;chip.hidden=false;const w=chip.offsetWidth;chip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';chip.style.top=Math.max(8,Math.min(innerHeight-56,r.bottom+10))+'px'},260)});
chip.onpointerdown=e=>e.preventDefault();chip.onclick=()=>{const t=chip.dataset.t;chip.hidden=true;look(t)};
addEventListener('scroll',()=>chip.hidden=true,{passive:true,capture:true});
document.addEventListener('dblclick',e=>{if(inUi(e)||tapOn||e.target.closest('button,a,input,textarea,select,summary,canvas'))return;const t=sel();if(t&&!/\s/.test(t))look(t)});
/* chế độ chạm: lấy từ ngay dưới ngón tay, không kích hoạt nút của trang */
let tapOn=false;const setTap=v=>{tapOn=v;$('tap').hidden=!v;$('bt').setAttribute('aria-pressed',v);if(v&&innerWidth<=560)close()};$('bt').onclick=()=>setTap(!tapOn);$('tapx').onclick=()=>setTap(false);
const LET=/[\p{L}\p{M}’'-]/u;
function wordAt(x,y){let n,o;if(document.caretPositionFromPoint){const c=document.caretPositionFromPoint(x,y);if(c){n=c.offsetNode;o=c.offset}}else if(document.caretRangeFromPoint){const c=document.caretRangeFromPoint(x,y);if(c){n=c.startContainer;o=c.startOffset}}
 const inside=(n,a,b)=>{const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);return[...r.getClientRects()].some(k=>x>=k.left-5&&x<=k.right+5&&y>=k.top-5&&y<=k.bottom+5)};
 const at=(n,o)=>{const s=n.data;let a=o,b=o;while(a>0&&LET.test(s[a-1]))a--;while(b<s.length&&LET.test(s[b]))b++;return a<b&&inside(n,a,b)?s.slice(a,b):''};
 if(n&&n.nodeType===3){const w=at(n,o);if(w)return w}
 /* chữ trong nút: dò từng từ */
 const el=document.elementFromPoint(x,y);if(!el||el===host)return'';const W=document.createTreeWalker(el,4);let c,k=0;while((c=W.nextNode())&&k++<60){const re=/[\p{L}\p{M}’'-]+/gu;let m;while(m=re.exec(c.data))if(inside(c,m.index,m.index+m[0].length))return m[0]}return''}
const eat=e=>{if(tapOn&&!inUi(e)){e.stopPropagation();if(e.type!=='touchstart'&&e.type!=='touchend')e.preventDefault()}};
for(const t of['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend'])addEventListener(t,eat,{capture:true,passive:t.startsWith('touch')});
addEventListener('click',e=>{if(!tapOn||inUi(e))return;eat(e);let w=wordAt(e.clientX,e.clientY).replace(/^[-’']+|[-’']+$/g,'');const m=ap(w).match(/^(?:l|d|j|n|s|m|t|c|qu|jusqu|lorsqu|puisqu)’(.+)$/i);if(m&&!/^aujourd/i.test(w))w=m[1];if(w)look(w)},true);
const go=()=>{document.body.append(host);theme();hist()};document.body?go():addEventListener('DOMContentLoaded',go);
window.TU_DIEN={look,fr,vi};
})();
