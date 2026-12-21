'use strict';
const $=id=>document.getElementById(id),fa=n=>Number(n).toLocaleString('fa-IR',{useGrouping:false});
const THEMES=[['سرمه و طلا','#101D35','#F1E5CB','#C6A15B'],['کاغذ کاهی','#F1E5CB','#101D35','#941F35'],['اناری','#941F35','#F1E5CB','#E3C584'],['لاجوردی','#244A78','#FFF8E8','#C6A15B']];
const TABIR=[[/عشق|عاشق|دلبر|یار/g,'دل‌بستگی در کانون نیت توست. با صداقت و صبر پیش برو و دشواری‌های آغاز راه را نشانهٔ بن‌بست ندان.'],[/غم|هجر|فراق|درد|اشک/g,'اگر دلتنگی یا دوری آزارت می‌دهد، بدان این حال ماندنی نیست. به خودت مهلت بده و از همدلی نزدیکان کمک بگیر.'],[/بهار|گل|صبا|بلبل|چمن/g,'هوای تازگی در این فال است. فرصت‌های کوچک را ببین و خوشی امروز را به فردا نینداز.'],[/می|ساقی|جام|باده/g,'کمی از سخت‌گیری بکاه. گشایش گاهی وقتی می‌آید که ذهن آرام و دل بی‌تکلف باشد.'],[/زاهد|شیخ|ریا|صوفی|محتسب/g,'یک‌رنگی را معیار کن. به ظاهر آراسته و داوری دیگران بیش از ندای وجدانت بها نده.'],[/بخت|دولت|مژده|وصال|فال/g,'نشانهٔ امید و گشایش است. تلاش را رها نکن تا آمادهٔ خبر خوش باشی.']];
let poem,beyts=[],theme=0,busy=false,url,file,actx,asrc,last=-1;
const say=t=>$('status').textContent=t;

function draw(){
  if(busy)return; render(1e9);
}
function chosen(){return [...$('picks').querySelectorAll('input:checked')].map(i=>beyts[i.value])}
function render(t){
  const c=$('cv').getContext('2d'),[,bg,fg,ac]=THEMES[theme],W=1080,H=1920;
  c.direction='rtl';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=ac;
  for(const [m,w] of [[30,8],[52,2],[72,3]]){c.lineWidth=w;c.strokeRect(m,m,W-2*m,H-2*m)}
  c.lineWidth=2;
  const star=(x,y,r)=>{for(let k=0;k<3;k++){c.save();c.translate(x,y);c.rotate(k*Math.PI/6);c.strokeRect(-r,-r,2*r,2*r);c.restore()}c.beginPath();c.arc(x,y,r*.55,0,7);c.stroke()};
  [[72,72],[1008,72],[72,1848],[1008,1848]].forEach(p=>star(...p,28));star(540,170,55);
  for(let x=120;x<=960;x+=60){c.beginPath();c.arc(x,1800,30,Math.PI,0);c.stroke()}
  // سروهای مینیاتوری
  c.globalAlpha=.3;c.fillStyle=ac;
  for(const [x,s] of [[140,1],[215,.65],[940,1],[865,.65]]){c.beginPath();c.moveTo(x,1770-190*s);c.bezierCurveTo(x+65*s,1770-90*s,x+45*s,1770,x,1770);c.bezierCurveTo(x-45*s,1770,x-65*s,1770-90*s,x,1770-190*s);c.fill()}
  c.globalAlpha=1;
  const text=(s,y,size,col,f='Nast')=>{c.font=`${size}px ${f}`;c.fillStyle=col;c.fillText(s,540,y,900)};
  text('فال حافظ',300,70,ac);text('غزل شمارهٔ '+fa(poem[0]),405,36,fg,'Vazir');
  const lines=chosen().flat(),step=Math.min(150,1100/lines.length),size=Math.min(48,step*.5);
  const top=1030-step*lines.length/2;
  lines.forEach((s,i)=>{
    const p=Math.min(1,Math.max(0,(t-i*1.3)/1.3));if(!p)return;
    c.save();c.font=`${size}px Nast`;const w=Math.min(900,c.measureText(s).width)+40,y=top+step*(i+.5);
    c.beginPath();c.rect(540+w/2-w*p,y-step,w*p,step*2);c.clip();text(s,y,size,fg);c.restore();
  });
  const n=$('name').value.trim();if(n)text('فالِ '+n,1660,44,ac);
  c.direction='ltr';text('HAFEZ BY AYLIN',1735,32,ac,'Georgia');
}
function fortune(){
  let i;do i=Math.random()*POEMS.length|0;while(i===last);last=i;poem=POEMS[i];
  beyts=[];for(let k=0;k<poem[1].length;k+=2)beyts.push(poem[1].slice(k,k+2));
  $('num').textContent='غزل شمارهٔ '+fa(poem[0]);
  const el=(tag,txt)=>{const e=document.createElement(tag);e.textContent=txt??'';return e};
  $('poem').replaceChildren(...beyts.map(b=>{const p=el('p');p.append(...b.map(s=>el('span',s)));return p}));
  const all=poem[1].join(' ').replace(/[\u064B-\u065F\u0670]/g,'');
  const count=r=>all.split(/\s+/).filter(w=>new RegExp('^(?:'+r.source+')(?:ی|ها|ان|م|ت|ش)?$').test(w)).length;
  $('tabir').textContent=TABIR.map(x=>[count(x[0]),x[1]]).sort((a,b)=>b[0]-a[0])[0][1];
  $('picks').replaceChildren(...beyts.map((b,k)=>{const l=el('label'),x=el('input');x.type='checkbox';x.value=k;x.checked=k<4;
    x.onchange=()=>{const n=chosen().length;if(n>8||!n){x.checked=!x.checked;say('بین ۱ تا ۸ بیت انتخاب کن.')}draw()};
    l.append(x,el('span',b.join(' / ')));return l}));
  clearOut();say('');draw();
}
function clearOut(){$('out').hidden=true;$('media').replaceChildren();if(url)URL.revokeObjectURL(url);url=file=null}
function show(blob,ext){
  clearOut();url=URL.createObjectURL(blob);const name=`hafez-${poem[0]}.${ext}`;
  file=new File([blob],name,{type:blob.type});
  const m=document.createElement(ext==='png'?'img':'video');if(ext==='png'){const r=new FileReader();r.onload=()=>m.src=r.result;r.readAsDataURL(blob)}else m.src=url;
  $('hint').hidden=ext!=='png';m.alt='خروجی فال';m.controls=true;m.playsInline=true;
  $('media').append(m);$('dl').href=url;$('dl').download=name;
  $('share').hidden=!(navigator.canShare&&navigator.canShare({files:[file]}));
  $('out').hidden=false;$('out').scrollIntoView({behavior:'smooth'});
}
const fonts=()=>Promise.all([document.fonts.load('40px Nast','حافظ'),document.fonts.load('20px Vazir','حافظ')]).catch(()=>{}).then(draw);
$('go').onclick=()=>{$('home').hidden=true;$('result').hidden=false;fortune();scrollTo(0,0);fonts()};
$('again').onclick=()=>{$('audio').pause();$('make').open=false;$('result').hidden=true;$('home').hidden=false;scrollTo(0,0)};
THEMES.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t[0];b.setAttribute('aria-pressed',!i);
  b.onclick=()=>{theme=i;[...$('themes').children].forEach((x,k)=>x.setAttribute('aria-pressed',k===i));draw()};$('themes').append(b)});
$('name').oninput=draw;
$('audioFile').onchange=e=>{const f=e.target.files[0],a=$('audio');a.hidden=!f;if(f)a.src=URL.createObjectURL(f);else a.removeAttribute('src')};
$('png').onclick=()=>{draw();$('cv').toBlob(b=>{show(b,'png');say('عکس آماده است.')},'image/png')};
$('share').onclick=()=>navigator.share({files:[file]}).catch(e=>{if(e.name!=='AbortError')say('اشتراک‌گذاری نشد؛ آن را ذخیره کن.')});
$('vid').onclick=async()=>{
  if(!window.MediaRecorder||!$('cv').captureStream)return say('اینجا ساخت ویدئو ممکن نیست؛ می‌توانی عکس فال را بسازی.');
  const controls=[...document.querySelectorAll('#result button,#result input')];
  const a=$('audio'),sound=!!a.getAttribute('src');
  busy=true;controls.forEach(x=>x.disabled=true);
  try{
    const stream=$('cv').captureStream(30);
    if(sound){
      if(!actx){actx=new AudioContext();asrc=actx.createMediaElementSource(a);asrc.connect(actx.destination);actx.dest=actx.createMediaStreamDestination();asrc.connect(actx.dest)}
      await actx.resume();stream.addTrack(actx.dest.stream.getAudioTracks()[0]);
    }
    const type=['video/mp4;codecs=avc1.42E028,mp4a.40.2','video/mp4;codecs=avc1','video/mp4','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
    const rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:6e6}),parts=[];
    rec.ondataavailable=e=>parts.push(e.data);
    const done=new Promise((ok,no)=>{rec.onstop=ok;rec.onerror=no});
    const total=chosen().flat().length*1.3+2.5;
    render(0);if(sound){a.currentTime=0;await a.play()}
    rec.start();const t0=performance.now();
    const timer=setInterval(()=>{const t=(performance.now()-t0)/1000;render(t);say('در حال ضبط… '+fa(Math.min(100,t/total*100|0))+'٪ (همین صفحه را باز نگه دار)');if(t>=total){clearInterval(timer);rec.stop()}},33);
    await done;a.pause();
    const ext=type.includes('mp4')?'mp4':'webm';
    show(new Blob(parts,{type:'video/'+ext}),ext);
    say('ویدئو آماده است.');
  }catch(e){say('ویدئو ساخته نشد؛ دوباره امتحان کن.')}
  busy=false;controls.forEach(x=>x.disabled=false);draw();
};
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
