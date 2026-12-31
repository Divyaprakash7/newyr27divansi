const c=document.getElementById('sky'),x=c.getContext('2d'),$=i=>document.getElementById(i);
let p=[],running=false;
function size(){c.width=innerWidth;c.height=innerHeight}
size();addEventListener('resize',size);
function burst(){const bx=Math.random()*c.width,by=Math.random()*c.height*.55,h=Math.random()*360;
for(let i=0;i<60;i++){const a=i/60*6.283,s=1+Math.random()*3;p.push({x:bx,y:by,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,h})}
if(!running){running=true;requestAnimationFrame(draw)}}
function draw(){x.clearRect(0,0,c.width,c.height);p=p.filter(q=>q.l>0);
for(const q of p){q.x+=q.vx;q.y+=q.vy;q.vy+=.03;q.l-=.012;x.fillStyle=`hsla(${q.h},95%,70%,${q.l})`;x.beginPath();x.arc(q.x,q.y,2.2,0,7);x.fill()}
if(p.length)requestAnimationFrame(draw);else running=false}
function show(){for(let i=0;i<7;i++)setTimeout(burst,i*380)}
$('env').onclick=()=>{$('env').classList.add('open');$('env').disabled=true;
setTimeout(()=>{$('env').style.display=$('hint').style.display='none';$('title').textContent='Happy New Year 2027';$('card').classList.add('show');show()},900)};
$('again').onclick=show;
// photo book
const book=$('book'),pages=[...book.children];let n=0,startX=null,swiped=false;
function turn(to){
n=Math.max(0,Math.min(pages.length-1,to));
pages.forEach((f,i)=>{f.classList.toggle('flipped',i<n);f.style.zIndex=i<n?i:pages.length-i;f.inert=i!==n});
$('count').textContent=n?`${n} of ${pages.length-1}`:'Cover';
$('prev').disabled=n===0;$('next').disabled=n===pages.length-1}
$('prev').onclick=()=>turn(n-1);$('next').onclick=()=>turn(n+1);
book.onpointerdown=e=>{startX=e.clientX;swiped=false};
book.onpointerup=e=>{if(startX===null)return;const d=e.clientX-startX;startX=null;
if(Math.abs(d)>40){swiped=true;turn(n+(d<0?1:-1))}};
book.onpointercancel=()=>startX=null;
book.onclick=e=>{if(swiped)return;const r=book.getBoundingClientRect();turn(n+(e.clientX<r.left+r.width/3?-1:1))};
book.onkeydown=e=>{if(e.key==='ArrowRight')turn(n+1);if(e.key==='ArrowLeft')turn(n-1)};
turn(0);
ip