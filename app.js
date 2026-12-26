"use strict";
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');
const saved=(()=>{try{return JSON.parse(localStorage.getItem('tgdrive-site-2'))||{}}catch{return{}}})();

/* ---------- Кнопки платформ: `url` скачивает файл релиза, `l` надпись на такой кнопке. Пусто: кнопка открывает окно «Скоро».
   Новый релиз: поменяйте здесь `url`, а в `SAFE` ниже отчёт о том же файле. ---------- */
const PLATS=[
 {id:'win',n:'Windows',url:'https://github.com/uabordercrossing/tgdrive-releases/releases/download/v1.0.389/TgDrive-1.0.389.zip',l:['Для Windows','Скачать программу'],s:['Скоро для Windows','Скачать программу'],w:'TgDrive для Windows скоро можно будет скачать прямо здесь.',p:'Управляйте своим облаком с компьютера или ноутбука. Папки, видео и поиск в одном окне.'},
 {id:'droid',n:'Android',url:'https://github.com/uabordercrossing/tgdrive-releases/releases/download/v1.0.365/TgDrive-1.0.365.apk',l:['Для Android','Скачать APK'],s:['Скоро в','Google Play'],w:'TgDrive скоро появится в Google Play.',p:'Облако в вашем кармане. Фото, видео и папки телефона всегда под рукой.'},
 {id:'mac',n:'Mac',url:'',s:['Скоро в','Mac App Store'],w:'TgDrive скоро появится в Mac App Store.',p:'Управляйте своим облаком с MacBook или iMac. Папки, видео и поиск в одном окне.'},
 {id:'ios',n:'iPhone',url:'',s:['Скоро в','App Store'],w:'TgDrive скоро появится в App Store.',p:'Облако в вашем кармане. Фото, видео и файлы iPhone всегда под рукой.'}];
const get=(p,cls,inner)=>p.url?`<a class="${cls}" href="${esc(p.url)}">${inner}</a>`:`<button type="button" class="${cls}" data-soon="${p.id}" aria-haspopup="dialog">${inner}</button>`;
$('[data-gets]').innerHTML=PLATS.map(p=>get(p,'get',os(p.id)+p.n)).join('');
$('#plats').innerHTML=PLATS.map(p=>`<article class="plat"><h3>${os(p.id)}${p.n}</h3><p>${p.p}</p>${get(p,'shop',`${store(p.url&&p.id==='droid'?'apk':p.id)}<span><small>${(p.url?p.l:p.s)[0]}</small>${(p.url?p.l:p.s)[1]}</span>`)}</article>`).join('');
/* Настоящие отчёты VirusTotal о файлах релиза. Новый релиз: проверьте новые файлы и замените дату, `v`, `sha` и `of`
   (сколько антивирусов проверило). Нашёл хоть один: строку не ставить. Пусто: отметки на странице нет. */
const SAFE={d:'26 декабря 2026',files:[
 {n:'Windows',v:'1.0.389',of:68,sha:'6fa1daa655698c32228b30376b8af9ece2c8f620606707ab2044961f498ce392'},
 {n:'Android',v:'1.0.365',of:68,sha:'22ebc7beeb82daff7718b9ab28ee5f58a7c1ec3fd252f031aef2ae13bcfcea4f'}]};
if(SAFE.files.length)$('#safe').innerHTML=`${ic('shield')}<div><b>Проверено на VirusTotal</b><span>${SAFE.files.map(f=>f.n+' '+f.v).join(' и ')}, ${SAFE.d}. Угроз не найдено.</span></div><nav aria-label="Отчёты VirusTotal">${SAFE.files.map(f=>`<a href="https://www.virustotal.com/gui/file/${f.sha}" target="_blank" rel="noopener">${f.n}: 0 угроз<small>${f.of} антивирусов, отчёт</small></a>`).join('')}</nav>`;
$('#poster').innerHTML=poster();
document.addEventListener('click',e=>{const b=e.target.closest('[data-soon]');if(!b)return;const p=PLATS.find(x=>x.id===b.dataset.soon);
 $('#soonpic').innerHTML=soonPic(p.id);$('#soonh').textContent='TgDrive для '+p.n+' скоро';$('#soonp').textContent=p.w+' Эта же кнопка сразу приведёт к скачиванию.';$('#soon').showModal()});
$('#soon').addEventListener('click',e=>{if(e.target.id==='soon')e.target.close()});

$$('[data-logo]').forEach(x=>x.outerHTML=LOGO);
$$('[data-i]').forEach(x=>x.outerHTML=ic(x.dataset.i));
$$('[data-trail]').forEach(x=>x.insertAdjacentHTML('afterbegin',trail(x.dataset.trail)));
$('#endless').insertAdjacentHTML('afterbegin',endless());
$$('[data-scene]').forEach(x=>x.insertAdjacentHTML('afterbegin',scene(x.dataset.scene)));

/* ---------- Темы ---------- */
const look={t:T[saved.t]?saved.t:'classic',m:saved.m==='day'?'day':'night'};
const night=()=>look.m==='night'; // сайт открывается тёмным, день включают в «Темах»
const wall=b=>`radial-gradient(90% 90% at 12% 8%,${b[0]},transparent 70%),radial-gradient(90% 90% at 92% 14%,${b[2]},transparent 70%),radial-gradient(100% 100% at 82% 96%,${b[3]},transparent 70%),${b[1]}`;
function paint(){
 const n=night(),v=T[look.t][n?'night':'day'],set=(a,b)=>R.style.setProperty('--'+a,b),on=[v.panel,v.card],tint=mix(v.panel,v.acc,.12);
 R.classList.toggle('night',n);
 v.b.forEach((c,i)=>set('b'+(i+1),c));for(const k of['panel','card','acc'])set(k,v[k]);
 // Чёрный фон с оттенком темы и второй цвет свечения за стеклом.
 const bg=mix(v.b[1],'#000000',.62),[h,s,l]=hsl(v.acc);set('bg',bg);set('glow2',unhsl((h+325)%360,Math.min(1,s*1.05),l));if(n)on.push(bg,mix(bg,v.acc,.36)); // второе: стекло там, где за ним светлее всего
 // Крупный текст лежит прямо на обоях, поэтому читаемость считаем и по ним.
 set('ink',fix(v.ink,[...on,...v.b],7));set('mute',fix(v.mute,[...on,...v.b],5));set('soft',fix(v.mute,[...on,tint],4.6));
 set('link',fix(v.acc,[...on,tint,mix(v.panel,v.acc,.2)],4.6));
 set('onacc',cr(v.onacc,v.acc)>=4.5?v.onacc:cr('#ffffff',v.acc)>cr('#0b141b',v.acc)?'#ffffff':'#0b141b');
 $('#mode').innerHTML=[['night','moon','Ночь'],['day','sun','День']].map(([k,i,t])=>`<button type="button" data-m="${k}" aria-pressed="${n===(k==='night')}">${ic(i)}${t}</button>`).join('');
 $('#swatches').innerHTML=Object.entries(T).map(([id,t])=>{const w=t[n?'night':'day'];return`<button type="button" class="sw" data-t="${id}" aria-pressed="${id===look.t}"><span style="background:${wall(w.b)}"><i style="background:${w.panel}"><b style="background:${w.acc}"></b><b style="background:${w.mute}"></b><b style="background:${w.mute}"></b></i><em style="background:${w.card}"></em><em style="background:${w.card}"></em><em style="background:${w.card}"></em><em style="background:${w.acc}"></em></span>${t.n}</button>`}).join('')}
/** Новая тема расходится кругом от места нажатия, как в программе. */
function change(fn,e,again){
 const go=()=>{fn();paint();$(again)?.focus({preventScroll:true});try{localStorage.setItem('tgdrive-site-2',JSON.stringify(look))}catch{}};
 if(!document.startViewTransition||calm.matches)return go();
 const b=e.target.getBoundingClientRect(),x=e.clientX||b.x+b.width/2,y=e.clientY||b.y+b.height/2,far=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 document.startViewTransition(go).ready.then(()=>R.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${far}px at ${x}px ${y}px)`]},{duration:520,easing:'cubic-bezier(.3,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})}
$('#swatches').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)change(()=>look.t=b.dataset.t,e,`[data-t="${b.dataset.t}"]`)});
$('#mode').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)change(()=>look.m=b.dataset.m,e,`[data-m="${b.dataset.m}"]`)});
paint();

/* ---------- Окно ---------- */
const DIRS=[['Отпуск','cloud'],['Документы','cloud'],['Музыка','cloud'],['Из Telegram','cloud'],['Фото','pc'],['Работа','pc']];
const FILES=[
 {n:'Закат на море.jpg',c:'photo',s:'4,2 МБ',d:'Отпуск',v:'Телефон',p:'sea'},
 {n:'Горы, день 2.jpg',c:'photo',s:'5,8 МБ',d:'Отпуск',v:'Телефон',p:'mount'},
 {n:'Пустыня 8K.mp4',c:'video',s:'7,4 ГБ',d:'Отпуск',v:'Компьютер',p:'dune',k:4},
 {n:'Диплом.docx',c:'doc',s:'3,1 МБ',d:'Работа',v:'Компьютер',a:'docx',here:1,ver:4},
 {n:'Палатка у озера.jpg',c:'photo',s:'6,1 МБ',d:'Отпуск',v:'Телефон',p:'lake'},
 {n:'Ночной город.mp4',c:'video',s:'858 МБ',d:'Отпуск',v:'Телефон',p:'city'},
 {n:'Договор аренды.pdf',c:'doc',s:'1,8 МБ',d:'Документы',v:'Компьютер',a:'pdf'},
 {n:'В дорогу.mp3',c:'music',s:'9,6 МБ',d:'Музыка',v:'Компьютер',a:'mp3'},
 {n:'С шашлыков.mp4',c:'video',s:'212 МБ',d:'Из Telegram',v:'Telegram',p:'forest'},
 {n:'Смета ремонта.xlsx',c:'doc',s:'64 КБ',d:'Документы',v:'Компьютер',a:'xlsx'},
 {n:'Снег во дворе.jpg',c:'photo',s:'3,9 МБ',d:'Фото',v:'Компьютер',p:'snow',here:1},
 {n:'Архив 2019.zip',c:'zip',s:'2,3 ГБ',d:'Документы',v:'Компьютер',a:'zip',k:2}];
const CATS=[['','Все'],['photo','Фото','photo'],['video','Видео','video'],['doc','Документы','doc'],['music','Музыка','music'],['zip','Архивы','zip']];
const S={dir:'',cat:'',q:'',sel:null};
const count=n=>n+' '+(n%10===1&&n%100!==11?'файл':n%10>1&&n%10<5&&(n%100<10||n%100>20)?'файла':'файлов');
const pic=f=>(f.p?scene(f.p):KIND[f.a]())+(f.c==='video'?`<span class="go">${ic('play')}</span>`:'');
function side(){const row=(d,i,cls='')=>`<button type="button" class="row ${cls}" data-dir="${d}" aria-pressed="${S.dir===d}">${ic(i)}${d||'Облако'}</button>`;
 $('#side').innerHTML=`<div class="brand">${LOGO}TgDrive</div>`+row('','box')+DIRS.filter(d=>d[1]==='cloud').map(d=>row(d[0],'folder','kid')).join('')+'<h3>Этот компьютер</h3>'+DIRS.filter(d=>d[1]==='pc').map(d=>row(d[0],'sync','kid')).join('')+'<div class="stat">На связи</div>'}
function chips(){$('#chips').innerHTML=CATS.map(([k,t,i])=>`<button type="button" class="chip" data-cat="${k}" aria-pressed="${S.cat===k}">${i?ic(i):''}${t}</button>`).join('')}
function grid(){
 const q=S.q.trim().toLowerCase(),flat=S.cat||q,list=FILES.filter(f=>(flat||!S.dir||f.d===S.dir)&&(!S.cat||f.c===S.cat)&&(!q||f.n.toLowerCase().includes(q)));
 const dirs=flat||S.dir?[]:DIRS.filter(d=>d[1]==='cloud').slice(0,3);
 $('#where').textContent=flat?'Найдено: '+list.length:S.dir||'Облако';
 $('#grid').innerHTML=dirs.map(([d])=>`<button type="button" class="tile" data-dir="${d}"><span class="pv dir">${FOLDER}</span><b>${d}</b><small>${count(FILES.filter(f=>f.d===d).length)}</small></button>`).join('')+
 list.map(f=>`<button type="button" class="tile" data-f="${FILES.indexOf(f)}" aria-pressed="${S.sel===f}"><span class="pv">${pic(f)}${f.k?`<span class="pill">${f.k} ${f.k<5?'части':'частей'}</span>`:''}<span class="st">${ic(f.here?'check':'cloud')}</span></span><b>${f.n}</b><small>${f.s}</small></button>`).join('')||'<p class="none">Ничего не нашлось. Попробуйте другое слово.</p>'}
function info(){const f=S.sel,el=$('#info');el.hidden=!f;if(!f)return;
 el.innerHTML=`<button type="button" class="ib" data-x aria-label="Закрыть сведения">${ic('x')}</button><div class="pv">${pic(f)}</div><b>${f.n}</b><dl><dt>Размер</dt><dd>${f.s}${f.k?', частей: '+f.k:''}</dd><dt>Откуда</dt><dd>${f.v}</dd><dt>Где лежит</dt><dd>${f.here?'На компьютере и в облаке':'Только в облаке'}</dd>${f.ver?`<dt>Версий</dt><dd>${f.ver}</dd>`:''}</dl><a class="btn main" href="#${f.ver?'sync':f.k?'space':'view'}">${f.ver?'Версии':f.k?'Про части':'Как открыть'}</a>`}
const draw=()=>{side();chips();grid();info()};
$('#win').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;let back='';
 if('dir'in d){Object.assign(S,{dir:d.dir,cat:'',q:'',sel:null});$('#q').value='';back=`#side [data-dir="${d.dir}"]`}
 else if('cat'in d){S.cat=d.cat;S.sel=null;if(!d.cat)S.dir=''; // на телефоне боковой панели нет, из папки возвращает «Все»
  back=`[data-cat="${d.cat}"]`}
 else if('f'in d){const f=FILES[d.f];S.sel=S.sel===f?null:f;back=`[data-f="${d.f}"]`}
 else if('x'in d){back=`[data-f="${FILES.indexOf(S.sel)}"]`;S.sel=null}
 else return;
 const y=$('#grid').scrollTop;draw();if(!('dir'in d)&&!('cat'in d))$('#grid').scrollTop=y;$(back)?.focus({preventScroll:true})});
$('#q').addEventListener('input',e=>{S.q=e.target.value;S.sel=null;info();grid()});
draw();

/* Загрузка внизу окна идёт сама */
const UPS=[['Море, день 3.jpg',5.4],['Отчёт за декабрь.xlsx',.8],['Прогулка.mp4',412]];
let un=0,part=.62;
const mb=v=>v.toFixed(v<10?1:0).replace('.',',');
const up=()=>{const[n,s]=UPS[un];$('#upn').textContent=n;$('#ups').textContent=`${mb(s*part)} из ${mb(s)} МБ`;$('#upb').style.transform=`scaleX(${part})`};
up();let seen=true;
new IntersectionObserver(([x])=>seen=x.isIntersecting).observe($('#win'));
if(!calm.matches)setInterval(()=>{if(!seen||document.hidden)return;part+=.035;if(part>=1){part=.04;un=(un+1)%UPS.length}up()},240);

/* ---------- Телефон ---------- */
$('#phone').innerHTML=`<div class="scr"><i class="cam"></i><div class="hd"><b>Облако</b><div class="on">На связи, список свежий</div><div class="se">${ic('search')}Найти во всём облаке</div></div><div class="sh"><div class="h"><em>${ic('box')}</em><span>Общее<small>для всех устройств</small></span></div><div class="fs">${['Отпуск','Документы','Музыка'].map(d=>`<div>${FOLDER}${d}<small>${count(FILES.filter(f=>f.d===d).length)}</small></div>`).join('')}</div><div class="h">Недавно в облаке</div><div class="ph">${['sea','city','mount','lake','snow','forest'].map(k=>scene(k)).join('')}</div></div><div class="add">${ic('plus')}</div><div class="nv">${[['cloud','Облако'],['phone','Телефон'],['sync','Передачи']].map(([i,t])=>`<span>${ic(i)}${t}</span>`).join('')}</div></div>`;

/* ---------- Версии ---------- */
const VERS=[['v1','12 мая','1,2 МБ','Первый набросок',[78,92,60]],['v2','20 мая','1,9 МБ','Добавлена вторая глава',[78,92,60,88,95,70]],['v3','2 июня','2,8 МБ','Правки руководителя',[78,92,60,88,95,70,90,55,84]],['v4','сегодня','3,1 МБ','Готово к печати',[78,92,60,88,95,70,90,55,84,93,76,40]]];
let ver=3;
function vers(){const[v,d,s,t,w]=VERS[ver],was=ver?VERS[ver-1][4].length:0;
 $('#vers').innerHTML=`<div class="vtop"><div class="sheetdoc"><b>Диплом</b>${w.map((x,i)=>`<i class="${ver&&i>=was?'new':''}" style="width:${x}%"></i>`).join('')}</div><div><h3>${t}</h3><p>Версия от ${d==='сегодня'?'сегодня':d}, ${s}. Скачается как «Диплом (${v}).docx», нынешний файл останется на месте.</p></div></div><div class="vlist" role="group" aria-label="Версии файла">${VERS.map((x,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===ver}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join('')}</div>`}
$('#vers').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;ver=+b.dataset.v;vers();$(`[data-v="${ver}"]`).focus({preventScroll:true})});vers();

/* ---------- Место на диске ---------- */
let freed=false;
const BIG=[['Видео с отпуска','148 ГБ','video'],['Фотоархив','71 ГБ','photo'],['Старые проекты','23 ГБ','zip']];
function space(){$('#dused').textContent=freed?'189 ГБ':'431 ГБ';$('#dbar').style.width=(freed?189:431)/476*100+'%';
 $('#dfiles').innerHTML=BIG.map(([n,s,i])=>`<li>${ic(freed?'cloud':i)}<span>${n}</span><small>${freed?'только в облаке':s}</small></li>`).join('');
 $('#dgo').innerHTML=freed?ic('back')+'Вернуть на место':ic('broom')+'Освободить 242 ГБ'}
$('#dgo').addEventListener('click',()=>{freed=!freed;space()});space();

/* ---------- Просмотр ---------- */
const TABS=[['video','Видео','video'],['pdf','PDF','doc'],['xls','Таблица','log'],['zip','Архив','zip']];
let tab='video',at=74,plays=!calm.matches; // ролик играет сам, кроме тех, кто просит меньше движения
const LEN=192,FILM=film(LEN),mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const COST=[['Плитка',38400],['Краска и грунт',12750],['Электрика',46200],['Сантехника',61900],['Работа мастеров',118000]];
const rub=n=>n.toLocaleString('ru')+' ₽';
const zips=[['Фото с выпускного','412 МБ','folder',412],['Видео','1,6 ГБ','folder',1638],['Сценка.mp4','340 МБ','video',340],['Музыка для танцев','96 МБ','folder',96],['Список гостей.xlsx','38 КБ','doc',.04],['Открытка.pdf','2,4 МБ','doc',2.4],['Речь.docx','45 КБ','doc',.04]];const pick=new Set([0,2]);
const zipSum=()=>{const m=[...pick].reduce((a,i)=>a+zips[i][3],0);return pick.size?`Выбрано ${pick.size}, ${m>=1024?(m/1024).toFixed(1).replace('.',',')+' ГБ':m>=1?Math.round(m)+' МБ':'меньше 1 МБ'}`:'Ничего не выбрано'};
const VIEW={
 video:()=>`<div class="vid"><div class="vname">Волны света.mp4</div><div class="ctl"><button type="button" id="pl" aria-label="${plays?'Пауза':'Смотреть'}">${ic(plays?'pause':'play')}</button><input type="range" id="sk" min="0" max="${LEN}" step="any" value="${at}" aria-label="Перемотка"><span id="tm">${mmss(at)} / ${mmss(LEN)}</span></div></div>`,
 pdf:()=>'<div class="page"><h3>Договор аренды квартиры</h3><p>Арендодатель передаёт, а арендатор принимает во временное пользование жилое помещение для проживания.</p><p>Срок аренды составляет одиннадцать месяцев со дня подписания. Стороны могут продлить его по соглашению.</p><p>Плата вносится каждый месяц до пятого числа. Коммунальные услуги арендатор оплачивает отдельно по счётчикам.</p><p>Арендатор бережёт имущество и сообщает о поломках в день, когда их заметил.</p></div>',
 xls:()=>`<div class="xls"><table><thead><tr><th scope="col">Смета ремонта</th><th scope="col">Сумма</th></tr></thead><tbody>${COST.map(([n,s])=>`<tr><td>${n}</td><td>${rub(s)}</td></tr>`).join('')}<tr><td>Итого</td><td>${rub(COST.reduce((a,x)=>a+x[1],0))}</td></tr></tbody></table></div>`,
 zip:()=>`<div class="zip">${zips.map(([n,s,i],k)=>`<label><input type="checkbox" id="z${k}" data-z="${k}" ${pick.has(k)?'checked':''}>${ic(i)}<span>${n}</span><small>${s}</small></label>`).join('')}<footer><span id="zs">${zipSum()}</span><small>весь архив: 2,4 ГБ</small></footer></div>`};
const tick=()=>{const s=mmss(at)+' / '+mmss(LEN),b=$('#tm');$('#sk').value=at;if(b.textContent!==s){b.textContent=s;$('#sk').setAttribute('aria-valuetext',mmss(at))}FILM.draw(at)};
function view(){$('#tabs').innerHTML=TABS.map(([k,t,i])=>`<button type="button" role="tab" id="tab-${k}" data-tab="${k}" aria-controls="screen" aria-selected="${k===tab}" tabindex="${k===tab?0:-1}">${ic(i)}${t}</button>`).join('');
 $('#screen').setAttribute('aria-labelledby','tab-'+tab);$('#screen').innerHTML=VIEW[tab]();if(tab==='video'){$('.vid').prepend(FILM.cv);tick()}}
const openTab=k=>{tab=k;view();$('#tab-'+k).focus({preventScroll:true})};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)openTab(b.dataset.tab)});
$('#tabs').addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(!s)return;e.preventDefault();const i=TABS.findIndex(t=>t[0]===tab);openTab(TABS[(i+s+TABS.length)%TABS.length][0])});
$('#screen').addEventListener('click',e=>{if(!e.target.closest('.vid')||e.target.closest('.ctl')&&!e.target.closest('#pl'))return;const b=$('#pl');plays=!plays;b.innerHTML=ic(plays?'pause':'play');b.setAttribute('aria-label',plays?'Пауза':'Смотреть')});
$('#screen').addEventListener('input',e=>{if(e.target.id==='sk'){at=+e.target.value;tick()}else if(e.target.dataset.z){const k=+e.target.dataset.z;e.target.checked?pick.add(k):pick.delete(k);$('#zs').textContent=zipSum()}});
view();
// Кадры рисуются, только пока плеер виден: за экраном видеокарта отдыхает.
{let seen=false,last=0,raf=0;const step=now=>{raf=0;if(!seen||tab!=='video')return;if(plays){at=(at+Math.min(.5,(now-last)/1000))%LEN;tick()}last=now;raf=requestAnimationFrame(step)};
const wake=()=>{if(seen&&!raf){last=performance.now();raf=requestAnimationFrame(step)}};
new IntersectionObserver(([x])=>{seen=x.isIntersecting;wake()}).observe($('#screen'));$('#tabs').addEventListener('click',wake);$('#tabs').addEventListener('keydown',wake);
addEventListener('resize',()=>{if(tab==='video')FILM.draw(at)})}

/* ---------- USB, бот, группа, остальное ---------- */
$('#usb').innerHTML=`<div class="gear">${USB()}</div><ul class="que">${[['Поездка в горы.mp4','64%','2,1 ГБ','video'],['Снимки с камеры','18%','940 МБ','photo']].map(([n,p,s,i])=>`<li>${ic(i)}<span>${n}</span><small>${s}</small><i style="--p:${p}"></i></li>`).join('')}</ul>`;
$('#chat').innerHTML=`<div class="talk"><div class="msg"><em>Переслано от друга</em>${scene('forest')}<p>Смотри, как вчера было!</p></div><div class="msg in">Сохранено<small>Облако, папка «Из Telegram»</small></div></div>`;
$('#map').innerHTML='<div class="hdr"><span>В TgDrive</span><span>В вашей группе</span></div>'+[['Документы','#3f7fd0','doc'],['Фото','#c05a8c','photo'],['Облако','#2d8f7d','box']].map(([n,c,i])=>`<div><div class="c">${FOLDER}<span>${n}</span></div><i class="a"></i><div class="c"><em style="--c:${c}">${ic(i)}</em><span>${n}<small>тема группы</small></span></div></div>`).join('')+`<div><div class="c">${ic('log')}<span>Список файлов</span></div><i class="a"></i><div class="c"><em style="--c:#66737e">${ic('gear')}</em><span>TgDrive<small>служебная тема</small></span></div></div>`;
$('#more').innerHTML=[['parts','Без повторов','Тот же файл из другой папки второй раз не загружается.'],['clock','История по дням','Лента загрузок с календарём: видно, что и когда попало в облако.'],['up','Обрыв не страшен','Пропал интернет? Отправка продолжится с того же места.'],['broom','Чистка компьютера','Находит недавние файлы по всем дискам и помогает решить: в облако или удалить.'],['plane','Открыть в Telegram','Файл из облака открывается на своём сообщении, его легко переслать друзьям.'],['search','Поиск по всему','Имя или тип файла сразу по всем папкам и устройствам.']].map(([i,t,p])=>`<li>${ic(i)}<b>${t}</b><span>${p}</span></li>`).join('');
}
