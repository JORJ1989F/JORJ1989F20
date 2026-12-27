
"use strict";
const cv=document.getElementById("c"),g=cv.getContext("2d"),ui=document.getElementById("ui"),fb=document.getElementById("fb"),pb=document.getElementById("pb");
let W,H,S,DP=1,T=0,sc="load",G=null,BG,GR,VG,btns=[],bi=0,BK=null;
const hyp=()=>Math.hypot(W,H)/2,R=()=>Math.min(W,H)*.46;
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
function bBg(){BG=1}
function bGr(){}
function bVg(){}
let Z=1;var K3aim=(x,y)=>Math.atan2(y-innerHeight/2,x-innerWidth/2),K3pic={};
function rsz(){const oW=W,oH=H,oS=S,d=Math.min(devicePixelRatio||1,3)*(Z=Math.max(.42,Math.min(innerWidth,innerHeight)/700));W=innerWidth/Z;H=innerHeight/Z;cv.width=W*d;cv.height=H*d;DP=d;g.setTransform(d,0,0,d,0,0);S=Math.max(.3,Math.min(W,H)/700);if(BG){bBg();bVg()}if(G&&oS&&G.en){const k=S/oS;for(const o of[...G.en,...G.bt,...G.pt]){o.x=W/2+(o.x-oW/2)*k;o.y=H/2+(o.y-oH/2)*k}for(const b of G.bt){b.vx*=k;b.vy*=k}}}
addEventListener("resize",rsz);rsz();
let save={best:0,run:null,mv:.8,mus:.7,sfx:.8,shake:1,rumble:1,mute:false};
let canSave=true;
const num=(v,lo,hi,d)=>typeof v==="number"&&isFinite(v)?Math.min(hi,Math.max(lo,v)):d;
try{const raw=JSON.parse(localStorage.getItem("tw1")||"{}");if(raw&&typeof raw==="object")Object.assign(save,raw)}catch(e){}
function clean(){save.best=Math.floor(num(save.best,0,9999,0));for(const k of["mv","mus","sfx"])save[k]=num(save[k],0,1,k==="mus"?.7:.8);save.shake=+!!save.shake;save.rumble=+!!save.rumble;save.mute=!!save.mute;
const r=save.run;if(r&&typeof r==="object"&&r.up&&typeof r.up==="object"){const u={};for(const k of["wide","rot","oil","flare","hull","burn"])u[k]=Math.floor(num(r.up[k],0,20,0));save.run={wave:Math.floor(num(r.wave,1,999,1)),hp:Math.floor(num(r.hp,1,5,5)),up:u,score:Math.floor(num(r.score,0,1e9,0)),won:!!r.won}}else save.run=null}
clean();
const sv=()=>{try{localStorage.setItem("tw1",JSON.stringify(save));canSave=true}catch(e){canSave=false}};sv();
/* ---------- audio: fully synthesised ---------- */
let ac=null,mg,mb,sb,nb,hum,hg,nn=0,np=0,chi=0;
const CH=[[110,164.8,220,261.6],[87.3,130.8,174.6,220],[130.8,196,261.6,329.6],[98,146.8,196,246.9]],PE=[220,261.6,293.7,329.6,392,440,523.3,659.3];
function au(){if(ac){if(ac.state==="suspended")ac.resume();return}
try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mb=ac.createGain();sb=ac.createGain();mb.connect(mg);sb.connect(mg);mg.connect(ac.destination);
nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const ns=ac.createBufferSource();ns.buffer=nb;ns.loop=true;const lf=ac.createBiquadFilter();lf.frequency.value=420;const ng=ac.createGain();ng.gain.value=.12;
const lo=ac.createOscillator(),lg=ac.createGain();lo.frequency.value=.11;lg.gain.value=.07;lo.connect(lg);lg.connect(ng.gain);ns.connect(lf);lf.connect(ng);ng.connect(mb);ns.start();lo.start();
hum=ac.createOscillator();hum.type="triangle";hum.frequency.value=110;hg=ac.createGain();hg.gain.value=0;hum.connect(hg);hg.connect(sb);hum.start();setVol()}catch(e){ac=null}}
function setVol(){if(!ac)return;mg.gain.value=save.mute?0:save.mv*.7;mb.gain.value=save.mus;sb.gain.value=save.sfx}
function tn(f,d,ty,v,sl,dst){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),x=ac.createGain();o.type=ty||"sine";o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(20,f+sl),t+d);x.gain.setValueAtTime(v||.2,t);x.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(x);x.connect(dst||sb);o.start(t);o.stop(t+d+.05)}
function nz(d,f0,f1,v){if(!ac)return;const t=ac.currentTime,s=ac.createBufferSource(),b=ac.createBiquadFilter(),x=ac.createGain();s.buffer=nb;b.type="bandpass";b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);x.gain.setValueAtTime(v,t);x.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(x);x.connect(sb);s.start(t);s.stop(t+d)}
function pad(f,t,d){const o=ac.createOscillator(),x=ac.createGain(),l=ac.createBiquadFilter();o.type="triangle";o.frequency.value=f;l.frequency.value=700;x.gain.setValueAtTime(0,t);x.gain.linearRampToValueAtTime(.045,t+d*.4);x.gain.linearRampToValueAtTime(0,t+d);o.connect(l);l.connect(x);x.connect(mb);o.start(t);o.stop(t+d+.1)}
function bell(f,t){[1,2.01].forEach((m,i)=>{const o=ac.createOscillator(),x=ac.createGain();o.frequency.value=f*m;x.gain.setValueAtTime(i?.03:.08,t);x.gain.exponentialRampToValueAtTime(.001,t+3.5);o.connect(x);x.connect(mb);o.start(t);o.stop(t+3.6)})}
function music(){if(!ac||ac.state!=="running")return;const t=ac.currentTime,it=Math.min(1,G&&sc==="play"?G.en.length/10:.1);
if(t>=np){CH[chi++%4].forEach(f=>pad(f,t,9));np=t+8}
if(t>=nn){if(Math.random()<.3+.5*it)bell(PE[Math.floor(Math.random()*PE.length)],t);if(it>.4)tn(62,.3,"sine",.35,-25,mb);nn=t+(.55-.15*it)*(1+Math.floor(Math.random()*2))}
hg.gain.value=G&&sc==="play"?(G.foc?.05:.02):0;hum.frequency.value=G&&G.foc?165:110}
function sfx(n){if(!ac)return;try{({tick:()=>tn(900,.04,"square",.04),ok:()=>tn(520,.12,"triangle",.12,260),back:()=>tn(400,.1,"triangle",.1,-150),
kill:()=>tn(330,.25,"triangle",.14,-180),save:()=>{tn(523,.3,"sine",.15);setTimeout(()=>tn(784,.4,"sine",.13),120);setTimeout(()=>tn(1047,.5,"sine",.1),240)},
flare:()=>{nz(.9,300,2500,.25);tn(150,.7,"sawtooth",.08,-90)},hurt:()=>{tn(80,.5,"square",.2,-40);nz(.4,800,100,.2)},wave:()=>{tn(196,1.2,"sine",.15);tn(294,1.4,"sine",.1)},over:()=>{tn(196,2,"sine",.2,-120);tn(98,2.5,"triangle",.2,-40)}})[n]()}catch(e){}}
function rum(a,d){window.Rumble&&Rumble.phone(a,d);if(!save.rumble||!PAD)return;try{PAD.vibrationActuator&&PAD.vibrationActuator.playEffect("dual-rumble",{duration:d,strongMagnitude:a,weakMagnitude:a})}catch(e){}}
/* ---------- gamepad ---------- */
let PAD=null,pp={};
function pad_(){const o={on:false,aim:null},L=navigator.getGamepads?navigator.getGamepads():[];PAD=null;for(const q of L)if(q&&q.connected){PAD=q;break}
if(!PAD)return o;o.on=true;const p=PAD,b=i=>p.buttons[i]&&p.buttons[i].pressed,a=p.axes,sy=a[1]||0;
const B={ok:b(0),back:b(1),flare:b(2)||b(4)||b(5),start:b(9),up:b(12)||sy<-.6,down:b(13)||sy>.6,hold:b(0)||b(7)};
for(const k in B){o[k]=B[k]&&!pp[k];o["h_"+k]=B[k]}pp=B;
for(const [x,y]of[[2,3],[0,1]])if(Math.hypot(a[x]||0,a[y]||0)>.3){o.aim=Math.atan2(a[y],a[x]);break}return o}
/* ---------- menus ---------- */
function menu(h,sub,items,keep,back){BK=back||null;ui.innerHTML="";const p=document.createElement("div");p.className="p";p.innerHTML=h+(sub?'<p class="dim">'+sub+"</p>":"");
btns=items.map((it,i)=>{const b=document.createElement("button");b.innerHTML=it[0]+(it[2]?"<small>"+it[2]+"</small>":"");b.onclick=()=>{bi=i;try{sfx("ok");it[1]()}catch(e){errN=9;fatal(e)}};b.onmouseenter=()=>{if(bi!==i){bi=i;b.focus()}};p.appendChild(b);return b});
ui.appendChild(p);ui.style.display="flex";bi=Math.min(keep||0,btns.length-1);if(btns[bi])btns[bi].focus()}
function nav(d){if(!btns.length)return;bi=(bi+d+btns.length)%btns.length;btns[bi].focus();sfx("tick")}
function hide(){ui.style.display="none";ui.innerHTML="";btns=[];BK=null}
function load(){sc="load";ui.innerHTML='<div class="p"><h1>TIDEWRIGHT</h1><div id="lb"><i id="li"></i></div><p class="dim" id="lt">Kindling the lamp…</p></div>';ui.style.display="flex";
const st=[["Charting the sea",bBg],["Grinding the lens",bGr],["Drawing the fog",bVg]];let i=0;
(function s(){if(i<st.length){st[i][1]();document.getElementById("lt").textContent=st[i][0]+"…";i++;document.getElementById("li").style.width=(i/st.length*100)+"%";setTimeout(s,350)}
else menu("<h1>TIDEWRIGHT</h1>","Ready. Headphones recommended.<br>Produced by Jack Orville Rose Jr",[["Light the lamp",()=>{au();title()}]],0)})()}
function title(){sc="title";G=null;fb.style.display=pb.style.display="none";
menu("<h1>TIDEWRIGHT</h1>","Keep the lamp lit until dawn. The drowned are coming for the rock."+(canSave?"":" Saving is unavailable in this browser, so progress won’t persist.")+"<br>Produced by Jack Orville Rose Jr",[...(save.run?[["Continue","Wave "+save.run.wave+", tower "+save.run.hp+"/5",()=>{newRun(save.run);play()}]].map(([a,b,c])=>[a,c,b]):[]),["New voyage",()=>{save.run=null;newRun();play()},"Best: wave "+save.best],["Settings",()=>settings(title)],["Controls",()=>controls(title)],["Credits",()=>credits(title)]],0)}
function cyc(k){const v=[0,.25,.5,.75,1],i=v.findIndex(x=>Math.abs(x-save[k])<.13);save[k]=v[(i+1)%5];setVol();sv()}
function settings(ret,k){const pc=v=>Math.round(v*100)+"%";menu("<h2>Settings</h2>","",[["Master volume",()=>{cyc("mv");settings(ret,bi)},pc(save.mv)],["Music",()=>{cyc("mus");settings(ret,bi)},pc(save.mus)],["Effects",()=>{cyc("sfx");settings(ret,bi)},pc(save.sfx)],
["Screen shake",()=>{save.shake=+!save.shake;sv();settings(ret,bi)},save.shake?"On":"Off"],["Controller vibration",()=>{save.rumble=+!save.rumble;sv();settings(ret,bi)},save.rumble?"On":"Off"],
["Erase saved voyage",()=>{save.run=null;sv();settings(ret,bi)},save.run?"Wave "+save.run.wave+" will be lost":"Nothing saved"],["Back",ret]],k,ret)}
function controls(ret){menu("<h2>Controls</h2>",'Mouse or touch: move or drag to turn the lamp, hold to focus the beam. Space or the Flare button fires a ring. P pauses, M mutes, C changes the camera.<br><br>Keyboard: left and right arrows turn the lamp, Shift focuses.<br><br>Gamepad: stick aims, RT or A focuses, X, LB or RB fires a flare, Start pauses, D-pad and A move through menus, B goes back.',[["Back",ret]],0,ret)}
function credits(ret){menu("<h2>Credits</h2>","Produced by Jack Orville Rose Jr",[["Back",ret]],0,ret)}
function pauseUI(){menu("<h2>Paused</h2>","",[["Resume",resume],["Settings",()=>settings(pauseUI)],["Controls",()=>controls(pauseUI)],["Leave the rock",title,"Wave progress is saved"]],0,resume)}
function resume(){sc="play";hide();fb.style.display=pb.style.display="block"}
function pause(){if(sc==="play"){sc="pause";pauseUI()}else if(sc==="pause")resume()}
function play(){resume();T0()}
function over(){sc="over";fb.style.display=pb.style.display="none";save.best=Math.max(save.best,G.wave);save.run=null;sv();sfx("over");rum(1,600);
menu("<h2>The lamp goes dark</h2>","You held until wave "+G.wave+". Score "+G.score+". Best: wave "+save.best+".",[["Light it again",()=>{newRun();play()}],["Title",title]],0,title)}
function upgrades(){sc="upg";fb.style.display=pb.style.display="none";const k=Object.keys(UP).filter(x=>x!=="hull"||G.hp<5),o=[];while(o.length<3&&k.length)o.push(k.splice(Math.floor(Math.random()*k.length),1)[0]);
menu("<h2>Wave "+G.wave+" cleared</h2>","Choose what the keeper changes.",o.map(x=>['<img src="'+(K3pic[x]||'')+'" alt="">'+UP[x][0],()=>pick(x),UP[x][1]]),0)}
function pick(x){if(sc!=="upg")return;if(x==="hull")G.hp=Math.min(5,G.hp+2);else G.up[x]++;G.wave++;save.best=Math.max(save.best,G.wave);startWave();play()}
function win(){sc="win";fb.style.display=pb.style.display="none";G.won=true;if(save.run)save.run.won=true;save.best=Math.max(save.best,G.wave);sv();
menu("<h2>Dawn</h2>","Grey light spreads over the water. The drowned dissolve into foam. The sea is not done with you, though.",[["Keep the lamp lit",upgrades,"Endless waves"],["Title",title]],0,title)}
/* ---------- game ---------- */
const UP={wide:["Broad Lens","Beam widens 15%"],rot:["Oiled Gears","Lamp turns faster"],oil:["Deep Tank","+25 maximum oil"],flare:["Flare Locker","+1 flare each wave"],hull:["Mortar and Brick","Repair 2 tower"],burn:["Hot Mirror","Light burns 25% harder"]};
const maxOil=()=>100+25*G.up.oil,RK=Array.from({length:9},()=>Math.random());
function angd(a,b){let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d}
function newRun(r){G={wave:r?r.wave:1,hp:r?r.hp:5,up:r?r.up:{wide:0,rot:0,oil:0,flare:0,hull:0,burn:0},score:r?r.score:0,a:-1.57,ta:-1.57,mf:0,pf:0,foc:0,cool:0,sh:0,won:r?!!r.won:false,hw:.4,rg_:R(),saved:0};startWave()}
function startWave(){G.left=5+G.wave*3;G.sp=1.5;G.fl=2+G.up.flare;G.en=[];G.bt=[];G.rg=[];G.pt=[];G.oil=maxOil();G.t=0;G.bs=7;G.bn=3;save.run={wave:G.wave,hp:G.hp,up:G.up,score:G.score,won:G.won};sv()}
function T0(){if(G&&G.bn>2.9)sfx("wave")}
function pop(x,y,c,n){if(G.pt.length>300)return;for(let i=0;i<n;i++){const a=Math.random()*6.28,s=(30+Math.random()*100)*S;G.pt.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.7,c})}}
function flare(){if(sc!=="play"||G.fl<=0)return;G.fl--;G.rg.push({r:0,hit:new Set()});sfx("flare");rum(.6,300)}
function spawn(){const sh=G.wave>=3&&Math.random()<.22+G.wave*.02,a=Math.random()*6.28,r=hyp()+30;G.en.push({x:W/2+Math.cos(a)*r,y:H/2+Math.sin(a)*r,s:sh,hp:(1+G.wave*.18)*(sh?1.6:1),lit:false,ph:Math.random()*6,dist:r});G.left--}
function spawnBoat(){const a=Math.random()*6.28,r=hyp()+30,o=(Math.random()-.5)*300*S,tx=W/2+Math.cos(a+1.57)*o,ty=H/2+Math.sin(a+1.57)*o,sx=W/2+Math.cos(a)*r,sy=H/2+Math.sin(a)*r,d=Math.hypot(tx-sx,ty-sy),v=48*S;G.bt.push({x:sx,y:sy,vx:(tx-sx)/d*v,vy:(ty-sy)/d*v,lt:0,ok:false,t:0})}
function lit(x,y){const dx=x-W/2,dy=y-H/2;return Math.hypot(dx,dy)<G.rg_&&Math.abs(angd(Math.atan2(dy,dx),G.a))<G.hw}
function upd(dt){G.t+=dt;G.bn=Math.max(0,G.bn-dt);if(!isFinite(G.a))G.a=-1.57;if(!isFinite(G.ta))G.ta=G.a;const cx=W/2,cy=H/2;
if(K.ArrowLeft)G.ta-=2.6*dt;if(K.ArrowRight)G.ta+=2.6*dt;
const rsp=1.7+.55*G.up.rot,d=angd(G.ta,G.a);G.a+=Math.max(-rsp*dt,Math.min(rsp*dt,d));
G.foc=G.mf||G.pf||K.Shift;G.cool=Math.max(0,G.cool-dt);const can=G.foc&&G.oil>0&&G.cool<=0;
G.hw=can?.12:.4*(1+.15*G.up.wide);G.rg_=R()*(can?1.6:1);G.can=can;
G.oil=Math.max(0,Math.min(maxOil(),G.oil+(can?-10:4)*dt));if(G.foc&&G.oil<=0&&G.cool<=0)G.cool=1.5;
G.sp-=dt;if(G.left>0&&G.sp<=0&&G.bn<2&&G.en.length<60){spawn();G.sp=Math.max(.35,1.5-G.wave*.09)*(.7+Math.random()*.6)}
G.bs-=dt;if(G.bs<=0){if(G.wave>=2&&G.bt.length<2)spawnBoat();G.bs=10+Math.random()*6}
const dmg=(can?3:1)*(1+.25*G.up.burn);
for(const e of G.en){const dx=cx-e.x,dy=cy-e.y,dist=Math.hypot(dx,dy)||1;e.dist=dist;e.lit=lit(e.x,e.y);const base=(34+G.wave*4)*S;let sp;
if(e.s)sp=e.lit||G.t>90?base*1.9:base*.25;else if(e.lit){e.hp-=dmg*dt;sp=G.t>90?base*.5:0;if(Math.random()<.2)pop(e.x,e.y,"255,190,100",1)}else sp=base;
e.x+=dx/dist*sp*dt;e.y+=dy/dist*sp*dt;e.ph+=dt*4;
if(dist<26*S+6){e.hp=-99;G.hp--;G.sh=.45;pop(e.x,e.y,"255,100,100",16);sfx("hurt");rum(.9,250);if(G.hp<=0){over();return}}}
for(const r of G.rg){r.r+=520*S*dt;for(const e of G.en)if(!r.hit.has(e)&&Math.abs(e.dist-r.r)<18*S){r.hit.add(e);e.hp-=4}}
G.rg=G.rg.filter(r=>r.r<hyp());
for(const e of G.en)if(e.hp<=0&&e.hp>-50){G.score+=e.s?30:10;pop(e.x,e.y,e.s?"180,140,255":"127,209,196",14);sfx("kill")}
G.en=G.en.filter(e=>e.hp>0&&isFinite(e.x+e.y));
for(const b of G.bt){b.x+=b.vx*dt;b.y+=b.vy*dt;b.t+=dt;if(!b.ok&&lit(b.x,b.y)){b.lt+=dt;if(b.lt>=1.6){b.ok=true;G.saved++;G.score+=50;G.oil=Math.min(maxOil(),G.oil+30);if(G.saved%3===0)G.fl++;sfx("save");rum(.3,200)}}}
G.bt=G.bt.filter(b=>!(b.t>3&&Math.hypot(b.x-cx,b.y-cy)>hyp()+50));
for(const p of G.pt){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}G.pt=G.pt.filter(p=>p.l>0);G.sh=Math.max(0,G.sh-dt);
if(G.left<=0&&!G.en.length){G.score+=G.wave*100;sv();if(G.wave===10&&!G.won)win();else upgrades()}}
/* ---------- rendering ---------- */
var draw=()=>{};
function hud(){const cx=W/2;if(G&&(sc==="play"||sc==="pause")){g.textAlign="left";g.fillStyle="#e9dfc4";g.font="20px Georgia,serif";g.fillText("Wave "+G.wave,18,34);g.fillStyle="#7f8fa8";g.font="15px Georgia,serif";g.fillText("Score "+G.score+"   Best "+save.best,18,56);
for(let i=0;i<5;i++){g.fillStyle=i<G.hp?"#d9ceb0":"#25304a";g.fillRect(18+i*18,66,14,8)}
const bw=Math.min(240,W-130),by=H-34;g.strokeStyle="#3a4a68";g.strokeRect(18,by,bw,8);g.fillStyle=G.cool>0?"#a04040":"#ffb347";g.fillRect(18,by,bw*G.oil/maxOil(),8);g.fillStyle="#7f8fa8";g.fillText(G.cool>0?"Lamp overheated":"Oil",18,by-8);
for(let i=0;i<G.fl;i++){g.fillStyle="#ffd89a";g.beginPath();g.arc(30+i*18,by-34,5,0,6.283);g.fill()}
document.getElementById("fn").textContent=G.fl;fb.style.opacity=G.fl>0?1:.4;
g.textAlign="center";if(G.bn>0){g.globalAlpha=Math.min(1,G.bn);g.fillStyle="#ffb347";g.font="54px Georgia,serif";g.fillText("Wave "+G.wave,cx,H*.28);g.fillStyle="#e9dfc4";g.font="italic 18px Georgia,serif";g.fillText((5+G.wave*3)+" drowned approach",cx,H*.28+30);g.globalAlpha=1}
g.fillStyle="rgba(233,223,196,.8)";g.font="italic 18px Georgia,serif";let h="";
if(G.wave===1&&G.t>3&&G.t<8)h="Turn the lamp with the pointer or stick.";else if(G.wave===1&&G.t>=8&&G.t<14)h="Light freezes and burns the drowned. Hold to focus the beam.";else if(G.wave===2&&G.t<10&&G.bt.length)h="Hold light on passing boats to save them and refill oil.";else if(G.wave===3&&G.t<10)h="Violet shrouds rush toward light. Keep the beam off them and use flares.";
if(h)g.fillText(h,cx,H-64)}}
/* ---------- input & loop ---------- */
const K={},aim=e=>{if(G&&sc==="play")G.ta=K3aim(e.clientX,e.clientY)};
cv.addEventListener("pointermove",aim);cv.addEventListener("pointerdown",e=>{au();aim(e);if(G)G.mf=1});["pointerup","pointercancel","blur"].forEach(n=>addEventListener(n,()=>{if(G)G.mf=0}));
addEventListener("keydown",e=>{K[e.key]=1;au();
if(sc==="play"){if(e.key===" "){e.preventDefault();flare()}}else if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();nav(e.key==="ArrowUp"?-1:1)}
if(e.key==="p")pause();if(e.key==="m"){save.mute=!save.mute;setVol();sv()}
if(e.key==="Escape"){if(sc==="play")pause();else if(BK){sfx("back");BK()}}});
addEventListener("keyup",e=>K[e.key]=0);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&sc==="play")pause()});
addEventListener("blur",()=>{for(const k in K)K[k]=0;if(sc==="play")pause()});
addEventListener("gamepaddisconnected",()=>{pp={};if(sc==="play")pause()});
let last=0,errN=0,fatalUp=false;
function fatal(e){console.error(e);if(++errN<3||fatalUp)return;fatalUp=true;try{G=null;sc="fatal";fb.style.display=pb.style.display="none";menu("<h2>Something broke</h2>","The game hit an error and stopped safely. Your saved voyage is intact.",[["Return to title",()=>{fatalUp=false;errN=0;title()}],["Reload",()=>location.reload()]],0)}catch(x){}}
function loop(t){try{frame(t);errN=0}catch(e){fatal(e)}requestAnimationFrame(loop)}
function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;T+=dt;const gp=pad_();
if(gp.on&&(gp.ok||gp.start))au();
if(sc==="play"){if(gp.start)pause();if(gp.aim!==null)G.ta=gp.aim;G.pf=gp.h_hold;if(gp.flare)flare();if(sc==="play"&&!window.hold3)upd(dt)}
else{if(gp.up)nav(-1);if(gp.down)nav(1);if(gp.ok&&btns[bi])btns[bi].click();if(gp.back&&BK){sfx("back");BK()}if(gp.start&&sc==="pause")resume()}
try{music()}catch(e){}draw(dt)}
if(matchMedia("(pointer:fine)").matches&&!("ontouchstart" in window))fb.style.fontSize="14px";
window.K3go=()=>{load();requestAnimationFrame(loop)};

