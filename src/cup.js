import {playSound,startPartyMusic,stopPartyMusic,setSoundOn,soundOn} from './audio.js';

const stages=[
 ['حوض خانه','RRDD',3,'برای شستن حیاط از جارو کمک بگیر.'],
 ['باغچهٔ مادربزرگ','DRURDD',3,'صبح زود باغچه را آبیاری کن.'],
 ['مدرسهٔ امید','RRDLLDRR',3,'چکهٔ شیر مدرسه را به مسئول مدرسه خبر بده.'],
 ['باغ نادری','RDDRUURDDD',4,'آب را پای ریشه بریز.'],
 ['بازار رضا','DDDRUURDDR',4,'هنگام صابون زدن شیر آب را ببند.'],
 ['کوهسنگی','RRRDLLLDRRRD',4,'زباله را از جوی آب دور نگه دار.'],
 ['طرقبه','DDDRRRULLURR',4,'میوه‌ها را در یک ظرف آب بشوی.'],
 ['شاندیز','RRDDRUURDDDDLL',5,'برای باغ از آبیاری قطره‌ای کمک بگیر.'],
 ['قنات توس','DDDDRRRRULLLUURRR',5,'قنات آب زیرزمینی را با شیب ملایم به آبادی می‌رساند.'],
 ['جشن مشهد','RRRRDDDDLLLLUURRRDLL',5,'امروز یک راه صرفه‌جویی را به دوستت یاد بده.']
];
const guide=`<svg class="guide" viewBox="0 0 120 140" aria-label="چشمه‌بانو" role="img">
<defs><linearGradient id="veil" x2=".4" y2="1"><stop stop-color="#92ffff"/><stop offset="1" stop-color="#0771ac"/></linearGradient></defs>
<ellipse cx="60" cy="130" rx="46" ry="6" fill="#042d42"/>
<path fill="url(#veil)" stroke="#97ffea" stroke-width="2" d="M60 4 Q51 22 32 30 Q4 45 18 80 L7 108 Q22 120 34 111 L28 124 Q60 139 92 124 L86 111 Q98 120 113 108 L102 80 Q116 45 88 30Z"/>
<path d="M31 119 Q60 131 89 119 M17 92Q60 119 103 92" fill="none" stroke="#ffd277" stroke-width="5"/>
<path fill="#befaff" d="M60 34 C43 53 24 40 25 65 A35 30 0 1 0 95 65 Q95 47 60 34"/>
${[43,77].map(x=>`<ellipse cx="${x}" cy="65" rx="7" ry="10" fill="#122d60"/><circle cx="${x-2}" cy="61" r="3" fill="white"/><ellipse cx="${x}" cy="78" rx="7" ry="3" fill="#ffa1ae"/>`).join('')}
<path d="M52 76Q60 88 68 76" fill="#bf4663" stroke="#472852" stroke-width="2"/>
<path fill="#ffda64" d="M60 15L65 24L76 26L66 32L60 42L54 32L44 26L55 24Z"/><circle cx="60" cy="28" r="5" fill="#ef6588"/>
<path fill="#ffdc72" d="M60 98l8 11-8 11-8-11Z"/></svg>`;
const fa=n=>n.toLocaleString('fa-IR'), medals=['','🥉','🥈','🥇'];
const key='team-ab:cup1';
const escapeName=s=>s.replace(/[<>&"']/g,'').trim().slice(0,16);
export function openCup(scene){
 if(document.getElementById('cup'))return;
 scene.scene.pause();
 const root=document.createElement('div');
 root.id='cup';document.body.append(root);
 let data={},saved=true,timer,level=0;
 try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
 let age=data.age||0,mode=data.mode||0,name=data.name||'آب‌یار';
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(Object.assign(data,{age,mode,name})))}catch{saved=false}};
 const rows=()=>data[[age,mode,level]]||[];
 const find=s=>root.querySelector(s);
 const bind=(s,f)=>find(s).onclick=f;
 function page(title,body,back){
   clearInterval(timer);
   root.innerHTML=`<article><header><button id="back">${back?'جام آب':'خانه'}</button><h2>${title}</h2><button id="sound">${soundOn()?'صدا ✓':'بی‌صدا'}</button></header>${body}<footer>GH.MORADI</footer></article>`;
   root.scrollTop=0;
   bind('#back',back||(()=>{root.remove();stopPartyMusic();scene.scene.resume()}));
   bind('#sound',e=>{setSoundOn(!soundOn());e.target.textContent=soundOn()?'صدا ✓':'بی‌صدا'});
 }
 function menu(){
   stopPartyMusic();
   page('جام آب مشهد',`<section>${guide}<div><strong>من چشمه‌بانو هستم!</strong><p>کاشی‌های جوی را بچرخان تا آب از «آب» به «باغ» برسد. هر لمس یک ربع‌دور است.</p></div></section>
   <section><input aria-label="نام بازیکن" maxlength="16" placeholder="نام بازیکن"><select aria-label="سن">${['۵ تا ۷ سال','۸ تا ۱۱ سال','۱۲ سال به بالا'].map((a,i)=>`<option ${i==age?'selected':''}>${a}</option>`).join('')}</select></section>
   <section><button id="points" class="${mode?'':'gold'}">امتیازی</button><button id="speed" class="${mode?'gold':''}">سرعتی</button></section>
   <p>${mode?'پیش از پایان زمان، باغ را سیراب کن. زمان کمتر بهتر است.':'بدون محدودیت زمان بازی کن. هر چرخش اضافه ۲۵ امتیاز کم می‌کند.'}</p>
   <div class="levels">${stages.map(([label],i)=>`<button data-i="${i}"><small>${medals[data[[age,mode,i]]?.[0]?.m||0]}</small>${fa(i+1)}. ${label}</button>`).join('')}</div>
   <section><button id="records">جدول رکوردهای این دستگاه</button></section>`);
   find('input').value=name;
   find('input').oninput=e=>{name=escapeName(e.target.value)||'آب‌یار';save()};
   find('select').onchange=e=>{age=e.target.selectedIndex;save();menu()};
   bind('#points',()=>{mode=0;save();menu()});bind('#speed',()=>{mode=1;save();menu()});
   root.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{level=+b.dataset.i;play()});
   bind('#records',records);
 }
 function records(){
   page('رکوردها',`<section><select aria-label="مرحله">${stages.map(([s],i)=>`<option ${i===level?'selected':''}>${s}</option>`).join('')}</select></section>
   <p>${['۵ تا ۷','۸ تا ۱۱','۱۲ به بالا'][age]} سال • ${mode?'سرعتی':'امتیازی'} • ده رکورد برتر</p>
   <table><thead><tr><th>رتبه</th><th>بازیکن</th><th>${mode?'ثانیه':'امتیاز'}</th><th>مدال</th></tr></thead><tbody>${rows().map((r,i)=>`<tr><td>${fa(i+1)}</td><td>${escapeName(r.name)}</td><td>${fa(r.value)}</td><td>${medals[r.m]}</td></tr>`).join('')}</tbody></table>${rows().length?'':'هنوز رکوردی ثبت نشده'}<section><button class="gold" id="try">مسابقه در این مرحله</button></section>`,menu);
   find('select').onchange=e=>{level=e.target.selectedIndex;records()};bind('#try',play);
 }
 function play(){
   startPartyMusic();
   const [label,route,n,tip]=stages[level];
   const dirs=[...route].map(c=>'URDL'.indexOf(c)),path=[0];
   for(const d of dirs)path.push(path.at(-1)+[-n,1,n,-1][d]);
   const last=path.length-1, turns=[],need=[],shape=[];
   let par=0,moves=0,penalty=0,done=false;
   for(let i=1;i<last;i++){
     const a=(dirs[i-1]+2)%4,b=dirs[i],straight=(a+2)%4===b;
     const count=straight?2:4;
     need[i]=age===0?(i%3===0?0:1):1+(i*7+level) % Math.min(count-1,age+1);
     par+=need[i];turns[i]=-need[i];
     shape[i]=`M50 50L${['50 0','100 50','50 100','0 50'][a]} M50 50L${['50 0','100 50','50 100','0 50'][b]}`;
   }
   const limit=Math.ceil((par+5)*[5,3,1.8][age]);
   page(label,`<section><strong id="score"></strong><span id="moves"></span><strong id="clock"></strong></section>
   <div class="board" style="grid-template-columns:repeat(${n},1fr)">${Array.from({length:n*n},(_,j)=>{
     const i=path.indexOf(j);
     if(i<0)return '<button disabled class="tile">✥</button>';
     return `<button data-p="${i}" aria-label="کاشی ${fa(j+1)}" ${!i||i===last?'disabled':''}>${i===0||i===last?`<b>${i?'باغ':'آب'}</b>`:`<svg viewBox="0 0 100 100">${['#ffcc7c','#053242','#0d5367'].map((color,k)=>`<path d="${shape[i]}" stroke="${color}" stroke-width="${[42,31,16][k]}" stroke-linecap="round"/>`).join('')}</svg>`}</button>`;
   }).join('')}</div><p>جوی را از «آب» تا «باغ» وصل کن. ${age===0?'هر قطعه حداکثر یک چرخش لازم دارد.':''}</p>
   <section><button id="restart">از اول</button><button id="hint">راهنمایی ${mode?"(۳ ثانیه جریمه)":"(۲ حرکت جریمه)"}</button></section>`,menu);
   const cells=path.map((_,i)=>find('[data-p="'+i+'"]'));
   const start=performance.now(), elapsed=()=>(performance.now()-start)/1000+penalty;
   const points=()=>Math.max(0,1000+level*100-25*Math.max(0,moves-par));
   function finish(win){
     if(done)return;done=true;clearInterval(timer);
     const value=mode?Math.round(elapsed()*100)/100:points();
     const m=win?(mode?(value<=limit*.45?3:value<=limit*.75?2:1):(moves===par?3:moves<=par+4?2:1)):0;
     if(win){
       data[[age,mode,level]]=[...rows(),{name,value,m}].sort((a,b)=>mode?a.value-b.value:b.value-a.value).slice(0,10);save();
     }
     playSound(win?'unlock':'wrong');
     page(win?'باغ سیراب شد!':'وقت تمام شد',`<div class="prize">${medals[m]||'⌛'}</div><h2>${win?fa(value)+(mode?' ثانیه':' امتیاز'):'دوباره تلاش کن'}</h2><section>${guide}<p>${tip}</p></section>${saved?'':'ذخیره در مرورگر غیرفعال است.'}<section><button id="again">تکرار</button><button id="rank">رکوردها</button>${win?`<button class="gold" id="next">${level===9?'جام آب':'مرحله بعد'}</button>`:''}</section>`,menu);
     bind('#again',play);bind('#rank',records);if(win)bind('#next',()=>{if(level===9)menu();else{level++;play()}});
   }
   function tick(){
     if(!mode)return;
     find('#clock').textContent=fa(Math.max(0,Math.ceil(limit-elapsed())))+' ثانیه';
     if(elapsed()>=limit)finish(false);
   }
   function draw(){
     tick();if(done)return;
     let wet=true,first=0;
     cells.forEach((cell,i)=>{
       if(i&&i<last){
         cell.firstChild.style.transform='rotate('+turns[i]*90+'deg)';
         if(turns[i]%((dirs[i-1]===dirs[i])?2:4)!==0){wet=false;if(!first)first=i}
         cell.onclick=()=>{moves++;turns[i]++;playSound('tap');draw()};
       }
       cell.classList.toggle('wet',wet);
     });
     find('#moves').textContent=fa(moves)+' حرکت';
     find('#score').textContent=mode?'سرعتی':fa(points())+' امتیاز';
     bind('#hint',()=>{if(mode)penalty+=3;else moves+=2;cells[first].click()});
     if(wet)finish(true);
   }
   draw();if(mode)timer=setInterval(tick,100);
 }
 menu();
}
