const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],pi=Math.PI,sin=Math.sin,cos=Math.cos;
const icons=[
['GitHub','https://github.com/HRR-Lab','<path d="M12 1a11 11 0 0 0-3.5 21.43c.55.1.75-.24.75-.53v-2c-3.05.65-3.7-1.3-3.7-1.3-.5-1.26-1.22-1.6-1.22-1.6-1-.7.08-.67.08-.67 1.11.08 1.7 1.15 1.7 1.15 1 1.68 2.6 1.2 3.2.93.1-.72.39-1.2.7-1.48-2.44-.27-5-1.22-5-5.43 0-1.2.43-2.18 1.13-2.95-.12-.28-.49-1.4.1-2.91 0 0 .92-.3 3.02 1.12a10.4 10.4 0 0 1 5.5 0c2.1-1.42 3.02-1.12 3.02-1.12.59 1.51.22 2.63.1 2.91A4.27 4.27 0 0 1 19 11.5c0 4.22-2.57 5.15-5.01 5.43.39.34.75 1.01.75 2.04v2.93c0 .3.2.64.75.53A11 11 0 0 0 12 1"/>'],
['LinkedIn','https://www.linkedin.com/in/hasan-rayhan-rabbe/','<path d="M3 2h18q1 0 1 1v18q0 1-1 1H3q-1 0-1-1V3q0-1 1-1M5 9v10h3V9zm1.5-5a1.7 1.7 0 1 0 .01 3.4A1.7 1.7 0 0 0 6.5 4M10 9v10h3v-5c0-3.3 3.4-3.3 3.4 0v5h3v-6c0-4.6-4.4-5-6.4-2.6V9z" fill-rule="evenodd"/>'],
['Instagram','https://www.instagram.com/hasanrayhanrabbe/','<g fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4"/></g><circle cx="18" cy="6" r="1.3"/>']];
all('.social').forEach(n=>n.innerHTML=icons.map(([name,url,path])=>'<a target="_blank" rel="noopener" href="'+url+'"><svg aria-hidden="true" viewBox="0 0 24 24">'+path+'</svg>'+name+'</a>').join(''));
$('#clip').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('.email a').textContent);b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Email selected'}setTimeout(()=>b.textContent='Copy email',2200)};
function menu(on){$('nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on);$('#menu').textContent=on?'×':'☰'}
$('#menu').onclick=()=>menu(!$('nav').classList.contains('open'));
all('header a').forEach(a=>a.onclick=()=>menu(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('#menu').focus()}});
function highlight(){let current='#home';for(let id of ['#work','#lab','#updates','#about','#contact'])if($(id).getBoundingClientRect().top<140)current=id;all('nav a').forEach(a=>{a.classList.toggle('current',a.hash===current);if(a.hash===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
addEventListener('scroll',highlight,{passive:true});highlight();
all('[data-open]').forEach(b=>b.onclick=()=>$('#'+b.dataset.open).showModal());
all('.close').forEach(b=>b.onclick=()=>b.parentElement.close());
function pick(b){[...b.parentElement.children].forEach(el=>el.setAttribute('aria-pressed',el===b))}
function lab(id){pick($('[data-lab="'+id+'"]'));all('.bench').forEach(el=>el.hidden=el.id!==id);if(id==='filter')filter()}
all('[data-lab]').forEach(b=>b.onclick=()=>{
  lab(b.dataset.lab);
  window.history.replaceState(null,'',b.dataset.lab==='logic'?'#logic':'#lab');
});
all('[data-demo]').forEach(b=>b.onclick=()=>{b.closest('dialog').close();lab(b.dataset.demo)});
function plot(id){
 const canvas=$(id),w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2),c=canvas.getContext('2d');
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
 return [c,w,h,(fn,color,width=1,step=1)=>{c.beginPath();for(let x=0;x<=w;x+=step)c.lineTo(x,fn(x/w));c.strokeStyle=color;c.lineWidth=width;c.stroke()}]
}
let time=0,last=0,running=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function wave(){
 const [c,w,h,line]=plot('#wave'),mid=h*.49,f=+$('#hz').value;
 let glow=c.createRadialGradient(w*.55,mid,0,w*.55,mid,w*.52);glow.addColorStop(0,'#0b5b714f');glow.addColorStop(1,'#080e1600');c.fillStyle=glow;c.fillRect(0,0,w,h)
 let gap=w/16;c.lineWidth=1;
 for(let j=-5;j<=5;j++)for(let i=0;i<=16;i++){let x=gap*i,y=mid+gap*j;if(y<h*.09||y>h*.87)continue;c.fillStyle=(i%4===0||!j)?'#416376':'#284353';c.fillRect(x,y,1.6,1.6);if(!(i%4)&&!(j%3)){c.fillRect(x-4,y,9,1);c.fillRect(x,y-4,1,9)}}
 c.setLineDash([4,6]);line(()=>mid,'#386075');c.setLineDash([]);
 const y=(u,t)=>mid+h*(.285*sin((u-.22)*f*2*pi+time+t*2.7)*(.86+.14*cos(6*u+time))+.085*sin(13*u+time*.5-t*3)+.08*(t-.5))*Math.pow(sin(pi*u),.7);
 c.globalCompositeOperation='lighter';
 for(let i=0;i<=62;i++){
 let t=i/62;let col=c.createLinearGradient(0,0,w,0);col.addColorStop(0,'rgba(24,113,243,.2)');col.addColorStop(.32,'rgba(25,114,255,'+(.2+t*.32)+')');col.addColorStop(.64,'rgba(9,209,220,'+(.22+t*.33)+')');col.addColorStop(1,'rgba(69,255,163,.58)');line(u=>y(u,t),col,i%10===0?1.35:.77,2)}
 c.globalCompositeOperation='source-over';
 for(const t of [0,1]){c.shadowColor='#30efeb';c.shadowBlur=9;line(u=>y(u,t),t?'#7cfff3':'#609aff',1.3,2);for(let u of t?[.36,.69]:[.52,.82]){c.fillStyle='#dcfffc';c.beginPath();c.arc(u*w,y(u,t),3,0,pi*2);c.fill()}}c.shadowBlur=0
}
let frameId=0;
function frame(now){if(!running)return;if(now-last>32){time+=Math.min(55,now-last)*.00045;last=now;if($('#wave').getBoundingClientRect().bottom>0)wave()}frameId=requestAnimationFrame(frame)}
function play(){let b=$('#pause');b.classList.toggle('play',!running);b.setAttribute('aria-label',running?'Pause animation':'Play animation');cancelAnimationFrame(frameId);if(running&&!document.hidden)frameId=requestAnimationFrame(frame)}
$('#pause').onclick=()=>{running=!running;play()};$('#hz').oninput=e=>{$('#value').value=e.target.value+(e.target.value==='1'?' cycle':' cycles');wave()};
function emg(){let [c,w,h,line]=plot('#emg');let clean=u=>h*(.46+.29*(sin(73*u)*sin(111*u)+.35*sin(311*u))*(.1+Math.pow(sin(u*10),6)));line(u=>clean(u)+h*.11*sin(u*1242)*cos(u*55),'#a58affb0',1.2,.5);line(clean,'#59f3dc',2)}
function i0(x){let sum=1,a=1;for(let k=1;k<16;k++){a*=x*x/(4*k*k);sum+=a}return sum}
const taps=Array.from({length:60},(_,n)=>{let x=n-29.5;return sin(pi*x/4)/(pi*x)*i0(4.5233*Math.sqrt(1-(x/29.5)**2))/i0(4.5233)});
function filter(){if($('#filter').hidden)return;let f=+$('#tone').value,omega=2*pi*f/2000,re=0,im=0; taps.forEach((v,i)=>{re+=v*cos(i*omega);im-=v*sin(i*omega)});let norm=taps.reduce((s,t)=>s+t),g=Math.hypot(re,im)/norm;
$('#gain').value=(g*100).toFixed(2)+'%';$('#toneVal').value=f+' Hz';let [c,w,h,line]=plot('#trace');for(let i=1;i<=5;i++)line(()=>h*i/6,'#233443');line(u=>h*(.5+.36*sin(omega*u*50)),'#718398',1.5);line(u=>h*(.5+.36*g*sin(omega*u*50+Math.atan2(im,re))),'#58eadc',2)}
$('#tone').oninput=filter;
all('.lamp').forEach(l=>l.innerHTML='<i></i>'.repeat(3));all('.rear i').forEach((l,i)=>l.classList.toggle('lit',i<3))
let state=0,right=false;const bits=['000000','100000','110000','111000','000100','000110','000111'];
function show(n){state=n;$('#bits').value=bits[n];$('#state').textContent='ABCDEFG'[n]+' · '+(n===0?'Idle':n<4?'Left':'Right');all('#logic i').forEach((l,i)=>l.classList.toggle('lit',bits[n][i]==='1'))}
all('#directions button').forEach((b,i)=>b.onclick=()=>{pick(b);right=i===1});
$('#step').onclick=()=>show(!state?(right?4:1):state%3?state+1:0);$('#reset').onclick=()=>{right=false;pick($('#directions button'));show(0)};
function resize(){wave();emg();filter()}resize();play();addEventListener('resize',resize);
all('[data-switch]').forEach(a=>a.onclick=()=>lab(a.dataset.switch));
function route(){
  if(['#logic','#lab','#filter'].includes(location.hash)){
    lab(location.hash==='#logic'?'logic':'filter');
    $('#lab').scrollIntoView({block:'start'});
  }
}
addEventListener('hashchange',route);
route();
document.addEventListener('visibilitychange',play);
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
addEventListener('resize',()=>{if(innerWidth>760)menu(false)});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
}));
$('#hz').oninput({target:$('#hz')});
show(0);
