(()=>{
const $=id=>document.getElementById(id),env=$('env'),text=$('text'),girl=$('girl'),music=$('music'),cv=$('sky'),g=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,VOL=.35;
/* Edit words and seconds here */
const scenes=[
 {s:3},
 {s:8,t:['On a magical day, the stars were brighter.']},
 {s:11,t:['This day, a melody was rhyming all the stars together as if they were celebrating another star.'],m:'harmony'},
 {s:9,t:['January 1st, 2007.','The Earth had a newcomer.'],gap:3},
 {s:10,name:'NAGHAM',t:['The little star.'],girl:1,m:'gather'},
 {s:11,t:['She was tiny, but the stars looked at her as if they knew her and had been waiting for her.'],girl:1,m:'gather'},
 {s:10,t:['The stars are above, you’re on Earth, but you belong there.']},
 {s:15,t:['Believe in your wings and you will fly to the stars as one of them you are.'],gold:1,m:'rise'},
 {s:6,m:'gather'},
 {s:8,close:1}
];
let W,H,stars=[],i=-1,time=0,cam=0,target=0,mode='',running=false,paused=false,muted=false,last=0,pace=1.4,ac,gain,an,data,shoot=null,level=0,done=false;
function size(){const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0)}
addEventListener('resize',size);size();
for(let k=0;k<170;k++)stars.push({x:Math.random(),y:Math.random(),z:.2+Math.random(),p:Math.random()*7,snow:k<45,gold:k%4==0,dx:0,dy:0});
function setup(){
 if(ac||!location.protocol.startsWith('http'))return;
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 ac=new C();gain=ac.createGain();an=ac.createAnalyser();an.fftSize=64;data=new Uint8Array(32);
 ac.createMediaElementSource(music).connect(an);an.connect(gain);gain.connect(ac.destination);
}
function volume(v,sec){
 if(muted)v=0;
 if(gain){const t=ac.currentTime;gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(gain.gain.value,t);gain.gain.linearRampToValueAtTime(v,t+sec)}
 else music.volume=v;
}
function play(){if(ac)ac.resume();music.play().catch(()=>{})}
function words(str,delay,cls,letters){
 const p=document.createElement('p');if(cls)p.className=cls;p.setAttribute('aria-label',str);
 (letters?[...str]:str.split(' ')).forEach((w,n)=>{const s=document.createElement('span');s.className='w';s.textContent=w;s.style.animationDelay=delay+n*(letters?.35:.22)+'s';p.append(s,letters?'':' ')});
 text.append(p);
}
function show(n){
 i=n;time=0;const c=scenes[n];mode=c.m||'';
 if(n>1)target+=c.m=='rise'?1.4:.6;
 text.innerHTML='';text.className='';
 girl.classList.toggle('show',!!c.girl);
 if(c.name)words(c.name,.3,'name',true);
 (c.t||[]).forEach((t,k)=>words(t,(c.name?3:.5)+k*(c.gap||0),c.gold?'gold':''));
 if(n==1)env.classList.add('gone');
 if(c.close){env.classList.remove('gone');setTimeout(()=>env.classList.remove('open'),1800);volume(0,c.s*pace-1)}
}
function finish(){
 done=true;running=false;music.pause();
 words('Happy Birthday, Nagham. ✨',.2,'gold');$('replay').hidden=false;$('pause').hidden=true;
}
function start(){
 setup();music.currentTime=0;volume(0,0);play();volume(VOL,3);
 $('open').hidden=$('replay').hidden=true;document.querySelector('nav').hidden=false;$('pause').hidden=false;
 env.classList.remove('gone');env.classList.add('open');done=false;running=true;paused=false;target=0;show(0);
}
$('open').onclick=$('replay').onclick=start;
function setPause(v){
 paused=v;document.body.classList.toggle('paused',v);$('pause').textContent=v?'Resume':'Pause';
 if(v)music.pause();else if(running)play();
}
$('pause').onclick=()=>setPause(!paused);
$('mute').onclick=()=>{muted=!muted;music.muted=muted;$('mute').textContent=muted?'Unmute':'Mute';if(!muted)volume(VOL,.5)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)setPause(true)});
function frame(now){
 const dt=Math.min((now-last)/1000||0,.05);last=now;requestAnimationFrame(frame);
 if(paused)return;
 if(running){
  time+=dt;const len=scenes[i].s*pace;
  if(time>len-1.2&&!scenes[i].close)text.className='out';
  if(time>len){i<scenes.length-1?show(i+1):finish()}
 }
 let beat=(Math.sin(now/480)+1)/4;
 if(an&&!music.paused){an.getByteFrequencyData(data);beat=(data[1]+data[2]+data[3])/765}
 level+=(beat-level)*.15;cam+=(target-cam)*dt*.6;
 g.clearRect(0,0,W,H);
 const links=[];
 stars.forEach((s,k)=>{
  if(s.snow&&!calm){s.y+=dt*.025*s.z;s.x+=Math.sin(now/1500+s.p)*dt*.008}
  let x=((s.x%1+1)%1)*W,y=(((s.y+(calm||s.snow?0:cam*s.z*.35))%1+1)%1)*H,tx=0,ty=0;
  if(!s.snow&&mode=='gather'&&k%2){const a=k*2.4+(calm?0:now/6000),r=Math.min(W*.42,190)+(k%9)*6;tx=W/2+Math.cos(a)*r-x;ty=H*.42+Math.sin(a)*r*1.15-y}
  if(mode=='harmony'&&!calm){ty=Math.sin(now/700+x/60)*14}
  s.dx+=(tx-s.dx)*dt*.9;s.dy+=(ty-s.dy)*dt*.9;x+=s.dx;y+=s.dy;
  const r=s.snow?s.z*1.4:s.z*(1+(s.gold?level*2:0));
  g.globalAlpha=s.snow?.35:.5+.45*Math.sin(now/600+s.p);
  g.fillStyle=s.gold&&!s.snow?'#ffdc8a':'#e6ecff';
  g.beginPath();g.arc(x,y,r,0,7);g.fill();
  if(mode=='harmony'&&s.gold&&!s.snow)links.push([x,y]);
 });
 g.globalAlpha=.3;g.strokeStyle='#ffd987';g.beginPath();
 links.forEach((a,k)=>links.slice(k+1).forEach(b=>{if(Math.hypot(a[0]-b[0],a[1]-b[1])<110){g.moveTo(...a);g.lineTo(...b)}}));g.stroke();
 if(!shoot&&!calm&&Math.random()<dt*.35)shoot={x:Math.random()*W,y:Math.random()*H*.4,a:0};
 if(shoot){shoot.a+=dt;const x=shoot.x+shoot.a*380,y=shoot.y+shoot.a*170,l=g.createLinearGradient(x-90,y-40,x,y);l.addColorStop(0,'#fff0');l.addColorStop(1,'#fff3cf');g.globalAlpha=Math.max(0,1-shoot.a);g.strokeStyle=l;g.lineWidth=2;g.beginPath();g.moveTo(x-90,y-40);g.lineTo(x,y);g.stroke();g.lineWidth=1;if(shoot.a>1)shoot=null}
 if(i==scenes.length-2&&!done){const q=g.createRadialGradient(W/2,H*.42,0,W/2,H*.42,W*.7);q.addColorStop(0,'#ffe6a8');q.addColorStop(1,'#ffe6a800');g.globalAlpha=Math.sin(Math.PI*Math.min(time/(scenes[i].s*pace),1))*.6;g.fillStyle=q;g.fillRect(0,0,W,H)}
}
requestAnimationFrame(frame);
})();
