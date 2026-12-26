"use strict";
/* Рисунки сайта: значки и палитры те же, что в окне программы (ui/base.js, ui/theme.js), пейзажи и устройства свои. */

const I={
folder:'<path class="f" d="M3 7.500A2.500 2.500 0 0 1 5.500 5h3.300l2.200 2.500h7.500A2.500 2.500 0 0 1 21 10v6.500a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 16.500z"/>',
photo:'<rect class="f" x="3.500" y="4.500" width="17" height="15" rx="3.500"/><circle cx="9" cy="9.700" r="1.600"/><path d="m4 17 4.600-4 3.300 2.900 3.600-3.900 4.800 4.500"/>',
video:'<rect class="f" x="3" y="6" width="12.500" height="12" rx="3.200"/><path d="m15.500 11 4.200-2.600a.9.900 0 0 1 1.300.800v5.600a.9.900 0 0 1-1.300.800L15.500 13"/>',
doc:'<path class="f" d="M6 6a2.500 2.500 0 0 1 2.500-2.500H13L18.500 9v9a2.500 2.500 0 0 1-2.500 2.500H8.500A2.500 2.500 0 0 1 6 18z"/><path d="M13 3.800V9h5.200M9.300 13h5.700M9.300 16.500h3.700"/>',
music:'<path d="M9 17.500V6.800l10-2.300v10.800"/><circle class="f" cx="6.500" cy="17.500" r="2.500"/><circle class="f" cx="16.500" cy="15.300" r="2.500"/>',
zip:'<path class="f" d="M4 8.500h16v9a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 17.500z"/><path d="m4 8.500 1.800-3.400A2 2 0 0 1 7.600 4h8.800a2 2 0 0 1 1.800 1.100L20 8.500M12 4v7.500M10 14.500h4"/>',
cloud:'<path class="f" d="M7.300 18.500a4.300 4.300 0 0 1-.6-8.560 5.600 5.600 0 0 1 10.800 1.060 3.800 3.800 0 0 1-.3 7.500z"/>',
check:'<path d="m5.500 12.500 4.200 4.200 8.800-9.200" stroke-width="2.300"/>',
clock:'<circle class="f" cx="12" cy="12" r="8.300"/><path d="M12 7.500V12l3 2"/>',
up:'<path d="M12 19.500V9m0 0 4.300 4.300M12 9l-4.300 4.300M5 4.500h14"/>',
back:'<path d="M9 5.500 4.500 10 9 14.500"/><path d="M5 10h9a5 5 0 0 1 0 10h-3.500"/>',
stub:'<path class="f" d="M7 6.500A2.500 2.500 0 0 1 9.500 4h5A2.500 2.500 0 0 1 17 6.500V20l-5-3.500L7 20z"/>',
shield:'<path class="f" d="M12 2.800 4.800 5.400v5.800c0 4.600 3 8.200 7.200 10 4.200-1.800 7.200-5.400 7.200-10V5.400z"/><path d="m8.700 11.900 2.300 2.300 4.400-4.600"/>',
play:'<path class="f" d="M8 5.800v12.400a1 1 0 0 0 1.520.85l10-6.200a1 1 0 0 0 0-1.700l-10-6.200A1 1 0 0 0 8 5.800z"/>',
pause:'<rect class="f" x="6.500" y="5" width="3.800" height="14" rx="1.300"/><rect class="f" x="13.700" y="5" width="3.800" height="14" rx="1.300"/>',
search:'<circle cx="10.800" cy="10.800" r="6.300"/><path d="m15.600 15.600 4.400 4.400"/>',
sync:'<path d="M19.500 11A7.700 7.700 0 0 0 5.700 7.800L4 10M4 5v5h5M4.500 13a7.700 7.700 0 0 0 13.800 3.200L20 14m0 5v-5h-5"/>',
gear:'<path d="M4 7h9m5 0h2M4 17h2m5 0h9"/><circle class="f" cx="15.500" cy="7" r="2.500"/><circle class="f" cx="8.500" cy="17" r="2.500"/>',
log:'<path class="f" d="M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14l-2.800-1.700L14 20l-2-1.700L10 20l-2.200-1.700L5 20z"/><path d="M9 9h6M9 13h4"/>',
sun:'<circle class="f" cx="12" cy="12" r="4"/><path d="M12 3v1.500M12 19.500V21M3 12h1.500M19.500 12H21M5.600 5.600l1.100 1.100M17.300 17.300l1.100 1.100M18.400 5.600l-1.100 1.100M6.700 17.300l-1.100 1.100"/>',
moon:'<path class="f" d="M19.500 14.300A8 8 0 0 1 9.700 4.500a8 8 0 1 0 9.800 9.800z"/>',
paint:'<path class="f" d="M12 3.700a8.300 8.300 0 1 0 0 16.600c1.500 0 2-1 1.700-2.100-.4-1.500.5-2.700 2-2.700h1.800a2.800 2.800 0 0 0 2.800-2.900C20.200 7.500 16.500 3.700 12 3.700z"/><path d="M8 11h.01M11 7.800h.01M15.300 8.700h.01" stroke-width="2.400"/>',
x:'<path d="m6.500 6.500 11 11m0-11-11 11"/>',plus:'<path d="M12 5v14M5 12h14"/>',
box:'<path class="f" d="m12 3.500 7.500 4v9l-7.500 4-7.500-4v-9z"/><path d="m4.800 7.700 7.200 3.900 7.200-3.900M12 11.600v8.700"/>',
phone:'<rect class="f" x="6.800" y="3" width="10.400" height="18" rx="2.600"/><path d="M10.800 17.800h2.400"/>',
parts:'<path class="f" d="m12 3.500 8.500 4.300-8.500 4.300-8.500-4.300z"/><path d="m3.500 12 8.500 4.300 8.500-4.300M3.500 16.200l8.500 4.300 8.500-4.300"/>',
laptop:'<rect class="f" x="5" y="5" width="14" height="10" rx="2"/><path d="M3 18.800h18"/>',
broom:'<path d="M19.500 4.500 13 11"/><path class="f" d="m10.300 9.300 4.400 4.400c-.6 3.600-3 6.300-7.200 6.800L3.500 16.500c3-.6 5.300-3 6.800-7.200z"/><path d="m7 17 2-2.300"/>',
plane:'<path class="f" d="M20.500 4.200 3.600 10.900c-.8.300-.8 1.400 0 1.700l4.500 1.500 1.700 5.100c.3.800 1.300.9 1.700.2l2.200-3 4.300 3.100c.6.400 1.400.1 1.500-.6L21.700 5.200c.1-.8-.6-1.300-1.200-1z"/><path d="m8.100 14.100 8-5.300-6.100 6.500"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

const LOGO='<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="11" fill="var(--acc)"/><path fill="var(--onacc)" d="M11 24.500a5.500 5.500 0 0 1-.7-10.950 7.200 7.200 0 0 1 13.800 1.350A4.850 4.850 0 0 1 23.700 24.500z"/><path fill="var(--acc)" d="m21.500 14.800-9.700 3.800 2.900 1 1 3 1.500-1.900 2.700 1.900z"/></svg>';
const APPLE='<path d="M12.152 6.896c-.948 0-2.415-1.078-3.960-1.040-2.040.027-3.910 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.090 1.013 1.454 2.208 3.090 3.792 3.039 1.520-.065 2.090-.987 3.935-.987 1.831 0 2.350.987 3.960.948 1.637-.026 2.676-1.480 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.220-4.857-.026-3.040 2.480-4.494 2.597-4.559-1.429-2.090-3.623-2.324-4.390-2.376-2-.156-3.675 1.090-4.610 1.090zM15.530 3.830c.843-1.012 1.400-2.427 1.245-3.830-1.207.052-2.662.805-3.532 1.818-.780.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/>';
const OS={win:'<path d="M2 4.200 10.700 3v8.400H2zM11.900 2.800 22 1.400v10H11.900zM2 12.600h8.700V21L2 19.800zM11.900 12.600H22v10l-10.100-1.400z"/>',mac:APPLE,ios:APPLE,
 droid:'<path d="M17.500 9.100 19.400 5.800a.5.500 0 0 0-.9-.5L16.600 8.600a11.600 11.600 0 0 0-9.200 0L5.500 5.300a.5.500 0 0 0-.9.500l1.900 3.300A10.800 10.800 0 0 0 1 17.700h22a10.800 10.800 0 0 0-5.500-8.600zM7 14.800a1.050 1.050 0 1 1 0-2.100 1.050 1.050 0 0 1 0 2.100zm10 0a1.050 1.050 0 1 1 0-2.100 1.050 1.050 0 0 1 0 2.100z"/>'};
const os=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${OS[n]}</svg>`;
/** Значок магазина на кнопке скачивания. */
const store=n=>n==='win'?`<svg viewBox="0 0 24 24" fill="#4cc2ff" aria-hidden="true">${OS.win}</svg>`:n==='apk'?`<svg viewBox="0 0 24 24" fill="#3ddc84" aria-hidden="true">${OS.droid}</svg>`:n==='droid'?'<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#4285f4" d="M5.200 4.100C4.800 4.500 4.600 5 4.600 5.700v20.600c0 .7.2 1.200.6 1.600L17 16z"/><path fill="#ea4335" d="M21.200 11.800 7.600 4c-.9-.5-1.800-.5-2.400.1L17 16z"/><path fill="#34a853" d="M21.200 20.200 7.600 28c-.9.500-1.800.5-2.400-.1L17 16z"/><path fill="#fbbc04" d="m21.200 11.800 4.900 2.800c1.200.700 1.200 2.100 0 2.800l-4.900 2.800L17 16z"/></svg>':`<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="as${n}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2ac9fa"/><stop offset="1" stop-color="#1f65eb"/></linearGradient></defs><rect width="32" height="32" rx="7.500" fill="url(#as${n})"/><path d="M17.700 7.300 9.900 20.800M14.300 7.300l7.800 13.500M6.700 18.600h11M21 18.600h4.300M8.600 23l-.9 1.600M23.400 23l.9 1.600" stroke="#fff" stroke-width="2.500" stroke-linecap="round" fill="none"/></svg>`;

/* ---------- Палитры из ui/theme.js ---------- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*t))};
const lum=h=>{const[r,g,b]=rgb(h).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const fix=(c,bgs,min)=>{const to=lum(bgs[0])>.18?'#000000':'#ffffff';let r=c;for(let t=0;t<=1&&bgs.some(b=>cr(r,b)<min);t+=.05)r=mix(c,to,t);return r};
const hsl=h=>{const[r,g,b]=rgb(h).map(v=>v/255),x=Math.max(r,g,b),n=Math.min(r,g,b),l=(x+n)/2,d=x-n;return[d?(x===r?(g-b)/d+6:x===g?(b-r)/d+2:(r-g)/d+4)*60%360:0,d?d/(1-Math.abs(2*l-1)):0,l]};
const unhsl=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))};return hex([f(0),f(8),f(4)])};
const fam=(n,db,da,nb,na,x={})=>({n,day:{b:db,panel:mix('#ffffff',da,.02),card:'#ffffff',ink:mix('#0d1318',da,.14),mute:mix('#53606a',da,.18),acc:da,onacc:'#ffffff',pat:mix(da,'#000000',.4),pato:.15,...x.day},night:{b:nb,panel:mix('#12171d',na,.07),card:mix('#1a2128',na,.08),ink:mix('#f4f7fa',na,.05),mute:mix('#9aa7b3',na,.16),acc:na,onacc:mix('#071018',na,.12),pat:mix(na,'#ffffff',.5),pato:.1,...x.night}});
const T={
 classic:{n:'Телеграм',day:{b:['#dfe2b4','#8dbf94','#cfdc93','#6fae8f'],panel:'#ffffff',card:'#ffffff',ink:'#0f1b23',mute:'#50606b',acc:'#1b74cb',onacc:'#ffffff',pat:'#1d5138',pato:.17},night:{b:['#1b4a5c','#0f1d2b','#27346b','#123f49'],panel:'#17212b',card:'#1d2a36',ink:'#f1f6fa',mute:'#9db0c0',acc:'#5eb5f7',onacc:'#06243a',pat:'#9fd4ff',pato:.10}},
 sunset:{n:'Закат',day:{b:['#ffdcae','#f5a99b','#ffc9b0','#dd9cc4'],panel:'#fffaf7',card:'#ffffff',ink:'#2b1420',mute:'#70505e',acc:'#bb3563',onacc:'#ffffff',pat:'#7d2546',pato:.15},night:{b:['#6b2a45','#23131f','#48235c','#7a3a2f'],panel:'#251a26',card:'#2f2230',ink:'#fdf1f5',mute:'#c0a5b2',acc:'#ff9bb5',onacc:'#3a0a1b',pat:'#ffc2d2',pato:.10}},
 arctic:{n:'Арктика',day:{b:['#f4faff','#bcd8ef','#dcebfa','#93bfe2'],panel:'#ffffff',card:'#ffffff',ink:'#0c1c2b',mute:'#4c6073',acc:'#0a6aa8',onacc:'#ffffff',pat:'#16527e',pato:.14},night:{b:['#16324a','#070b10','#0e2436','#1c2b4c'],panel:'#0d1319',card:'#141c24',ink:'#eef6fc',mute:'#93a7b8',acc:'#7cc8ff',onacc:'#04243a',pat:'#a9dcff',pato:.08}},
 sakura:fam('Сакура',['#ffe3ec','#f7b6cb','#ffd9e0','#e7a3cf'],'#c23a74',['#5a2446','#1c0f1a','#3d1b4a','#6a2a4c'],'#ff9ac4'),
 lavender:fam('Лаванда',['#ece4ff','#c3b1ee','#e0d2ff','#a9a4e6'],'#6a4bc4',['#3a2c6e','#120f22','#2b2058','#41307e'],'#b9a2ff'),
 mint:fam('Мята',['#e2faef','#a6dfc8','#d3f5e2','#86cdbd'],'#0b7d62',['#0f4a40','#08161a','#11392f','#14524e'],'#5fe0b8'),
 ocean:fam('Океан',['#cdeffb','#7dc0de','#b4e2f2','#5a9fce'],'#0b6796',['#0b3f5f','#050f1c','#0a2b47','#0f5266'],'#5cc8f2'),
 forest:fam('Лес',['#e6edc9','#9db97f','#cbdca0','#7a9f73'],'#3f6f2c',['#2c4424','#0d140d','#1f3420','#3f4f24'],'#a5d67a'),
 coffee:fam('Кофе',['#f6e9d6','#d9b88f','#efd9b6','#c49c7a'],'#8a5426',['#4a3324','#17100c','#3a261a','#5a3d24'],'#f0b67f'),
 dawn:fam('Рассвет',['#ffe9c7','#ffb88a','#ffd5dd','#a9b9f2'],'#b5482a',['#6a3a2a','#14121f','#45264f','#2a3668'],'#ffb07c'),
 neon:fam('Неон',['#e9fbff','#b8a7ff','#ffd0f4','#7fe3ff'],'#8a21c9',['#3d0b6b','#07051a','#0a3a6b','#7a0f5e'],'#ff6be6'),
 graphite:fam('Графит',['#eceff2','#bcc5cd','#dde2e6','#a2adb7'],'#3d5466',['#2c343b','#101316','#232a30','#343d45'],'#b4c6d4'),
 pure:fam('Чистая',['#ffffff','#eef0f2','#f7f8f9','#e2e6ea'],'#1b74cb',['#0c0c0c','#000000','#060606','#101010'],'#5eb5f7',{day:{pato:.05},night:{panel:'#0b0b0c',card:'#151517',pato:.05}})};

/* ---------- Файлы и папки ---------- */
const FOLDER='<svg class="obj" viewBox="0 0 120 96" aria-hidden="true"><path class="fb" d="M6 18A12 12 0 0 1 18 6h24c4 0 7 1.500 9.500 4.500L58 18h44a12 12 0 0 1 12 12v44H6z"/><rect x="16" y="25" width="88" height="42" rx="6" fill="#fff" opacity=".88"/><path class="ff" d="M6 40a10 10 0 0 1 10-10h88a10 10 0 0 1 10 10v38a12 12 0 0 1-12 12H18A12 12 0 0 1 6 78z"/><path fill="#fff" opacity=".22" d="M6 40a10 10 0 0 1 10-10h88a10 10 0 0 1 10 10v14H6z"/></svg>';
const paper=(c,l,inner)=>`<svg class="obj" viewBox="0 0 92 112" aria-hidden="true"><path fill="#f7fafc" d="M12 4h46l24 24v72a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8z"/><path fill="#c3d0dc" d="M58 4l24 24H66a8 8 0 0 1-8-8z"/>${inner}<rect x="14" y="82" width="${l.length*9+14}" height="18" rx="6" fill="${c}"/><text x="${14+(l.length*9+14)/2}" y="95.500" text-anchor="middle" font-family="Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#fff">${l}</text></svg>`;
const lines=(...w)=>w.map((x,i)=>`<rect x="14" y="${34+i*9}" width="${x}" height="4" rx="2" fill="#b4c2cf"/>`).join('');
const KIND={pdf:()=>paper('#cf3340','PDF','<rect x="14" y="18" width="30" height="8" rx="3" fill="#e79aa1"/>'+lines(62,54,60,38)),
 docx:()=>paper('#1f66bd','DOCX','<rect x="14" y="18" width="34" height="8" rx="3" fill="#8fb4de"/>'+lines(62,58,62,44)),
 xlsx:()=>paper('#17804c','XLSX',[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${14+c*20}" y="${32+r*11}" width="18" height="9" rx="2" fill="${r&&c<2?'#c9d5df':'#9ed3b7'}"/>`).join('')).join('')),
 mp3:()=>'<svg class="obj" viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="22" fill="#e65a86"/><path d="M40 68V34l30-7v34" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><circle cx="32" cy="68" r="9" fill="#fff"/><circle cx="62" cy="61" r="9" fill="#fff"/></svg>',
 zip:()=>'<svg class="obj" viewBox="0 0 100 100" aria-hidden="true"><path fill="#c97a17" d="M20 10h60l14 24H6z"/><path fill="#f7b84a" d="M6 32h88v48a14 14 0 0 1-14 14H20A14 14 0 0 1 6 80z"/><path fill="#fff" opacity=".9" d="M44 10h12v36H44z"/><rect x="36" y="46" width="28" height="18" rx="6" fill="#fff"/></svg>'};

/* ---------- Пейзажи: превью вымышленных фото и видео ---------- */
let uid=0;
/** Плавный склон: `y` высота, `a` размах, `s` сдвиг рисунка. */
const ridge=(y,a,s,peak=0)=>{const p=[];for(let x=-40;x<=440;x+=peak?48:60)p.push([x,y+a*Math.sin(x/61+s)*.6+a*Math.sin(x/27+s*2.3)*.4*(peak?1.900:1)]);
 let d=`M-40 320V${p[0][1].toFixed(1)}`;for(let i=1;i<p.length;i++){const[q,w]=[p[i-1],p[i]];d+=peak?`L${w[0]} ${w[1].toFixed(1)}`:`Q${q[0]} ${q[1].toFixed(1)} ${(q[0]+w[0])/2} ${((q[1]+w[1])/2).toFixed(1)}`}return d+'L440 320z'};
const pine=(x,y,h,c)=>`<path fill="${c}" d="M${x} ${y-h}l${h*.2} ${h*.36}h-${h*.09}l${h*.17} ${h*.3}h-${h*.1}l${h*.18} ${h*.34}h-${h*.72}l${h*.18}-${h*.34}h-${h*.1}l${h*.17}-${h*.3}h-${h*.09}z"/>`;
const glint=(x,y,c)=>[[0,60],[13,38],[25,52],[38,26],[50,40]].map(([d,w])=>`<rect x="${x-w/2}" y="${y+d}" width="${w}" height="3.500" rx="1.750" fill="${c}" opacity=".75"/>`).join('');
const SC={
 sea:['#f58a6b','#ffd9a0',()=>`<circle cx="262" cy="172" r="34" fill="#fff1c9"/><path fill="#c9627a" d="M-10 184q70-52 150-14 40 18 70 14v20H-10z"/><rect y="182" width="400" height="120" fill="#4b6d9c"/><rect y="182" width="400" height="40" fill="#e0887f" opacity=".45"/>${glint(262,192,'#ffe3ad')}<path fill="#24395e" d="M92 226h64q-8 20-26 20h-14q-18 0-24-20z"/><path fill="#fff6e6" d="M122 220v-66q34 34 36 66z"/><path fill="#f3c9a8" d="M117 220v-50q-24 28-26 50z"/><path fill="#2a3f66" d="M-10 268q90-20 190 6t230-8v50H-10z"/>`],
 mount:['#5fa3d8','#dcefff',()=>`<circle cx="320" cy="62" r="24" fill="#fff8dd"/><path fill="#8fb1d2" d="${ridge(150,40,1.200,1)}"/><path fill="#4f789f" d="M-20 300 110 74l52 70 34-34 118 190z"/><path fill="#f7fbff" d="m110 74 52 70-19 6-20-20-14 22-20-18-16 12z"/><path fill="#37597a" d="M110 74 90 130l24 40-18 130h218L196 110l-34 34z" opacity=".45"/><path fill="#5b8a5c" d="${ridge(232,16,2)}"/><path fill="#33613f" d="${ridge(262,12,4)}"/>${[24,52,300,334,366].map((x,i)=>pine(x,284,54+i%3*13,'#1f4530')).join('')}`],
 lake:['#8fd0d8','#f8f0cf',()=>`<path fill="#7fb2ae" d="${ridge(142,34,.4)}"/><path fill="#4d8c84" d="${ridge(170,26,2.800)}"/><rect y="192" width="400" height="110" fill="#6fc0c9"/><path fill="#4d8c84" opacity=".4" d="M0 192h400q-60 34-150 22t-250 6z"/>${glint(90,206,'#fdf8df')}<path fill="#3f6b45" d="M-10 262q160-38 420-10v60H-10z"/><path fill="#f08a3c" d="m262 192 56 74h-104z"/><path fill="#c9622a" d="m262 192 56 74h-40z"/><path fill="#5b2f1c" d="m258 214 14 52h-24z"/>${[24,60,352,382].map((x,i)=>pine(x,276,84+i%2*22,'#234a33')).join('')}`],
 dune:['#e9975b','#ffe3b3',()=>`<circle cx="96" cy="92" r="30" fill="#fff5d6"/><path fill="#d98b55" d="${ridge(168,24,.6)}"/><path fill="#c4703f" d="M-10 214q110-64 214-22t206-26v140H-10z"/><path fill="#8f4a2e" d="M204 192q-60 40-30 120h236V166q-110 62-206 26z" opacity=".5"/><path fill="#e9a969" d="M-10 262q130-52 250-6t170-20v80H-10z"/><g fill="#4d2618"><path d="M262 178q4-16 14-15 5-12 13 0 12-1 12 14l-3 20h-4l-1-13h-18l-1 13h-4zM300 172l9-13 8 1-2 5-6 1-5 13z"/><path d="M222 186q4-14 12-13 4-10 11 0 10-1 10 12l-3 17h-3l-1-11h-15l-1 11h-4zM255 181l7-11 7 1-2 4-4 1-5 11z"/></g>`],
 city:['#241f55','#d3648a',()=>`<circle cx="318" cy="64" r="20" fill="#ffeccb"/><g fill="#54337a">${[[0,52,130],[54,40,96],[98,56,142],[158,36,110],[198,60,84],[262,44,134],[310,50,104],[364,44,146]].map(([x,w,y])=>`<rect x="${x}" y="${y}" width="${w}" height="200"/>`).join('')}</g><g fill="#1b1840">${[[-6,60,176],[62,46,148],[116,62,190],[186,40,140],[234,66,182],[308,44,158],[360,50,194]].map(([x,w,y])=>`<rect x="${x}" y="${y}" width="${w}" height="180" rx="3"/>`).join('')}</g><g fill="#ffd27a">${[[72,164],[88,164],[72,184],[196,156],[208,176],[196,196],[246,198],[268,198],[284,218],[318,174],[332,194],[128,206],[150,206],[150,226],[10,192],[30,212],[376,210],[88,204]].map(([x,y])=>`<rect x="${x}" y="${y}" width="9" height="11" rx="2"/>`).join('')}</g><rect y="252" width="400" height="60" fill="#120f2c"/><path stroke="#ff9d6e" stroke-width="4" stroke-linecap="round" d="M20 270h90M150 270h50M250 270h120"/><path stroke="#7fc6ff" stroke-width="3" stroke-linecap="round" d="M60 284h60M190 284h100"/>`],
 forest:['#9ccf9a','#fff3c2',()=>`<circle cx="210" cy="96" r="38" fill="#fffbe4"/>${[10,60,104,160,250,300,350,392].map((x,i)=>pine(x,220,110+i%3*26,'#7fb27c')).join('')}${[34,90,310,372].map((x,i)=>pine(x,264,160+i%2*30,'#3f7a4a')).join('')}<path fill="#2c5836" d="${ridge(250,10,1)}"/><path fill="#5d3a24" d="M196 264h34l7 28h-48z"/><path fill="#ff9a3c" d="M213 216q24 26 12 48h-26q-12-20 4-30 2 8 6 8 6-10 4-26z"/><path fill="#ffe07a" d="M213 240q10 14 4 24h-10q-5-12 6-24z"/>`],
 snow:['#a9c4e8','#f6e5ee',()=>`<path fill="#c3d4ec" d="${ridge(170,22,2)}"/><path fill="#fff" d="${ridge(222,12,.5)}"/><path fill="#b0503f" d="M150 168h110v70H150z"/><path fill="#8e3b30" d="M224 168h36v70h-36z"/><path fill="#fff" d="m136 172 68-52 70 52-10 8-60-44-58 44z"/><rect x="166" y="188" width="26" height="24" rx="3" fill="#ffe08a"/><rect x="232" y="194" width="20" height="44" rx="3" fill="#5a2a22"/>${[60,96,312,350].map((x,i)=>pine(x,248,84+i%2*20,'#4e7a78')).join('')}<path fill="#eaf1fb" d="${ridge(258,8,3)}"/>${[[30,40],[80,90],[130,50],[190,70],[250,40],[300,90],[360,60],[340,140],[40,150],[110,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.500" fill="#fff"/>`).join('')}`]};
const scene=(k,fit='slice')=>{const[a,b,draw]=SC[k],id='s'+uid++;return`<svg class="sc" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid ${fit}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".75" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>${draw()}</svg>`};

/* ---------- Устройства ---------- */
/** Экран программы в миниатюре; цвета берёт из темы страницы. */
const mini=(x,y,w,h,wide)=>{const id='m'+uid++,u=wide?w/16:w/7,tile=(tx,ty,s,k)=>`<rect x="${tx}" y="${ty}" width="${s}" height="${s*.86}" rx="${s*.16}" fill="var(--card)"/>`+(k?`<svg x="${tx+s*.08}" y="${ty+s*.08}" width="${s*.84}" height="${s*.54}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${scene(k)}</svg>`:`<svg x="${tx+s*.18}" y="${ty+s*.1}" width="${s*.64}" height="${s*.5}">${FOLDER}</svg>`)+`<rect x="${tx+s*.12}" y="${ty+s*.7}" width="${s*.5}" height="${s*.06}" rx="${s*.03}" fill="var(--ink)" opacity=".55"/>`;
 let s=`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${wide?6:w*.13}"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--b2)"/><ellipse cx="${x}" cy="${y}" rx="${w*.6}" ry="${h*.6}" fill="var(--b1)" opacity=".8"/><ellipse cx="${x+w}" cy="${y+h}" rx="${w*.5}" ry="${h*.5}" fill="var(--b4)" opacity=".8"/>`;
 if(wide){s+=`<rect x="${x+u*.4}" y="${y+u*.4}" width="${u*4}" height="${h-u*.8}" rx="${u*.5}" fill="var(--panel)" opacity=".86"/><rect x="${x+u*.8}" y="${y+u*.8}" width="${u*3.200}" height="${u*.9}" rx="${u*.3}" fill="var(--acc)"/>${[0,1,2,3,4].map(i=>`<rect x="${x+u*1.200}" y="${y+u*(2.200+i*.8)}" width="${u*(1.800+i%3*.35)}" height="${u*.2}" rx="${u*.1}" fill="var(--ink)" opacity=".5"/>`).join('')}<rect x="${x+u*4.800}" y="${y+u*.4}" width="${u*10.800}" height="${u*1.100}" rx="${u*.5}" fill="var(--panel)" opacity=".86"/>`;
  ['','sea','mount','','city','lake','dune','snow','forest','','sea','lake'].forEach((k,i)=>s+=tile(x+u*(4.800+i%4*2.750),y+u*(1.900+Math.floor(i/4)*2.600),u*2.550,k));}
 else{s+=`<rect x="${x+u*.5}" y="${y+u*1.700}" width="${u*2.600}" height="${u*.5}" rx="${u*.2}" fill="var(--ink)" opacity=".85"/><rect x="${x+u*.4}" y="${y+u*2.700}" width="${w-u*.8}" height="${u}" rx="${u*.5}" fill="var(--card)"/><path d="M${x} ${y+u*5}q0-${u*.9} ${u*.9}-${u*.9}h${w-u*1.800}q${u*.9} 0 ${u*.9} ${u*.9}V${y+h}H${x}z" fill="var(--panel)"/>`;
  ['','sea','mount','','city','forest'].forEach((k,i)=>s+=tile(x+u*(.45+i%2*3.150),y+u*(4.700+Math.floor(i/2)*2.900),u*2.950,k));
  s+=`<rect x="${x}" y="${y+h-u*1.500}" width="${w}" height="${u*1.500}" fill="var(--panel)"/><rect x="${x+u*.7}" y="${y+h-u*1.150}" width="${u*1.500}" height="${u*.7}" rx="${u*.35}" fill="var(--acc)"/>`}
 return s+'</g>'};
const DEV={
 win:(x,y)=>`<path fill="#aeb9c3" d="M${x+186} ${y+262}h68l10 62h-88z"/><path fill="#8794a0" d="M${x+186} ${y+262}h68l3 18h-74z"/><rect x="${x+140}" y="${y+322}" width="160" height="12" rx="6" fill="#c9d2da"/><rect x="${x}" y="${y}" width="440" height="268" rx="16" fill="#1a2128"/><rect x="${x+1.500}" y="${y+1.500}" width="437" height="265" rx="15" fill="none" stroke="#5a6671" stroke-width="2"/>${mini(x+11,y+11,418,246,1)}`,
 mac:(x,y)=>`<rect x="${x+34}" y="${y}" width="332" height="216" rx="14" fill="#1a2026"/><rect x="${x+35}" y="${y+1}" width="330" height="214" rx="13" fill="none" stroke="#8b969f" stroke-width="2"/>${mini(x+43,y+11,314,195,1)}<rect x="${x+170}" y="${y}" width="60" height="13" rx="6" fill="#1a2026"/><path fill="#d5dbe0" d="M${x} ${y+214}h400v8q0 12-16 12H${x+16}q-16 0-16-12z"/><path fill="#9da8b1" d="M${x+160} ${y+214}h80q-2 9-10 9h-60q-8 0-10-9zM${x+4} ${y+226}h392q-4 8-12 8H${x+16}q-8 0-12-8z"/>`,
 droid:(x,y)=>`<rect x="${x}" y="${y}" width="124" height="256" rx="22" fill="#14191e"/><rect x="${x+1}" y="${y+1}" width="122" height="254" rx="21" fill="none" stroke="#66727c" stroke-width="2"/>${mini(x+6,y+6,112,244)}<circle cx="${x+62}" cy="${y+15}" r="4" fill="#14191e"/>`,
 ios:(x,y)=>`<rect x="${x}" y="${y}" width="124" height="254" rx="27" fill="#14191e"/><rect x="${x+1.500}" y="${y+1.500}" width="121" height="251" rx="26" fill="none" stroke="#c4a98c" stroke-width="3"/>${mini(x+7,y+7,110,240)}<rect x="${x+43}" y="${y+13}" width="38" height="11" rx="5.500" fill="#14191e"/>`};
const puff=(x,y,k,o=1)=>`<path transform="translate(${x} ${y}) scale(${k})" opacity="${o}" fill="var(--cl)" d="M44 100a42 42 0 0 1-3-84 62 62 0 0 1 112-22 50 50 0 0 1 78 34 37 37 0 0 1-5 72z"/>`;
const jet=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path fill="#fff" d="M0 34 120-14 84 74 54 50z"/><path fill="var(--acc)" d="M120-14 54 50 50 82 68 61 84 74z"/><path fill="var(--ink)" opacity=".28" d="M120-14 54 50 50 82z"/></g>`;
/** Сцена с облаками; что стоит на столе, передаёт `inner`. */
const sky=(w,h,inner,trail)=>{const id='k'+uid++;return`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky)"/><stop offset=".95" stop-color="var(--sky2)"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/><circle cx="${w*.8}" cy="${h*.3}" r="${h*.17}" fill="var(--moon)"/>${puff(w*.03,h*.2,h/520,.55)}${puff(w*.7,h*.34,h/430,.6)}${puff(w*.36,h*.08,h/700,.4)}${trail}<path fill="var(--cl)" opacity=".75" d="M0 ${h*.78}q${w*.12}-${h*.16} ${w*.27}-${h*.03}t${w*.3}-${h*.03} ${w*.43} ${h*.02}V${h}H0z"/>${inner}<path fill="var(--cl)" d="M0 ${h*.965}q${w*.09}-${h*.07} ${w*.2}-${h*.01}t${w*.24} 0 ${w*.26} 0 ${w*.3} 0V${h}H0z"/></svg>`};
const poster=()=>sky(1240,560,DEV.win(300,150)+DEV.mac(690,258)+DEV.droid(136,236)+DEV.ios(1080,238),`<path d="M60 180q180-150 420-96t420-20" fill="none" stroke="var(--trail)" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"/>${jet(900,30,.8)}`);
const soonPic=k=>{const at={win:[40,56],mac:[60,130],droid:[198,96],ios:[198,96]}[k];return sky(520,380,DEV[k](...at),`<path d="M20 120q90-90 200-70t150-14" fill="none" stroke="var(--trail)" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/>${jet(380,14,.6)}`)};
/** Камера, телефон, диск и флешка в одном разветвителе. */
const USB=()=>{const wire=x=>`<path d="M${x} 150V190" stroke="#10161b" stroke-width="9"/><path d="M${x} 150V190" stroke="var(--acc)" stroke-width="3"/>`;return`<svg viewBox="0 0 560 236" fill="none" aria-hidden="true"><ellipse cx="270" cy="216" rx="250" ry="9" fill="#000" opacity=".2"/>${wire(104)}${wire(240)}${wire(350)}
<path d="M480 197h100" stroke="#10161b" stroke-width="9"/><path d="M480 197h100" stroke="var(--acc)" stroke-width="3"/>
<path fill="#2b343c" d="M70 58h20v12H70zM82 62l10-18h34l10 18z"/><rect x="34" y="60" width="140" height="92" rx="18" fill="#2b343c"/><path fill="#3b4751" d="M52 60h104a18 18 0 0 1 18 18v8H34v-8a18 18 0 0 1 18-18z"/><rect x="146" y="70" width="16" height="9" rx="4" fill="#ffe2a0"/><circle cx="104" cy="108" r="37" fill="#dfe6ec"/><circle cx="104" cy="108" r="31" fill="#161c21"/><circle cx="104" cy="108" r="21" fill="#2f5f8c"/><circle cx="104" cy="108" r="11" fill="#0e1b28"/><circle cx="95" cy="98" r="6" fill="#cfe9ff"/>
<rect x="206" y="26" width="68" height="128" rx="14" fill="#14191e"/><rect x="207" y="27" width="66" height="126" rx="13" stroke="#8a96a0" stroke-width="2"/>${mini(211,31,58,118)}
<rect x="306" y="52" width="88" height="102" rx="16" fill="#c9d2da"/><path fill="#e9eef2" d="M322 52h56a16 16 0 0 1 16 16v4H306v-4a16 16 0 0 1 16-16z"/><path fill="#aab6c0" d="M306 132h88v6a16 16 0 0 1-16 16h-56a16 16 0 0 1-16-16z"/><rect x="322" y="88" width="56" height="7" rx="3.500" fill="#93a1ac"/><rect x="322" y="102" width="36" height="7" rx="3.500" fill="#93a1ac"/><circle cx="378" cy="143" r="4" fill="var(--acc)"/>
<rect x="433" y="146" width="28" height="44" rx="3" fill="#dfe5ea"/><path stroke="#7b8791" stroke-width="5" d="M440 160h5M449 160h5"/><rect x="424" y="66" width="46" height="88" rx="13" fill="var(--acc)"/><path fill="#fff" opacity=".3" d="M437 66h8v88h-8a13 13 0 0 1-13-13V79a13 13 0 0 1 13-13z"/><circle cx="447" cy="82" r="6" fill="#10161b" opacity=".55"/>
<rect x="60" y="182" width="430" height="32" rx="12" fill="#dbe2e8"/><path fill="#aeb9c3" d="M60 200h430v2a12 12 0 0 1-12 12H72a12 12 0 0 1-12-12z"/>${[104,240,350,447].map(x=>`<rect x="${x-17}" y="182" width="34" height="8" rx="2" fill="#39444d"/><circle cx="${x+30}" cy="192" r="3" fill="#25a35c"/>`).join('')}</svg>`};

/* ---------- След самолётика: светится за стеклом ---------- */
const TRAILS={
 hero:k=>`M-120 ${930+k}C240 ${1120+k*2} 470 ${470+k} 850 ${610+k*1.5}S1560 ${690-k} 1415 ${340-k*.6}Q1392 ${215-k*.2} 1318 158`,
 up:k=>`M-120 ${600+k}C260 ${740+k*2} 520 ${200-k} 860 ${330+k}S1300 ${300+k*2} 1580 ${190+k}`,
 down:k=>`M-120 ${120+k}C240 ${-20+k*2} 460 ${620-k} 800 ${470+k}S1240 ${380+k*2} 1580 ${540+k}`,
 loop:k=>`M1580 ${90+k}C1400 ${120+k*2} 1240 ${560-k} 1000 ${430+k}S1120 ${110-k} 1580 ${440+k*1.5}`,
 low:k=>`M-120 ${640+k}C200 ${760+k*2} 460 ${1110-k} 800 ${960+k}S1300 ${800+k*2} 1580 ${1010+k}`};
const trail=n=>{const id='t'+uid++,p=TRAILS[n],line=(k,w,o,c=`url(#${id})`)=>`<path d="${p(k)}" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
 return`<svg class="trail ${n}" viewBox="0 0 1440 1100" preserveAspectRatio="xMidYMin slice" fill="none" stroke-linecap="round" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0"><stop offset="0" stop-color="var(--glow2)"/><stop offset=".55" stop-color="var(--acc)"/><stop offset="1" stop-color="var(--glow2)"/></linearGradient></defs><g class="haze">${line(0,130,.42)}${line(0,44,.5)}</g>${[-46,-30,-16,-6,6,18,34,52].map((k,i)=>line(k,1.5+i%3*.7,.35+i%2*.3)).join('')}${line(0,5,.95)}${line(0,1.8,.9,'#fff')}${n==='hero'?jet(1296,104,.72):''}</svg>`};

/* ---------- «Видео» в плеере: живой шёлк из света ----------
   Кадр зависит только от секунды, поэтому работают и пауза, и перемотка. Все скорости кратны длине ролика:
   конец плавно переходит в начало. Без WebGL остаётся градиент из `.vid`. */
const film=len=>{const cv=document.createElement('canvas'),gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
 cv.setAttribute('aria-hidden','true');if(!gl)return{cv,draw(){}};
 const FS=`precision highp float;uniform vec2 r;uniform float t;
float W(float n){return t*n*${(2*Math.PI/len).toFixed(8)};}
vec2 flow(vec2 p){for(int i=1;i<6;i++){float k=float(i);
 p.x+=.62/k*cos(k*1.55*p.y+W(9.+k*2.)+k*1.3);p.y+=.55/k*cos(k*1.35*p.x-W(7.+k*3.)+k*2.1);}return p;}
float high(vec2 p){vec2 q=flow(p);return .5+.5*sin(q.x*1.7+q.y*1.2+W(6.));}
void main(){vec2 u=(gl_FragCoord.xy-.5*r)/r.y;float a=.32;mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 p=m*u*vec2(1.25,2.1)+vec2(.4,.2);
 float e=.012,h=high(p),dx=high(p+vec2(e,0.))-h,dy=high(p+vec2(0.,e))-h;vec3 n=normalize(vec3(-dx/e*.55,-dy/e*.55,1.));
 vec2 q=flow(p);float s=.5+.5*sin(q.y*.9-q.x*.5+W(4.)),z=.5+.5*sin(u.x*1.6+W(5.)+q.x*.4);
 vec3 c=mix(vec3(.05,.10,.42),vec3(.36,.12,.85),s);c=mix(c,vec3(.98,.24,.55),smoothstep(.35,1.,z*h+.18*s));c=mix(c,vec3(1.,.62,.28),smoothstep(.62,1.05,h*z+.12));c=mix(c,vec3(.10,.78,.95),smoothstep(.55,1.,(1.-z)*h+.1)*.85);
 vec3 l=normalize(vec3(-.45,.65,.62));float d=max(dot(n,l),0.),g=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),26.);
 c*=.16+1.12*d;c+=g*vec3(1.,.9,.95)*.55;c*=.35+.65*smoothstep(.02,.55,h);c*=1.-.35*dot(u*vec2(.62,1.),u*vec2(.62,1.));
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/160.;gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.88)),1.);}`;
 const pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);gl.attachShader(pr,x)}
 gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.hidden=true;return{cv,draw(){}}}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const ur=gl.getUniformLocation(pr,'r'),ut=gl.getUniformLocation(pr,'t');
 return{cv,draw(t){const k=Math.min(devicePixelRatio||1,1.5,1400/(cv.clientWidth||1)),w=Math.round(cv.clientWidth*k),h=Math.round(cv.clientHeight*k);if(!w||!h)return;
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}gl.uniform2f(ur,w,h);gl.uniform1f(ut,t);gl.drawArrays(gl.TRIANGLES,0,3)}}};

/* ---------- Бесконечность: светится за стеклом, по ней бежит свет ---------- */
const endless=()=>{const id='t'+uid++,P='M600 250C745 20 1110 20 1110 250S745 480 600 250S90 20 90 250S455 480 600 250Z',c=`url(#${id})`,
 line=(w,o,k=1,s=c)=>`<path d="${P}" stroke="${s}" stroke-width="${w}" opacity="${o}"${k===1?'':` transform="translate(${600*(1-k)} ${250*(1-k)}) scale(${k})"`}/>`;
 return`<svg class="loop" viewBox="0 0 1200 500" fill="none" stroke-linecap="round" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="90" y1="0" x2="1110" y2="0"><stop offset="0" stop-color="var(--glow2)"/><stop offset=".5" stop-color="var(--acc)"/><stop offset="1" stop-color="var(--glow2)"/></linearGradient></defs><g class="haze">${line(76,.45)}${line(26,.5)}</g>${[.9,.93,.96,1.03,1.06].map((k,i)=>line(1.4+i%2*.8,.34+i%3*.1,k)).join('')}${line(6,.9)}${line(1.8,.85,1,'#fff')}<path class="run" pathLength="100" d="${P}" stroke="#fff" stroke-width="5"/></svg>`};
