const $ = (id) => document.getElementById(id);
const promptEl = $("prompt");
const button = $("generate");
const notice = $("notice");
const result = $("result");
const aspectEl = $("aspect");
promptEl.addEventListener("input", () => $("char-count").textContent = promptEl.value.length + " / 1200");

const examples = {
 city:"A cinematic drone shot over Kampala at blue hour, glowing city lights, elegant modern architecture, flowing traffic trails, dramatic clouds, smooth aerial camera movement, rich atmospheric color and realistic detail.",
 product:"A premium luxury product commercial, hero product rotating slowly on a sculpted dark studio pedestal, precise reflections, dramatic softbox lighting, macro details, elegant camera push-in, polished high-end advertising aesthetic.",
 nature:"A dreamlike cinematic view of a lush tropical waterfall at sunrise, delicate mist drifting through emerald forest, sunbeams through leaves, gentle flowing water, graceful slow camera movement, rich natural color."
};
document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
 promptEl.value=examples[chip.dataset.prompt]||""; promptEl.dispatchEvent(new Event("input")); promptEl.focus();
}));
function updateFormat(){
 const value=aspectEl.value, labels={"16:9":"LANDSCAPE","9:16":"VERTICAL","1:1":"SQUARE","4:5":"PORTRAIT"};
 $("preview-format").textContent=value+" · "+labels[value];
 $("canvas").style.aspectRatio=value.replace(":"," / ");
}
aspectEl.addEventListener("change",updateFormat); updateFormat();
async function checkHealth(){
 try{const response=await fetch("/api/health"),data=await response.json();$("mode-label").textContent=data.mode==="free-zerogpu-ready"?"Free GPU connected":"Free GPU setup needed";}
 catch{$("mode-label").textContent="Studio ready";}
}
function escapeHtml(value){return String(value).replace(/[&<>"\x27]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","\x27":"&#39;"}[c]));}
function safeUrl(value){try{const url=new URL(value);return url.protocol==="https:"?url.href:"";}catch{return "";}}
function showVideo(url){
 const safe=safeUrl(url);if(!safe)throw new Error("The video link was not valid.");
 $("canvas").innerHTML='<video controls playsinline autoplay muted src="'+escapeHtml(safe)+'" style="width:100%;height:100%;object-fit:contain;background:#05060a"></video>';
 result.innerHTML='<strong>Your video is ready!</strong><br><a href="'+escapeHtml(safe)+'" target="_blank" rel="noopener noreferrer" download>Open or save generated video ↗</a>';result.className="result";
}
async function pollJob(id){
 for(let i=0;i<60;i++){
  await new Promise(resolve=>setTimeout(resolve,5000));
  const response=await fetch("/api/status/"+encodeURIComponent(id)),data=await response.json();
  if(!response.ok)throw new Error(data.error||"Could not check the video status.");
  if(data.status==="succeeded"){showVideo(data.output);notice.textContent="Your video is ready. Enjoy creating!";return;}
  if(data.status==="failed")throw new Error(data.error||"The free GPU could not generate this video.");
  notice.textContent="Your video is in the shared GPU queue or rendering. Please keep this page open…";
 }
 throw new Error("This render is taking longer than expected. Check your connection and try again.");
}
button.addEventListener("click",async()=>{
 const prompt=promptEl.value.trim();notice.className="notice";result.className="result hidden";
 if(prompt.length<8){notice.textContent="Please describe your scene in at least 8 characters.";notice.className="notice show";promptEl.focus();return;}
 button.disabled=true;button.innerHTML='<span class="spinner"></span> Preparing your creation…';
 notice.textContent="Connecting to the free shared GPU…";notice.className="notice show";
 try{
  const settings={prompt,aspect:aspectEl.value,duration:30,quality:$("quality").value,style:$("style").value};
  const response=await fetch("/api/generate",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(settings)});
  const data=await response.json();if(!response.ok)throw new Error(data.error||"The free video service is unavailable.");
  const job=data.job||{};if(!job.id)throw new Error("The free provider did not return a job ID.");
  result.innerHTML="<strong>Your creation is in the queue</strong><br>We’ll show the video here when rendering is complete.";result.className="result";
  await pollJob(job.id);
 }catch(error){notice.textContent=error.message||"Could not generate your video.";notice.className="notice show";}
 finally{button.disabled=false;button.innerHTML='<span>✦</span> Create my video <span class="arrow">→</span>';}
});
checkHealth();
/* Lightweight motion enhancements; respects reduced-motion and touch devices. */
(() => {
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced)return;
 const reveal=document.querySelectorAll(".hero-copy,.workspace,.formats,.how,footer");
 if("IntersectionObserver" in window){
  document.body.classList.add("motion-ready");
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}});
  },{threshold:.08});
  reveal.forEach((node,index)=>{node.style.transitionDelay=(Math.min(index,3)*90)+"ms";observer.observe(node);});
 }else{reveal.forEach(node=>node.classList.add("is-visible"));}
 const art=document.querySelector(".hero-art");
 if(art&&window.matchMedia("(pointer: fine)").matches){
  let frame=0;
  document.addEventListener("pointermove",event=>{
   if(frame)return;
   frame=requestAnimationFrame(()=>{
    const x=(event.clientX/window.innerWidth-.5)*7;
    const y=(event.clientY/window.innerHeight-.5)*-7;
    art.style.setProperty("--pointer-x",x+"deg");
    art.style.setProperty("--pointer-y",y+"deg");
    frame=0;
   });
  },{passive:true});
 }
})();

/* Project Brain: local-first story bible. No server or paid service required. */
(() => {
 const fields=["project-name","project-genre","project-story","project-characters","project-rules"];
 const key="mishgene-project-brain-v1";
 const status=$("brain-status");
 const save=()=>{const data={};fields.forEach(id=>data[id]=$(id).value);try{localStorage.setItem(key,JSON.stringify(data));status.textContent="Saved on this device. Your project notes will be available in this browser.";status.classList.add("saved");}catch{status.textContent="This browser could not save the project. Check device storage settings.";status.classList.remove("saved");}};
 try{const saved=JSON.parse(localStorage.getItem(key)||"null");if(saved)fields.forEach(id=>{if(typeof saved[id]==="string")$(id).value=saved[id];});}catch{}
 $("save-brain")?.addEventListener("click",save);
 $("clear-brain")?.addEventListener("click",()=>{fields.forEach(id=>$(id).value="");status.textContent="Fields cleared. Previously saved memory remains until you save the empty form.";status.classList.remove("saved");});
 document.querySelectorAll("[data-universe]").forEach(button=>button.addEventListener("click",()=>{
  const kind=button.dataset.universe;
  const settings={
   movie:["movie","A cinematic movie scene with a clear dramatic objective, expressive characters, intentional camera movement, motivated lighting and a strong visual mood."],
   comedy:["comedy","A funny short comedy scene with a clear setup, relatable characters, escalating misunderstanding, expressive reactions and a memorable punchline."],
   social:["social","A fast-paced vertical social video with a strong opening hook, one clear idea, engaging visuals, concise narration and a satisfying ending."],
   documentary:["documentary","A thoughtful documentary scene grounded in real places and people, naturalistic visuals, respectful storytelling and clear factual context."],
   animation:["animation","A richly designed animated fantasy scene with expressive characters, a coherent visual world, clear action and cinematic movement."],
   commercial:["commercial","A polished brand or product film with a clear value proposition, premium lighting, deliberate camera movement and a memorable final frame."]
  }[kind];
  if(settings){$("project-genre").value=settings[0];promptEl.value=settings[1];promptEl.dispatchEvent(new Event("input"));$("prompt").scrollIntoView({behavior:"smooth",block:"center"});$("prompt").focus();}
 }));
})();

/* Reveal all creative-universe and project-brain sections with accessible motion. */
(() => {
 const reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
 const sections=document.querySelectorAll(".creative-universe,.project-brain");
 if(reduce){sections.forEach(s=>s.classList.add("is-visible"));return;}
 if("IntersectionObserver" in window){
  document.body.classList.add("studio-motion-ready");
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}
  }),{threshold:.07});
  sections.forEach(section=>observer.observe(section));
  document.querySelectorAll(".universe-card").forEach((card,index)=>{card.style.setProperty("--card-order",index);observer.observe(card);});
 }else{sections.forEach(s=>s.classList.add("is-visible"));}
})();
