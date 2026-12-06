// ===== CONFIG: leave "" to use the free built-in knowledge base (knowledge.js). Set a backend URL only if you later add an LLM API. =====
const API_URL = "";
// =====================================================================================
window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("done"),150));
// Animated headline
const h=document.getElementById("h");
(h.dataset.t||"").split(" ").forEach((w,i)=>{
  const s=document.createElement("span");s.className="word"+(w.includes("|")?" neon":"");
  s.textContent=w.replace(/\|/g,"")+" ";s.style.animationDelay=(0.15*i+0.3)+"s";h.appendChild(s);
});
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%6)*70+"ms";io.observe(el)});
document.querySelectorAll("nav div a").forEach(a=>a.classList.toggle("cur",a.dataset.l===document.body.dataset.page));
// Interactive cards
document.querySelectorAll(".card").forEach(c=>c.addEventListener("click",()=>c.classList.toggle("open")));
// Interactive particle network
(function(){
  const cv=document.getElementById("net"),x=cv.getContext("2d");
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  let W,H,P=[],m={x:-999,y:-999};const N=innerWidth<700?32:70,dpr=Math.min(devicePixelRatio||1,2),C=["#22d3ee","#a78bfa","#f472b6"];
  function size(){W=cv.offsetWidth;H=cv.offsetHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
  size();addEventListener("resize",size);
  for(let i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5});
  const hero=cv.parentElement;
  hero.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
  hero.addEventListener("pointerleave",()=>{m.x=m.y=-999});
  let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
  (function loop(){
    if(on){x.clearRect(0,0,W,H);
      P.forEach((p,i)=>{
        const dx=m.x-p.x,dy=m.y-p.y,dm=Math.hypot(dx,dy);
        if(dm<180){p.x+=dx*.012;p.y+=dy*.012;x.globalAlpha=(1-dm/180)*.6;x.strokeStyle="#22d3ee";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}
        p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
        x.globalAlpha=.85;x.fillStyle=C[i%3];x.beginPath();x.arc(p.x,p.y,2.2,0,6.3);x.fill();
        for(let j=i+1;j<N;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);
          if(d<120){x.globalAlpha=(1-d/120)*.35;x.strokeStyle=C[i%3];x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});}
    requestAnimationFrame(loop);
  })();
})();
// Chatbot UI
const chat=document.getElementById("chat"),msgs=document.getElementById("msgs"),inp=document.getElementById("in");
let hist=[],busy=false;
function add(t,who){const d=document.createElement("div");d.className="m "+who;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function typing(){const d=document.createElement("div");d.className="m bot typing";d.innerHTML="<i></i><i></i><i></i>";msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function openChat(){chat.classList.add("open");inp.focus()}
function toggleChat(){chat.classList.toggle("open");if(chat.classList.contains("open"))inp.focus()}
add("Hello! Welcome to Enterprise 7772. How can we help you with AI solutions today?","bot");
document.getElementById("f").addEventListener("submit",async e=>{
  e.preventDefault();const t=inp.value.trim();if(!t||busy)return;
  inp.value="";add(t,"me");hist.push({role:"user",content:t});busy=true;const ty=typing();
  try{
    if(!API_URL){await new Promise(r=>setTimeout(r,700+Math.random()*500));const a=localAnswer(t);ty.remove();add(a,"bot");hist.push({role:"assistant",content:a});busy=false;return}
    const r=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:hist.slice(-10)})});
    if(r.status===429)throw new Error("rate");
    if(!r.ok)throw new Error("http");
    const j=await r.json();ty.remove();add(j.reply,"bot");hist.push({role:"assistant",content:j.reply});
  }catch(err){
    ty.remove();
    add(err.message==="noapi"?"The AI backend isn’t connected yet, so I can’t answer questions right now. Please use the contact section to reach the team.":
        err.message==="rate"?"You’re sending messages too quickly. Please wait a moment and try again.":
        "Sorry, something went wrong. Please try again or use the contact section.","bot");
  }
  busy=false;
});

// ===== WOW layer =====
(function(){const fine=matchMedia("(pointer:fine)").matches,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  // scroll progress
  const b=document.createElement("div");b.id="bar";document.body.appendChild(b);
  addEventListener("scroll",()=>{const h=document.documentElement;b.style.transform="scaleX("+scrollY/((h.scrollHeight-innerHeight)||1)+")"},{passive:true});
  // typewriter
  const tw=document.getElementById("tw");
  if(tw){const L=["AI chatbots","smart automation","generative AI apps","machine learning models","AI agents"];
    if(rm)tw.textContent=L[0];else{let i=0,j=0,d=false;(function t(){const w=L[i];tw.textContent=w.slice(0,j);
      if(!d&&j===w.length){d=true;return setTimeout(t,1400)}
      if(d&&j===0){d=false;i=(i+1)%L.length}
      j+=d?-1:1;setTimeout(t,d?35:70)})()}}
  if(!fine||rm)return;
  // mouse light + sparkle trail
  const gl=document.createElement("div");gl.id="glow";document.body.appendChild(gl);
  let gx=-999,gy=-999,cx=-999,cy=-999,last=0,ci=0;const SC=["#22d3ee","#a78bfa","#f472b6"];
  addEventListener("pointermove",e=>{gx=e.clientX;gy=e.clientY;if(cx<-900){cx=gx;cy=gy}gl.style.opacity=1;
    const t=performance.now();if(t-last>45){last=t;const s=document.createElement("i");s.className="spark";
      s.style.transform="translate("+gx+"px,"+gy+"px)";s.style.setProperty("--c",SC[ci++%3]);
      s.style.setProperty("--dx",(Math.random()*30-15)+"px");s.style.setProperty("--dy",(10+Math.random()*25)+"px");
      document.body.appendChild(s);setTimeout(()=>s.remove(),900)}});
  document.documentElement.addEventListener("pointerleave",()=>{gl.style.opacity=0});
  (function g(){cx+=(gx-cx)*.12;cy+=(gy-cy)*.12;gl.style.transform="translate("+cx+"px,"+cy+"px)";requestAnimationFrame(g)})();
  // custom cursor
  const dot=document.createElement("div"),ring=document.createElement("div");dot.className="cur-dot";ring.className="cur-ring";document.body.append(dot,ring);
  let tx=-100,ty=-100,rx=-100,ry=-100;
  addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;dot.style.transform="translate("+tx+"px,"+ty+"px)";ring.classList.toggle("hov",!!e.target.closest("a,button,.card,input,.chip"))});
  (function f(){rx+=(tx-rx)*.18;ry+=(ty-ry)*.18;ring.style.transform="translate("+rx+"px,"+ry+"px)";requestAnimationFrame(f)})();
  // hero parallax + 3D core tilt
  const hero=document.querySelector(".hero"),core=document.querySelector(".core");
  if(hero){hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      hero.style.setProperty("--px",px);hero.style.setProperty("--py",py);
      if(core){core.style.setProperty("--ry",px*20+"deg");core.style.setProperty("--rx",-py*20+"deg")}});
    hero.addEventListener("pointerleave",()=>{hero.style.setProperty("--px",0);hero.style.setProperty("--py",0);
      if(core){core.style.setProperty("--ry","0deg");core.style.setProperty("--rx","0deg")}})}
  // card spotlight + tilt
  document.querySelectorAll(".card").forEach(c=>{
    c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      c.style.setProperty("--mx",x+"px");c.style.setProperty("--my",y+"px");
      c.style.transition="transform .15s,border-color .3s,box-shadow .3s";c.style.transitionDelay="0s";
      c.style.transform="perspective(700px) rotateX("+(.5-y/r.height)*10+"deg) rotateY("+(x/r.width-.5)*10+"deg) translateY(-6px)"});
    c.addEventListener("pointerleave",()=>{c.style.transform="";c.style.transition=""})});
  // magnetic buttons
  document.querySelectorAll(".btn").forEach(el=>{
    el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();el.style.transform="translate("+(e.clientX-r.left-r.width/2)*.25+"px,"+(e.clientY-r.top-r.height/2)*.35+"px)"});
    el.addEventListener("pointerleave",()=>{el.style.transform=""})});
})();

// Ask-the-assistant section: questions open the chat and send automatically
(function(){
  const ask=t=>{openChat();inp.value=t;document.getElementById("f").requestSubmit()};
  document.querySelectorAll(".q").forEach(b=>b.addEventListener("click",()=>ask(b.textContent.replace(/^💬\s*/,"").trim())));
  const af=document.getElementById("askf");
  if(af)af.addEventListener("submit",e=>{e.preventDefault();const i=document.getElementById("askin"),t=i.value.trim();if(t){i.value="";ask(t)}else{openChat()}});
})();
