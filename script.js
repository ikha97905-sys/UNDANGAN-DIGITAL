const C=window.CONFIG,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const get=p=>p.split('.').reduce((o,k)=>o[k],C);
// gambar pengganti agar tidak ada broken image
const ph=t=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#ead7b5"/><circle cx="300" cy="260" r="120" fill="#eac3c0"/><text x="300" y="470" font-size="52" font-family="serif" text-anchor="middle" fill="#4b3438">${t}</text></svg>`);
const pic=(img,src,t)=>{img.alt=t;img.onerror=()=>{img.onerror=null;img.src=ph(t)};img.src=src||ph(t)};
$$('[data-c]').forEach(e=>e.textContent=get(e.dataset.c));
$$('.names').forEach(e=>e.textContent=`${C.groom.name} & ${C.bride.name}`);
$('.seal').textContent=C.groom.name[0]+'&'+C.bride.name[0];
$$('[data-p]').forEach(e=>pic(e,C[e.dataset.p].photo,C[e.dataset.p].name));
$('#maps').href=C.maps;
// karakter pengantin (ilustrasi vektor bergaya 3D)
const art=`<svg viewBox="0 0 300 360" role="img" aria-label="Ilustrasi pengantin"><defs>
<radialGradient id="skin" cx=".35" cy=".3"><stop stop-color="#ffe0c4"/><stop offset="1" stop-color="#d89a76"/></radialGradient>
<linearGradient id="suit"><stop stop-color="#48506b"/><stop offset="1" stop-color="#1c2033"/></linearGradient>
<linearGradient id="gown"><stop stop-color="#fff"/><stop offset=".7" stop-color="#f8efe6"/><stop offset="1" stop-color="#d8c5bc"/></linearGradient></defs>
<ellipse cx="150" cy="345" rx="125" ry="12" fill="#0002"/>
<g class="g"><path d="M76 235L72 338h23l8-80 8 80h23l-4-103z" fill="url(#suit)"/><path d="M70 340h26v7H66zM111 340h26l4 7h-30z" fill="#111"/>
<path d="M68 156q35-24 70 0l-8 90H76z" fill="url(#suit)"/><path d="M89 145l14 58 14-58z" fill="#fff"/><path d="M93 152l10 6 10-6v13l-10-6-10 6z" fill="#7d2b36"/>
<path d="M72 162l-13 75" stroke="#30364f" stroke-width="16" stroke-linecap="round"/><g class="arm"><path d="M133 165l19 66" stroke="#30364f" stroke-width="16" stroke-linecap="round"/><circle cx="154" cy="241" r="8" fill="url(#skin)"/></g>
<circle cx="103" cy="110" r="34" fill="url(#skin)"/><path d="M69 111q-7-47 36-45 39-1 33 43-8-25-24-27-17 18-45 29z" fill="#2b1b18"/>
<path d="M87 112q5-5 10 0M111 112q5-5 10 0M94 128q10 8 19 0" fill="none" stroke="#51302a" stroke-width="2.5" stroke-linecap="round"/><circle cx="125" cy="182" r="6" fill="#eac3c0"/></g>
<g class="b"><path d="M200 66q55 5 52 90l18 150q-35-15-52-90z" fill="#fff" opacity=".65"/>
<path d="M180 205q-10 70-48 135 68 18 141 0-48-60-53-135z" fill="url(#gown)"/><path d="M188 220q-5 60-22 124M212 220q8 60 30 122" stroke="#d8c5bc" fill="none"/>
<path d="M176 153q12-10 24 2 12-12 24-2l-4 55h-40z" fill="url(#gown)" stroke="#d9b978"/><path d="M178 208h44" stroke="#d9b978" stroke-width="5"/>
<path d="M177 158q-18 38 9 57M223 158q18 38-9 57" stroke="#e6ae8b" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M163 118q-6-60 37-57 44-3 37 62l-12 20q4-30-7-45-18 17-47 15z" fill="#4a2a20"/>
<ellipse cx="200" cy="112" rx="29" ry="32" fill="url(#skin)"/><path d="M170 105q3-36 30-34 30 0 30 35-18-4-28-24-10 20-32 23z" fill="#4a2a20"/>
<path d="M184 114q5 5 10 0M207 114q5 5 10 0M192 128q8 7 16 0" fill="none" stroke="#51302a" stroke-width="2.5" stroke-linecap="round"/>
<g fill="#eac3c0" stroke="#fff" stroke-width="2"><circle cx="178" cy="76" r="7"/><circle cx="192" cy="69" r="8"/><circle cx="208" cy="69" r="8"/><circle cx="222" cy="76" r="7"/><circle cx="190" cy="216" r="12"/><circle cx="210" cy="216" r="12"/><circle cx="200" cy="208" r="13"/></g></g></svg>`;
$$('.couple').forEach(e=>{if(C.characters){const i=new Image();i.alt='Pasangan pengantin';i.onerror=()=>e.innerHTML=art;i.src=C.characters;e.append(i)}else e.innerHTML=art});
$('#hand').onclick=e=>{const on=$('#act').classList.toggle('hand');e.target.textContent=on?'Kembali':'Ulurkan tangan'};
C.story.forEach(([t,d,x,f],i)=>{const li=document.createElement('li');li.className='glass';li.style.setProperty('--i',i);li.innerHTML='<img><h3></h3><b></b><p></p>';pic(li.children[0],f,t);[t,d,x].forEach((v,k)=>li.children[k+1].textContent=v);$('#story').append(li)});
// galeri + lightbox
let cur=0;const box=$('#box'),gal=C.gallery.map((s,i)=>{const im=new Image();pic(im,s,'Foto '+(i+1));im.tabIndex=0;im.onclick=()=>{show(i);box.showModal()};im.onkeydown=e=>e.key==='Enter'&&im.click();$('#gal').append(im);return im});
const show=i=>{cur=(i+gal.length)%gal.length;const v=box.querySelector('img');v.src=gal[cur].src};
$$('#box button').forEach(b=>b.onclick=()=>+b.dataset.d?show(cur+ +b.dataset.d):box.close());
// countdown
const units=['Hari','Jam','Menit','Detik'];$('#count').innerHTML=units.map(u=>`<div class="glass"><b>0</b>${u}</div>`).join('');
const tick=()=>{let s=Math.max(0,(new Date(C.akad.start)-Date.now())/1000|0);[s/86400,s/3600%24,s/60%60,s%60].forEach((v,i)=>{const b=$$('#count b')[i],t=String(v|0).padStart(2,'0');if(b.textContent!==t){b.textContent=t;if(!calm&&b.animate)b.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],300)}})};tick();setInterval(tick,1000);
// navigasi antar scene
const sc=$$('section');let at=0;
function go(i){at=Math.max(0,Math.min(sc.length-1,i));sc.forEach((s,k)=>{s.classList.toggle('on',k===at);s.inert=k!==at});$$('#dots button').forEach((d,k)=>d.classList.toggle('on',k===at));$('#prev').disabled=!at;$('#next').disabled=at===sc.length-1;sc[at].scrollTop=0}
sc.forEach((s,i)=>{s.inert=true;const b=document.createElement('button');b.setAttribute('aria-label',s.dataset.t);b.onclick=()=>go(i);$('#dots').append(b)});
$('#prev').onclick=()=>go(at-1);$('#next').onclick=()=>go(at+1);
let x=0,y=0;addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{if($('nav').hidden||box.open||e.target.closest('input,textarea,select'))return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)go(at+(dx<0?1:-1))});
addEventListener('keydown',e=>{if($('nav').hidden||box.open||e.target.matches('input,textarea,select'))return;if(e.key==='ArrowRight')go(at+1);if(e.key==='ArrowLeft')go(at-1)});
// musik: file dari config, atau melodi bawaan (WebAudio)
let audio,ctx,timer,n=0,playing=false;
const notes=[294,370,440,220,277,330,247,294,370,185,220,277,196,247,294,147,185,220,196,247,294,220,277,330];
function synth(){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=notes[n++%notes.length]*(n%3?1:2);g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+1.5);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+1.6)}
function music(on){playing=on;$('#music').classList.toggle('play',on);clearInterval(timer);
 if(C.music){audio||=Object.assign(new Audio(C.music),{loop:true});on?audio.play().catch(()=>{playing=false;$('#music').classList.remove('play')}):audio.pause();return}
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx||=new A();if(on){ctx.resume();timer=setInterval(synth,450)}}
$('#music').onclick=()=>music(!playing);
$('#go').onclick=()=>{$('#go').disabled=true;music(true);$('#open').classList.add('opening');setTimeout(()=>{$('#open').classList.add('gone');$('#open').inert=true;$('nav').hidden=$('#music').hidden=false;go(0)},calm?0:2800)};
$('#rsvp').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),t=`Halo, saya ${f.get('n')}.\nKonfirmasi: ${f.get('h')}\nJumlah tamu: ${f.get('j')}\nUcapan: ${f.get('p')}`;window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`,'_blank')};
// dekorasi: bunga, kupu-kupu, parallax, partikel
for(let i=0;i<10;i++){const f=document.createElement('i');f.className='flower';f.style.cssText=`${i<5?'left':'right'}:${(i%5)*28-12}px;scale:${1.3-(i%5)*.15};animation-delay:${i%5*.3}s`;$('#sky').after(f)}
[0,8].forEach(d=>{const b=document.createElement('i');b.className='fly';b.style.animationDelay=`-${d}s,0s`;document.body.append(b)});
const cv=$('#fx'),g=cv.getContext&&cv.getContext('2d');
if(g&&!calm){const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size);
 const R=Math.random,make=(k)=>({k,x:R()*innerWidth,y:R()*innerHeight,s:2+R()*5,a:R()*6});
 const P=Array.from({length:innerWidth<600?32:60},(_,i)=>make(i%8===0?2:i%2)),trail=[];
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;$('#sky').style.translate=`${(e.clientX/innerWidth-.5)*-18}px ${(e.clientY/innerHeight-.5)*-12}px`;trail.push({x:e.clientX,y:e.clientY,l:1});if(trail.length>20)trail.shift()});
 (function draw(){g.clearRect(0,0,cv.width,cv.height);
  for(const p of P){p.a+=.02;p.x+=Math.sin(p.a)*.6;p.y+=p.k===0?.5+p.s*.12:-.25;if(p.y>cv.height+10)p.y=-10;if(p.y<-10)p.y=cv.height+10;
   g.globalAlpha=p.k===1?.4+Math.sin(p.a*3)*.35:.65;g.fillStyle=p.k===1?'#d9ac52':'#d98e96';g.beginPath();
   if(p.k===2){g.font=p.s*2+'px serif';g.fillText('♥',p.x,p.y)}else{g.ellipse(p.x,p.y,p.k?p.s/3:p.s,p.k?p.s/3:p.s*.6,p.a,0,7);g.fill()}}
  for(const t of trail){t.l=Math.max(0,t.l-.04);g.globalAlpha=t.l;g.fillStyle='#d9ac52';g.fillRect(t.x,t.y,3,3)}
  requestAnimationFrame(draw)})()}
