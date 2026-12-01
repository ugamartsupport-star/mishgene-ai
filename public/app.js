const mgIconPaths={"home":"<path d=\"m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/>","video":"<rect x=\"3\" y=\"5\" width=\"13\" height=\"14\" rx=\"2\"/><path d=\"m16 10 5-3v10l-5-3z\"/>","network":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><circle cx=\"5\" cy=\"5\" r=\"2\"/><circle cx=\"19\" cy=\"5\" r=\"2\"/><circle cx=\"5\" cy=\"19\" r=\"2\"/><circle cx=\"19\" cy=\"19\" r=\"2\"/><path d=\"m10 10-3-3m7 3 3-3m-7 7-3 3m7-3 3 3\"/>","sparkles":"<path d=\"m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/><path d=\"m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1zM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8z\"/>","film":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4\"/>","laugh":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 14s1.3 3 4 3 4-3 4-3M9 9h.01M15 9h.01\"/>","smartphone":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18\"/>","wand":"<path d=\"m15 4 5 5M4 20 18 6M7 4v3M5.5 5.5h3M18 16v4m-2-2h4\"/>","megaphone":"<path d=\"m3 11 18-5v12L3 13z\"/><path d=\"m7 14 2 7h4l-2-8M21 10l2-2m-2 8 2 2\"/>","book":"<path d=\"M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z\"/><path d=\"M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"10\" cy=\"7\" r=\"4\"/><path d=\"M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75\"/>","music":"<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>","settings":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8z\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>","clapperboard":"<path d=\"M3 8h18v13H3zM3 8l2-5h18l-2 5M8 3l3 5m3-5 3 5\"/>","target":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>"};
function mgIcon(name,className="mg-icon"){return '<svg class="'+className+'" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(mgIconPaths[name]||mgIconPaths.sparkles)+'</svg>';}
const $ = (id) => document.getElementById(id);
/* Shared icon language across navigation and creative surfaces. */
const mgSearchGlyph=document.querySelector(".search-glyph");if(mgSearchGlyph)mgSearchGlyph.innerHTML=mgIcon("search");
const mgGraphSearch=document.querySelector(".ug-search-wrap > span");if(mgGraphSearch)mgGraphSearch.innerHTML=mgIcon("search");
document.querySelectorAll(".universe-card[data-universe]").forEach(card=>{
 const kind=card.querySelector("button")?.dataset.universe;
 const name={movie:"film",comedy:"laugh",social:"smartphone",documentary:"globe",animation:"wand",commercial:"megaphone"}[kind];
 const slot=card.querySelector(".universe-icon");if(slot&&name)slot.innerHTML=mgIcon(name,"mg-icon studio-icon");
});
document.querySelectorAll(".universe-visual-core > span,.art-core > span,.copilot-orbit > span,.copilot-avatar").forEach(node=>node.innerHTML=mgIcon("sparkles"));
document.querySelectorAll(".neural-node i").forEach((node,index)=>{node.innerHTML=mgIcon(["book","users","target","network","clapperboard"][index]||"sparkles");});

const promptEl = $("prompt");
const button = $("generate");
const notice = $("notice");
const result = $("result");
const aspectEl = $("aspect");
const creatorFields=["video-title","video-purpose","prompt","aspect","quality","style"];
const creatorDraftKey="mishgene-video-brief-v1";
function saveCreatorDraft(){
 const draft={};creatorFields.forEach(id=>{const field=$(id);if(field)draft[id]=field.value;});
 try{localStorage.setItem(creatorDraftKey,JSON.stringify(draft));$("draft-status").textContent="Brief saved on this device.";}catch{$("draft-status").textContent="Browser storage is unavailable; keep a copy of your brief.";}
}
try{const draft=JSON.parse(localStorage.getItem(creatorDraftKey)||"null");if(draft&&typeof draft==="object")creatorFields.forEach(id=>{if(typeof draft[id]==="string"&&$(id))$(id).value=draft[id];});}catch{}
creatorFields.forEach(id=>{const field=$(id);if(field){field.addEventListener("input",saveCreatorDraft);field.addEventListener("change",saveCreatorDraft);}});
promptEl.addEventListener("input", () => $("char-count").textContent = promptEl.value.length + " / 1200");
$("char-count").textContent=promptEl.value.length+" / 1200";
$("load-project-brief")?.addEventListener("click",()=>{
 try{
  const project=JSON.parse(localStorage.getItem("mishgene-project-brain-v1")||"null");
  if(!project||!Object.values(project).some(value=>typeof value==="string"&&value.trim()))throw new Error("No saved Project Brain details found on this device yet. Add your project details in Project Brain and save them first.");
  $("video-title").value=project["project-name"]||$("video-title").value;
  const purposeMap={movie:"Film scene",comedy:"Comedy sketch",social:"Social media video",documentary:"Documentary scene",animation:"Animated fantasy scene",commercial:"Product or brand advert"};
  if(purposeMap[project["project-genre"]])$("video-purpose").value=purposeMap[project["project-genre"]];
  const details=[project["project-story"],project["project-characters"]&&"Characters: "+project["project-characters"],project["project-rules"]&&"Continuity: "+project["project-rules"]].filter(Boolean).join("\n");
  promptEl.value=[promptEl.value.trim(),details].filter(Boolean).join("\n\n").slice(0,1200);
  promptEl.dispatchEvent(new Event("input"));creatorFields.forEach(id=>$(id)?.dispatchEvent(new Event("change")));
  $("draft-status").textContent="Project Brain details loaded. Review and refine the scene description before generating.";
 }catch(error){$("draft-status").textContent=error.message;}
});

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
 const panel=$("service-status");
 try{
  const response=await fetch("/api/health",{cache:"no-store"}),data=await response.json();
  const ready=response.ok&&data.videoReady===true;
  $("mode-label").textContent=ready?"Agnes AI configured · Single provider":"Agnes AI setup needed";
  if(ready){
   panel.className="service-status is-ready";
   panel.innerHTML="<strong>Agnes AI Video 2.5 Flash is the only video engine.</strong><p>MishGene requests short 5-second, 720P clips. If Agnes is busy or its queue is full, no other provider is contacted. Wait about 60 seconds before retrying.</p><p>No Hugging Face or paid video fallback is enabled.</p>";
  }else{
   panel.className="service-status is-setup";
   panel.innerHTML="<strong>Your creator form is ready. Connect Agnes AI.</strong><p>Add <code>AGNES_API_KEY</code> as a Cloudflare Worker secret. Secrets stay server-side; never paste API keys into this page or GitHub.</p><p><a href='https://platform.agnes-ai.com/' target='_blank' rel='noopener noreferrer'>Open Agnes AI platform</a> · <a href='https://dash.cloudflare.com/' target='_blank' rel='noopener noreferrer'>Open Cloudflare Dashboard</a></p>";
  }
 }catch{$("mode-label").textContent="Connection check unavailable";panel.className="service-status is-setup";panel.innerHTML="<strong>Could not check the video engine.</strong><p>Check your internet connection and reload this page. Your creator brief remains saved in this browser.</p>";}
}
function escapeHtml(value){return String(value).replace(/[&<>"\x27]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","\x27":"&#39;"}[c]));}
function safeUrl(value){try{const url=new URL(value);return url.protocol==="https:"?url.href:"";}catch{return "";}}
function showVideo(url){
 const safe=safeUrl(url);if(!safe)throw new Error("The video link was not valid.");
 $("canvas").innerHTML='<video controls playsinline autoplay muted src="'+escapeHtml(safe)+'" style="width:100%;height:100%;object-fit:contain;background:#05060a"></video>';
 result.innerHTML='<strong>Your video is ready!</strong><br><a href="'+escapeHtml(safe)+'" target="_blank" rel="noopener noreferrer" download>Open or save generated video ↗</a>';result.className="result";
}
let retryCountdownTimer=null;
const agnesRetryKey="mishgene-agnes-retry-v1";
function readAgnesRetryState(){
 try{
  const state=JSON.parse(localStorage.getItem(agnesRetryKey)||"{}");
  return {attempts:Number.isFinite(state.attempts)?Math.max(0,state.attempts):0,retryAt:Number.isFinite(state.retryAt)?state.retryAt:0};
 }catch{return {attempts:0,retryAt:0};}
}
function writeAgnesRetryState(state){
 try{localStorage.setItem(agnesRetryKey,JSON.stringify(state));}catch{}
}
function clearAgnesRetryState(){writeAgnesRetryState({attempts:0,retryAt:0});}
function startRetryCountdown(seconds){
 if(retryCountdownTimer)clearInterval(retryCountdownTimer);
 const retryAt=Date.now()+Math.max(1,Number(seconds)||60)*1000;
 const state=readAgnesRetryState();writeAgnesRetryState({attempts:state.attempts,retryAt});
 const render=()=>{
  const remaining=Math.max(0,Math.ceil((retryAt-Date.now())/1000));
  if(remaining>0){
   button.disabled=true;
   button.textContent="Retry available in "+remaining+"s";
  }else{
   if(retryCountdownTimer)clearInterval(retryCountdownTimer);
   retryCountdownTimer=null;
   const saved=readAgnesRetryState();writeAgnesRetryState({attempts:saved.attempts,retryAt:0});
   button.disabled=false;
   button.innerHTML='<span>✦</span> Create my video <span class="arrow">→</span>';
   notice.textContent="Agnes retry window has elapsed. You can try once manually; availability is still controlled by Agnes. No automatic request was sent.";
  }
 };
 render();
 if(retryAt>Date.now())retryCountdownTimer=setInterval(render,1000);
}
function restoreAgnesRetryCountdown(){
 const state=readAgnesRetryState();
 if(state.retryAt>Date.now())startRetryCountdown(Math.ceil((state.retryAt-Date.now())/1000));
 else if(state.retryAt){writeAgnesRetryState({attempts:state.attempts,retryAt:0});}
}
function nextAgnesRetryDelay(){
 const state=readAgnesRetryState(),attempts=state.attempts+1;
 writeAgnesRetryState({attempts,retryAt:0});
 return Math.min(60*Math.pow(2,attempts-1),300);
}
async function pollJob(id){
 for(let i=0;i<60;i++){
  await new Promise(resolve=>setTimeout(resolve,15000));
  const response=await fetch("/api/status/"+encodeURIComponent(id)),data=await response.json();
  if(!response.ok)throw new Error(data.error||"Could not check the video status.");
  if(data.status==="succeeded"){showVideo(data.output);notice.textContent="Your video is ready. Enjoy creating!";return;}
  if(data.status==="failed"){
   throw new Error(data.error||"Agnes could not complete this video.");
  }
  notice.textContent="Agnes is processing your video. Please keep this page open…";
 }
 throw new Error("This render is taking longer than expected. Agnes may still be processing your request; check again later.");
}
button.addEventListener("click",async()=>{
 const prompt=promptEl.value.trim();notice.className="notice";result.className="result hidden";
 if(prompt.length<8){notice.textContent="Please describe your scene in at least 8 characters.";notice.className="notice show";promptEl.focus();return;}
 button.disabled=true;button.innerHTML='<span class="spinner"></span> Preparing your creation…';
 notice.textContent="Connecting to Agnes AI…";notice.className="notice show";
 try{
  const title=$("video-title").value.trim(),purpose=$("video-purpose").value;
  const composedPrompt=[title?"Project: "+title:"",purpose?"Format: "+purpose:"","Scene: "+prompt].filter(Boolean).join("\n");
  if(composedPrompt.length>1200)throw new Error("Your project title and format make the full brief exceed 1,200 characters. Shorten the scene description or project title.");
  const settings={prompt:composedPrompt,aspect:aspectEl.value,duration:5,quality:$("quality").value,style:$("style").value};
  const response=await fetch("/api/generate",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(settings)});
  const data=await response.json();if(!response.ok){const failure=new Error(data.error||"Agnes video service is unavailable.");failure.code=data.code||"";failure.retryAfterSeconds=data.retryAfterSeconds||60;throw failure;}
  const job=data.job||{};if(!job.id)throw new Error("Agnes did not return a usable job ID.");
  clearAgnesRetryState();
  result.innerHTML="<strong>"+(job.provider||"Agnes AI")+" accepted your creation</strong><br>Agnes Flash generates a short 5-second, 720P clip. We’ll show it here when rendering is complete.";result.className="result";
  await pollJob(job.id);
 }catch(error){
  notice.textContent=error.message||"Could not generate your video.";
  notice.className="notice show";
  if(error.code==="AGNES_QUEUE_FULL"){
   const retrySeconds=nextAgnesRetryDelay();
   notice.textContent+=" Your brief is saved on this device. MishGene will not resubmit automatically. The manual wait increases after repeated queue-full responses.";
   startRetryCountdown(retrySeconds);
  }
 }
 finally{
  if(!retryCountdownTimer){
   button.disabled=false;
   button.innerHTML='<span>✦</span> Create my video <span class="arrow">→</span>';
  }
 }
});
restoreAgnesRetryCountdown();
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
 const universeSettings={
  movie:["movie","A cinematic movie scene with a clear dramatic objective, expressive characters, intentional camera movement, motivated lighting and a strong visual mood."],
  comedy:["comedy","A funny short comedy scene with a clear setup, relatable characters, escalating misunderstanding, expressive reactions and a memorable punchline."],
  social:["social","A fast-paced vertical social video with a strong opening hook, one clear idea, engaging visuals, concise narration and a satisfying ending."],
  documentary:["documentary","A thoughtful documentary scene grounded in real places and people, naturalistic visuals, respectful storytelling and clear factual context."],
  animation:["animation","A richly designed animated fantasy scene with expressive characters, a coherent visual world, clear action and cinematic movement."],
  commercial:["commercial","A polished brand or product film with a clear value proposition, premium lighting, deliberate camera movement and a memorable final frame."]
 };
 function openUniverse(kind){
  const settings=universeSettings[kind];
  if(!settings)return;
  $("project-genre").value=settings[0];
  promptEl.value=settings[1];
  promptEl.dispatchEvent(new Event("input"));
  window.location.hash="#studio-"+kind;
 }
 document.querySelectorAll(".universe-card[data-universe]").forEach(card=>{
  const kind=card.dataset.universe;
  const action=card.querySelector("button");
  card.tabIndex=0;
  card.setAttribute("role","group");
  card.setAttribute("aria-label",(card.querySelector("b")?.textContent||"Creative studio")+" — open studio");
  card.addEventListener("click",event=>{
   if(event.target.closest("button"))return;
   openUniverse(kind);
  });
  card.addEventListener("keydown",event=>{
   if(event.target!==card||!(event.key==="Enter"||event.key===" "))return;
   event.preventDefault();
   openUniverse(kind);
  });
  action?.addEventListener("click",()=>openUniverse(kind));
 });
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


/* Story Development Lab: deterministic, local-first story planning. */
(() => {
 const byId=id=>document.getElementById(id);
 const fields=["story-title","story-format","story-genre","story-premise","story-cast","story-rules"];
 const output=byId("story-output"),status=byId("story-status");
 const projectKey="mishgene-project-brain-v1",storyKey="mishgene-story-lab-v1";
 const clean=s=>(s||"").trim();
 const titleCase=s=>s? s.charAt(0).toUpperCase()+s.slice(1):"Your story";
 const sentence=s=>{s=clean(s).replace(/[.!?]+$/,"");return s?s+".":""};
 const value=id=>clean(byId(id)?.value);
 const read=()=>Object.fromEntries(fields.map(id=>[id,byId(id).value]));
 const write=data=>fields.forEach(id=>{if(typeof data[id]==="string")byId(id).value=data[id];});
 function develop(){
  const premise=value("story-premise"),title=value("story-title")||"Untitled project",format=value("story-format"),genre=value("story-genre")||"Drama";
  if(premise.length<20){status.textContent="Add a little more detail to your premise (at least 20 characters) before developing the plan.";byId("story-premise").focus();return;}
  const savedCharacters=(()=>{try{return JSON.parse(localStorage.getItem("mishgene-characters-v1")||"[]")}catch{return []}})();
  const savedFacts=(()=>{try{return JSON.parse(localStorage.getItem("mishgene-continuity-v1")||"[]")}catch{return []}})();
  const typedCast=value("story-cast").split(/\n+/).map(x=>clean(x)).filter(Boolean);
  const cast=typedCast.length?typedCast:savedCharacters.map(c=>c.name+(c.role?" — "+c.role:""));
  const rules=value("story-rules");
  const hero=cast[0]?.split(/[—–-]/)[0]?.trim()||"the central character";
  const antagonist=cast[1]?.split(/[—–-]/)[0]?.trim()||"the opposing force";
  const acts=[
   ["ACT I — THE SETUP","Introduce "+hero+", their ordinary world, the central desire and the pressure that makes change unavoidable.", "Opening image: show the world and tone. Establish the protagonist's goal and the personal reason it matters. Introduce the key relationship and the first obstacle. Inciting incident: an event disrupts the status quo. Act turn: the protagonist makes a choice that commits them to the journey."],
   ["ACT II — THE CONFRONTATION","Make every attempt to reach the goal create a harder problem.", "Early complications: test the protagonist's plan and reveal the cost of failure. Midpoint: a discovery, reversal or victory changes what the protagonist believes. Escalation: relationships fracture, resources shrink and the opposing force adapts. Low point: the protagonist faces the consequence of their flaw or earlier choice."],
   ["ACT III — THE RESOLUTION","Force a decisive choice that resolves the central conflict and changes the protagonist.", "Climax: the protagonist acts on what they have learned; make the resolution depend on their choices. Show the cost and consequence. Resolve the main relationship and central question. Final image: echo the opening image while showing what has changed."]
  ];
  const series=format==="series",comedy=format==="comedy",social=format==="social",doc=format==="documentary";
  const sceneCount=social?5:comedy?7:series?8:doc?7:10;
  const sceneBeats=social?["Hook: an arresting image or question","Context: why this matters now","Build: show the key action or evidence","Payoff: reveal the result or emotional turn","Close: one memorable takeaway or call to action"]:comedy?["Set-up: establish a relatable situation","Want: show what the character is trying to do","First complication: a small misunderstanding","Escalation: the attempted fix makes it worse","Reversal: reveal an unexpected truth","Big laugh: the strongest visual or verbal payoff","Button: a short final tag or reaction"]:["Opening image and world introduction","Protagonist goal and emotional need","Inciting event / central question","First major choice and point of no return","Midpoint revelation or reversal","Crisis: the plan fails and stakes peak","Climax: decisive action and confrontation","Resolution: consequence and changed world"];
  const episodeList=series?["Episode 1 — The spark: introduce the world, protagonist and season question","Episode 2 — New rules: the first plan creates an unexpected cost","Episode 3 — Pressure: deepen relationships and reveal a hidden motive","Episode 4 — The turn: a major discovery changes the direction","Episode 5 — Fracture: alliances break and the stakes become personal","Episode 6 — The reckoning: choices collide and the season question reaches a turning point"]:null;
  const lines=[];
  lines.push(title.toUpperCase(),"=".repeat(Math.min(50,title.length+8)),"FORMAT: "+({film:"Feature film",series:"Series / episodic drama",comedy:"Comedy / sketch",social:"Short social video",documentary:"Documentary"}[format]),"GENRE / TONE: "+genre,"","CORE PREMISE",sentence(premise),"","WORKING LOGLINE","When "+hero+" is pushed into the heart of this situation, they must pursue a meaningful goal while facing "+antagonist+", forcing a choice that tests what matters most.","","STORY ENGINE","• Protagonist: "+hero+" — define a visible goal and a deeper emotional need.","• Opposition: "+antagonist+" — give the opposing force a credible motive, not just a desire to be evil.","• Stakes: what is lost if the protagonist fails? Make the consequence specific and personal.","• Theme question: what belief will the protagonist have to challenge?","");
  if(series){lines.push("SEASON / EPISODE ROADMAP");episodeList.forEach(x=>lines.push("• "+x));lines.push("");}
  lines.push("THREE-ACT STRUCTURE");
  acts.forEach(([name,summary,beats])=>{lines.push(name,summary,beats,"");});
  lines.push("SCENE / SEQUENCE BREAKDOWN");
  sceneBeats.slice(0,sceneCount).forEach((beat,i)=>lines.push(String(i+1).padStart(2,"0")+". "+beat+"\n   Purpose: move the plot, reveal character or change the audience's understanding.\n   Visual: choose one clear action, location and camera idea."));
  lines.push("","CHARACTER BIBLE — DEVELOPMENT PROMPTS");
  if(savedCharacters.length){savedCharacters.forEach((c,i)=>lines.push((i+1)+". "+c.name+(c.role?" — "+c.role:"")+"\n   Appearance / wardrobe: "+(c.look||"Not recorded")+"\n   Personality: "+(c.personality||"Not recorded")+"\n   Goal / fear / secret: "+(c.goal||"Not recorded")+"\n   Voice: "+(c.voice||"Not recorded")+"\n   Relationships / rules: "+(c.links||"Not recorded")));}else{(cast.length?cast:[hero,antagonist]).forEach((c,i)=>lines.push((i+1)+". "+c+"\n   Define: visual identity, age range if relevant, wardrobe, voice, personality, desire, fear, secret, relationship to others and how they change."));}
  lines.push("","CONTINUITY CHECKLIST","• Keep names, appearance, wardrobe and voice consistent between scenes.","• Track time of day, dates, travel, injuries, props and who knows each secret.","• Record locations and geography; do not teleport characters between scenes.","• Preserve established relationships and consequences of earlier choices.","• Check that every scene changes information, emotion or the situation.");
  if(rules)lines.push("","USER-DEFINED CANON — PRESERVE THESE FACTS",rules);
  if(savedFacts.length){lines.push("","SAVED PROJECT CONTINUITY LEDGER");savedFacts.forEach(f=>lines.push("• ["+f.category+(f.where?" · "+f.where:"")+"] "+f.detail));}
  lines.push("","NEXT WRITING PASS","1. Replace generic beats with specific events from your world.","2. Give every major character a distinct voice and a choice that affects the plot.","3. Write scene objectives, conflict and outcome before drafting dialogue.","4. Verify cultural, historical or technical facts independently when accuracy matters.","5. Save this blueprint and update the continuity notes after each revision.");
  const text=lines.join("\n");
  output.textContent=text;byId("story-output-title").textContent=titleCase(title)+" — working blueprint";
  try{localStorage.setItem(storyKey,JSON.stringify({fields:read(),blueprint:text,updatedAt:new Date().toISOString()}));status.textContent="Blueprint created and saved in this browser. Edit the inputs and develop again to revise it.";}catch{status.textContent="Blueprint created. Browser storage is unavailable, so export a backup to keep it.";}
 }
 byId("develop-story")?.addEventListener("click",develop);
 byId("copy-story")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(output.textContent);status.textContent="Story blueprint copied.";}catch{status.textContent="Copy is unavailable in this browser. Select the blueprint text and copy it manually.";}});
 byId("save-story")?.addEventListener("click",()=>{const data=read();const project={ "project-name":data["story-title"],"project-genre":data["story-format"],"project-story":data["story-premise"],"project-characters":data["story-cast"],"project-rules":data["story-rules"]};try{localStorage.setItem(projectKey,JSON.stringify(project));localStorage.setItem(storyKey,JSON.stringify({fields:data,blueprint:output.textContent,updatedAt:new Date().toISOString()}));status.textContent="Story inputs and blueprint saved to Project Brain on this device.";}catch{status.textContent="Could not save. Export a memory backup instead.";}});
 byId("export-brain")?.addEventListener("click",()=>{const payload={app:"MishGene AI",version:1,exportedAt:new Date().toISOString(),projectBrain:JSON.parse(localStorage.getItem(projectKey)||"null"),storyLab:JSON.parse(localStorage.getItem(storyKey)||"null"),characters:JSON.parse(localStorage.getItem("mishgene-characters-v1")||"[]"),continuity:JSON.parse(localStorage.getItem("mishgene-continuity-v1")||"[]")};const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="mishgene-story-memory.json";a.click();URL.revokeObjectURL(url);status.textContent="Memory backup exported. Keep the JSON file somewhere safe." ;});
 byId("import-brain")?.addEventListener("click",()=>byId("import-brain-file").click());
 byId("import-brain-file")?.addEventListener("change",async e=>{const file=e.target.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(data.app!=="MishGene AI")throw new Error("This is not a MishGene backup.");if(data.projectBrain)localStorage.setItem(projectKey,JSON.stringify(data.projectBrain));if(Array.isArray(data.characters))localStorage.setItem("mishgene-characters-v1",JSON.stringify(data.characters));if(Array.isArray(data.continuity))localStorage.setItem("mishgene-continuity-v1",JSON.stringify(data.continuity));if(data.storyLab){localStorage.setItem(storyKey,JSON.stringify(data.storyLab));write(data.storyLab.fields||{});if(data.storyLab.blueprint)output.textContent=data.storyLab.blueprint;}status.textContent="Backup imported into this browser.";}catch(err){status.textContent="Import failed: "+err.message;}e.target.value="";});
 try{const saved=JSON.parse(localStorage.getItem(storyKey)||"null");if(saved?.fields)write(saved.fields);if(saved?.blueprint){output.textContent=saved.blueprint;byId("story-output-title").textContent=(saved.fields?.["story-title"]||"Saved story")+" — saved blueprint";}}catch{}
})();


/* Character Bible and continuity ledger: local-first project canon. */
(() => {
 const $=id=>document.getElementById(id);
 if(!$("cb-add")||!$("cl-add"))return;
 const charKey="mishgene-characters-v1",factKey="mishgene-continuity-v1";
 const read=(ids)=>Object.fromEntries(ids.map(id=>[id,$(id).value.trim()]));
 const chars=()=>{try{return JSON.parse(localStorage.getItem(charKey)||"[]")}catch{return []}};
 const facts=()=>{try{return JSON.parse(localStorage.getItem(factKey)||"[]")}catch{return []}};
 const persist=(key,data)=>{try{localStorage.setItem(key,JSON.stringify(data));$("story-status").textContent="Project memory updated in this browser.";}catch{$("story-status").textContent="Browser storage is full or unavailable. Export your backup and clear space."; }};
 const node=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
 function renderChars(){const root=$("cb-list");root.replaceChildren();const data=chars();if(!data.length){root.append(node("p","memory-empty","No character profiles saved yet."));return;}data.forEach((ch,i)=>{const card=node("article","memory-card");const top=node("div","memory-card-top");top.append(node("strong","",ch.name),node("span","memory-tag",ch.role||"Character"));const del=node("button","memory-delete","Delete");del.type="button";del.setAttribute("aria-label","Delete "+ch.name);del.addEventListener("click",()=>{const next=chars();next.splice(i,1);persist(charKey,next);renderChars();});top.append(del);card.append(top);[["Look",ch.look],["Personality",ch.personality],["Goal / fear / secret",ch.goal],["Voice",ch.voice],["Relationships / rules",ch.links]].forEach(([label,val])=>{if(val){const p=node("p","memory-detail");const b=node("b","",label+": ");p.append(b,document.createTextNode(val));card.append(p);}});root.append(card);});}
 function renderFacts(){const root=$("cl-list");root.replaceChildren();const data=facts();if(!data.length){root.append(node("p","memory-empty","No continuity facts recorded yet."));return;}data.forEach((f,i)=>{const card=node("article","memory-card");const top=node("div","memory-card-top");top.append(node("strong","",f.category),node("span","memory-tag",f.where||"Project canon"));const del=node("button","memory-delete","Delete");del.type="button";del.addEventListener("click",()=>{const next=facts();next.splice(i,1);persist(factKey,next);renderFacts();});top.append(del);card.append(top,node("p","memory-detail",f.detail));root.append(card);});}
 $("cb-add").addEventListener("click",()=>{const d=read(["cb-name","cb-role","cb-look","cb-personality","cb-goal","cb-voice","cb-links"]);if(!d["cb-name"]){$("cb-name").focus();$("story-status").textContent="Enter a character name first.";return;}const data=chars();data.push({id:Date.now().toString(36),name:d["cb-name"],role:d["cb-role"],look:d["cb-look"],personality:d["cb-personality"],goal:d["cb-goal"],voice:d["cb-voice"],links:d["cb-links"],updatedAt:new Date().toISOString()});persist(charKey,data);["cb-name","cb-role","cb-look","cb-personality","cb-goal","cb-voice","cb-links"].forEach(id=>$(id).value="");renderChars();});
 $("cl-add").addEventListener("click",()=>{const d=read(["cl-category","cl-detail","cl-where"]);if(!d["cl-detail"]){$("cl-detail").focus();$("story-status").textContent="Write a continuity fact before saving.";return;}const data=facts();data.push({id:Date.now().toString(36),category:d["cl-category"],detail:d["cl-detail"],where:d["cl-where"],createdAt:new Date().toISOString()});persist(factKey,data);$("cl-detail").value="";$("cl-where").value="";renderFacts();});
 $("copy-canon").addEventListener("click",async()=>{const text=["CHARACTER BIBLE",...chars().map(c=>[c.name+" — "+c.role,"Appearance: "+c.look,"Personality: "+c.personality,"Goal/fear/secret: "+c.goal,"Voice: "+c.voice,"Relationships/rules: "+c.links].join("\n")),"","CONTINUITY LEDGER",...facts().map(f=>"["+f.category+(f.where?" · "+f.where:"")+"] "+f.detail)].join("\n\n");try{await navigator.clipboard.writeText(text);$("story-status").textContent="Character bible and continuity ledger copied.";}catch{$("story-status").textContent="Clipboard unavailable. Use Export memory backup to preserve your canon.";}});
 renderChars();renderFacts();
})();


/* Screenplay Workshop: local-first structured scene and dialogue drafting. */
(() => {
 const $=id=>document.getElementById(id);
 if(!$("sw-generate"))return;
 const key="mishgene-screenplay-v1";
 const get=(id)=>($(id)?.value||"").trim();
 const readMemory=(key)=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
 const story=()=>{try{return JSON.parse(localStorage.getItem("mishgene-story-lab-v1")||"null")}catch{return null}};
 const characters=()=>readMemory("mishgene-characters-v1");
 const facts=()=>readMemory("mishgene-continuity-v1");
 const clean=(s,fallback)=>s||fallback;
 const saved=()=>{try{return JSON.parse(localStorage.getItem(key)||"null")}catch{return null}};
 function draft(){
  const memory=story(),fields=memory?.fields||{};
  const premise=(fields["story-premise"]||"").trim();
  if(premise.length<12){$("sw-status").textContent="Develop and save a story premise in Story Development Lab first, then return here.";return;}
  const cast=characters();
  const canon=facts();
  const title=fields["story-title"]||"Untitled project";
  const genre=fields["story-genre"]||"Drama";
  const setting=get("sw-location")||"A location established by the writer";
  const conflict=get("sw-conflict")||"The central conflict described in the story premise";
  const count=Number(get("sw-scene-count"))||8;
  const opening=get("sw-opening");
  const notes=get("sw-notes");
  const lead=cast[0]||{name:"PROTAGONIST",role:"Lead character",goal:"pursue the story goal",voice:"distinctive speech style"};
  const other=cast[1]||{name:"OPPOSING FORCE",role:"Opposition",goal:"protect a competing interest",voice:"distinctive speech style"};
  const names=cast.length?cast.map(c=>c.name):[lead.name,other.name];
  const beats=["Opening image: establish the world, mood and a visual question.","Set-up: show what the protagonist wants and what stands in the way.","Inciting incident: a new event makes the conflict impossible to ignore.","First decision: the protagonist commits to a risky course of action.","Complication: an attempt to solve the problem creates a new cost.","Midpoint: reveal information that changes the meaning of the conflict.","Crisis: a relationship, plan or resource breaks under pressure.","Climax: force a decisive action with a visible consequence.","Aftermath: show who has changed and what cannot return to normal.","New direction: plant a consequence or question for the next chapter.","Final test: bring the central relationship or belief into focus.","Closing image: echo the opening with a meaningful change."];
  const sceneNames=["EXT. "+setting.toUpperCase()+" — DAY","INT. "+setting.toUpperCase()+" — DAY","EXT. "+setting.toUpperCase()+" — LATER","INT. "+setting.toUpperCase()+" — NIGHT"];
  const lines=[title.toUpperCase(),"A "+genre.toUpperCase()+" SCREENPLAY — WORKING DRAFT","Written for MishGene AI","", "FADE IN:",""];
  for(let i=0;i<count;i++){
   const a=names[i%names.length]||lead.name,b=names[(i+1)%names.length]||other.name;
   const beat=i===0&&opening?opening:beats[Math.min(i,beats.length-1)];
   const slug=sceneNames[i%sceneNames.length];
   lines.push(slug,"");
   lines.push("ACTION: "+(i===0&&opening?opening:beat+" The scene centres on "+a+" as the story conflict develops: "+conflict+"."));
   if(i===0)lines.push("VISUAL: Begin with a clear establishing image. Let the audience understand the place before cutting closer to the character.");
   else lines.push("VISUAL: Use a specific action, reaction and change in the environment to communicate the emotional shift. Avoid relying on exposition alone.");
   lines.push("");
   lines.push(a.toUpperCase(),"I know what I want. I need to understand what it will cost.");
   lines.push("");
   lines.push(b.toUpperCase(),"And what happens if you do nothing?");
   lines.push("");
   lines.push(a.toUpperCase(),"Then someone else decides how this ends.");
   lines.push("");
   lines.push("DIALOGUE PASS: Rewrite these starter lines in the character's established voice. Give each speaker a different objective; let subtext and action carry part of the conversation.");
   lines.push("SCENE TURN: "+(i===count-1?"End on a choice, revelation or consequence that changes the story.":"End with new information, a decision or a complication that pushes the next scene forward."));
   lines.push("");
  }
  lines.push("CONTINUITY NOTES FOR THIS DRAFT");
  cast.forEach(c=>lines.push("• "+c.name+" ("+clean(c.role,"role not specified")+"): "+clean(c.look,"appearance not recorded")+" Voice: "+clean(c.voice,"not recorded")+" Goal: "+clean(c.goal,"not recorded")));
  canon.forEach(f=>lines.push("• ["+f.category+(f.where?" · "+f.where:"")+"] "+f.detail));
  if(notes)lines.push("DIRECTOR'S NOTES: "+notes);
  lines.push("","FADE OUT.","","DRAFTING NOTE: Replace generic action with specific behaviour, locations and consequences. Verify dialogue, language, cultural details and timeline against your project canon.");
  $("sw-output").value=lines.join("\n");
  $("sw-title").textContent=title+" — "+count+" scene draft";
  $("sw-status").textContent="Draft created from your saved story premise"+(cast.length?", "+cast.length+" character profile(s)":"")+(canon.length+" continuity fact(s).")+". Edit the screenplay text before saving.";
  try{localStorage.setItem(key,JSON.stringify({title,fields:{"sw-scene-count":String(count),"sw-location":setting,"sw-conflict":conflict,"sw-opening":opening,"sw-notes":notes},text:$("sw-output").value,updatedAt:new Date().toISOString()}));}catch{}
 }
 $("sw-generate").addEventListener("click",draft);
 $("sw-save").addEventListener("click",()=>{try{localStorage.setItem(key,JSON.stringify({title:$("sw-title").textContent,fields:{"sw-scene-count":get("sw-scene-count"),"sw-location":get("sw-location"),"sw-conflict":get("sw-conflict"),"sw-opening":get("sw-opening"),"sw-notes":get("sw-notes")},text:$("sw-output").value,updatedAt:new Date().toISOString()}));$("sw-status").textContent="Screenplay saved in this browser.";}catch{$("sw-status").textContent="Could not save in browser storage. Copy your screenplay to keep a backup."; }});
 $("sw-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("sw-output").value);$("sw-status").textContent="Screenplay copied.";}catch{$("sw-status").textContent="Clipboard unavailable. Select the screenplay text and copy it manually."; }});
 const old=saved();if(old){$("sw-output").value=old.text||"";$("sw-title").textContent=old.title||"Saved screenplay";Object.entries(old.fields||{}).forEach(([id,v])=>{if($(id))$(id).value=v;});}
})();


/* AI Director & Storyboard Studio: local-first shot planning from screenplay and project canon. */
(() => {
 const $=id=>document.getElementById(id);
 if(!$("sb-generate"))return;
 const key="mishgene-storyboard-v1";
 const get=id=>($(id)?.value||"").trim();
 const read=(k)=>{try{return JSON.parse(localStorage.getItem(k)||"[]")}catch{return []}};
 const screenplay=()=>{try{return JSON.parse(localStorage.getItem("mishgene-screenplay-v1")||"null")}catch{return null}};
 const chars=()=>read("mishgene-characters-v1");
 const facts=()=>read("mishgene-continuity-v1");
 const saved=()=>{try{return JSON.parse(localStorage.getItem(key)||"null")}catch{return null}};
 const esc=s=>(s||"").replace(/\s+/g," ").trim();
 function build(){
  const draft=screenplay();
  const source=(draft?.text||$("sw-output")?.value||"").trim();
  if(!source || !/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/m.test(source)){
   $("sb-status").textContent="Create a screenplay with scene headings in Screenplay Workshop first, then build your shot list.";
   return;
  }
  const sceneLines=source.split(/\r?\n/);
  const scenes=[];
  for(let i=0;i<sceneLines.length;i++){
   const line=sceneLines[i].trim();
   if(/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/i.test(line)){
    let action="";
    for(let j=i+1;j<Math.min(i+5,sceneLines.length);j++){
     const t=sceneLines[j].trim();
     if(t && !/^(ACTION:|VISUAL:|[A-Z][A-Z0-9 .'-]{1,35}$|DIALOGUE PASS:|SCENE TURN:)/.test(t)){action=t;break;}
     if(t.startsWith("ACTION:")||t.startsWith("VISUAL:")){action=t.replace(/^(ACTION:|VISUAL:)\s*/,"");break;}
    }
    scenes.push({slug:line,action:esc(action)});
   }
  }
  if(!scenes.length){$("sb-status").textContent="No screenplay scene headings found. Use headings beginning INT. or EXT.";return;}
  const cast=chars(),canon=facts(),style=get("sb-style"),pacing=get("sb-pacing"),notes=get("sb-notes");
  const castNote=cast.length?cast.map(c=>c.name+" ("+(c.role||"role not specified")+"): "+(c.look||"appearance not recorded")+". Behaviour: "+(c.personality||"not recorded")+". Wardrobe/continuity: "+(c.links||"follow saved project canon")+".").join("\n"):"No saved character profiles. Define consistent appearance and wardrobe before production.";
  const canonNote=canon.length?canon.map(f=>"["+f.category+(f.where?" · "+f.where:"")+"] "+f.detail).join("\n"):"No continuity ledger facts saved.";
  const patterns=[
   ["01 · ESTABLISHING WIDE","Wide master / 24mm","Slow push-in or gentle crane","Place the audience in the geography; establish foreground, subject positions and background activity.","Environmental ambience; let the location breathe","Wide composition, layered depth, readable geography"],
   ["02 · CHARACTER ACTION","Medium / 35–50mm","Controlled tracking or lateral move","Show the character performing the scene's main action with readable body language.","Clothing movement and location-specific foley","Keep wardrobe, screen direction and props consistent"],
   ["03 · EMOTIONAL CLOSE-UP","Close-up / 85mm","Subtle push-in or locked frame","Capture the reaction that reveals what the character does not say.","Dialogue detail; reduce competing ambience","Natural eye-line, expressive but restrained performance"],
   ["04 · STORY INSERT","Insert / macro","Static frame or precise rack focus","Isolate a meaningful object, gesture or visual clue connected to the scene action.","Distinct prop sound or deliberate silence","Match the exact prop design, hand, position and condition"],
   ["05 · POINT OF VIEW","POV / 35mm","Motivated pan or measured handheld","Reveal what the character notices and why it changes their decision.","Subjective sound perspective","Maintain the character's established point of view"],
   ["06 · SCENE BUTTON","Wide or medium profile","Slow pull-back, hold, or motivated transition","End on a changed image, decision or consequence that carries into the next scene.","Resolve into the next scene's sound bridge","Preserve geography and the scene's final character positions"]
  ];
  const lines=["MISHGENE AI — DIRECTOR'S SHOT PLAN",draft?.title||"Screenplay project","Visual approach: "+style,"Pacing: "+pacing,"Scenes analysed: "+scenes.length,"","PROJECT CAST & VISUAL CONTINUITY",castNote,"","PROJECT CANON",canonNote,"","DIRECTOR'S GLOBAL NOTES",notes||"No additional director notes supplied.","","SHOT-BY-SHOT PLAN"];
  scenes.forEach((scene,index)=>{
   lines.push("","==================================================","SCENE "+String(index+1).padStart(2,"0")+" — "+scene.slug,"SCREENPLAY ACTION: "+(scene.action||"Refer to the full screenplay for scene action."));
   patterns.forEach((p,shotIndex)=>{
    const shot=pacing.startsWith("Fast")&&shotIndex===5?"06 · QUICK TRANSITION / SCENE BUTTON":p[0];
    lines.push("",shot,"Shot size / lens: "+p[1],"Camera movement: "+p[2],"Visual direction: "+p[3],"Sound: "+p[4],"Continuity / composition: "+p[5],"Character reference: "+(cast.map(c=>c.name).join(", ")||"Use screenplay character names and establish locked designs"),"Visual generation prompt: "+style+". "+scene.slug+". "+p[3]+" "+(scene.action||"Follow the screenplay action.")+" Consistent character appearance and wardrobe. "+(notes||"Cinematic lighting, clear subject separation and intentional composition.")+" No text, logos or unintended costume changes.");
   });
  });
  lines.push("","PRODUCTION CHECKLIST","□ Confirm character reference images and wardrobe before each scene.","□ Lock location geography, time of day and screen direction.","□ Check every prop, injury, relationship and timeline fact against project canon.","□ Capture clean dialogue, room tone and key sound effects.","□ Review shot transitions for emotional and spatial continuity.","","HONEST WORKFLOW NOTE","This is a structured planning draft generated in the browser. It does not create images, video, audio or automatically supervise a render.");
  $("sb-output").value=lines.join("\n");
  $("sb-title").textContent=(draft?.title||"Project")+" — "+scenes.length+" scene shot plan";
  $("sb-status").textContent="Shot plan built for "+scenes.length+" screenplay scene(s), using "+cast.length+" saved character profile(s) and "+canon.length+" continuity fact(s). Review and edit it before production.";
  try{localStorage.setItem(key,JSON.stringify({title:$("sb-title").textContent,style,pacing,notes,text:$("sb-output").value,scenes,updatedAt:new Date().toISOString()}));}catch{}
 }
 $("sb-generate").addEventListener("click",build);
 $("sb-save").addEventListener("click",()=>{try{localStorage.setItem(key,JSON.stringify({title:$("sb-title").textContent,style:get("sb-style"),pacing:get("sb-pacing"),notes:get("sb-notes"),text:get("sb-output"),updatedAt:new Date().toISOString()}));$("sb-status").textContent="Shot list saved in this browser.";}catch{$("sb-status").textContent="Browser storage is unavailable. Copy or export the shot list to keep it."; }});
 $("sb-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(get("sb-output"));$("sb-status").textContent="Shot list copied.";}catch{$("sb-status").textContent="Clipboard unavailable. Select the shot list text and copy it manually."; }});
 $("sb-export").addEventListener("click",()=>{const data={title:$("sb-title").textContent,style:get("sb-style"),pacing:get("sb-pacing"),notes:get("sb-notes"),text:get("sb-output"),exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="mishgene-storyboard.json";a.click();URL.revokeObjectURL(url);$("sb-status").textContent="Storyboard JSON export prepared."});
 const old=saved();if(old){$("sb-output").value=old.text||"";$("sb-title").textContent=old.title||"Saved shot plan";if(old.style)$("sb-style").value=old.style;if(old.pacing)$("sb-pacing").value=old.pacing;if(old.notes)$("sb-notes").value=old.notes;}
})();


/* Sound & Edit Studio: local-first post-production planning from screenplay and shot list. */
(() => {
 const $=id=>document.getElementById(id);
 if(!$("se-generate"))return;
 const key="mishgene-sound-edit-v1";
 const get=id=>($(id)?.value||"").trim();
 const read=(k)=>{try{return JSON.parse(localStorage.getItem(k)||"[]")}catch{return []}};
 const saved=(k)=>{try{return JSON.parse(localStorage.getItem(k)||"null")}catch{return null}};
 const screenplay=()=>saved("mishgene-screenplay-v1");
 const shotplan=()=>saved("mishgene-storyboard-v1");
 const esc=s=>(s||"").replace(/\s+/g," ").trim();
 function build(){
  const script=screenplay(),source=(script?.text||"").trim();
  if(!source){$("se-status").textContent="Draft and save a screenplay in Screenplay Workshop first.";return;}
  const lines=source.split(/\r?\n/),scenes=[];
  for(let i=0;i<lines.length;i++){
   const slug=lines[i].trim();
   if(/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/i.test(slug)){
    let action="";
    for(let j=i+1;j<Math.min(i+6,lines.length);j++){
     const t=lines[j].trim();
     if(!t)continue;
     if(/^(ACTION:|VISUAL:)/i.test(t)){action=t.replace(/^(ACTION:|VISUAL:)\s*/i,"");break;}
     if(/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/i.test(t))break;
     if(!/^(ACT |SCENE TURN:|DIALOGUE PASS:|[A-Z][A-Z0-9 .'-]{1,35}$)/.test(t)){action=t;break;}
    }
    scenes.push({slug,action:esc(action)});
   }
  }
  if(!scenes.length){$("se-status").textContent="No INT. or EXT. screenplay scene headings found. Save a screenplay with scene headings first.";return;}
  const format=get("se-format"),music=get("se-music"),notes=get("se-notes"),shots=shotplan();
  const cast=read("mishgene-characters-v1"),canon=read("mishgene-continuity-v1");
  const cueLibrary=[
   ["LOCATION BED","Record 60–90 seconds of clean room tone or exterior ambience; capture a separate wild track.","Continuous under dialogue; edit clean handles at scene transitions."],
   ["ACTION FOLEY","Record each motivated movement, footsteps, fabric, handled objects and prop interactions as separate takes.","Sync to visible action; maintain consistent perspective and distance."],
   ["DIALOGUE","Capture clean takes, room tone, wild lines and alternate performances; note pronunciation and language choices.","Prioritise intelligibility; preserve pauses and performance rhythm."],
   ["TRANSITION / BRIDGE","Capture a pre-lap or tail from the next/previous location where useful.","Use J-cuts and L-cuts to connect scenes without confusing geography."],
   ["EMOTIONAL DETAIL","Identify one meaningful sonic detail or intentional moment of silence for the scene's emotional turn.","Avoid over-scoring; let key reactions and silence carry weight."]
  ];
  const out=["MISHGENE AI — SOUND & EDIT PRODUCTION PLAN",script.title||"Untitled project","Format: "+format,"Music direction: "+music,"Scenes: "+scenes.length,"","PROJECT CONTEXT","Saved character profiles: "+cast.length,"Saved continuity facts: "+canon.length,"","EDITOR / SOUND SUPERVISOR NOTES",notes||"No additional notes supplied.","","SCENE-BY-SCENE CUE SHEET"];
  const perScene= format==="Social short"||format==="Commercial / music video"?20:format==="Short film"?45:75;
  scenes.forEach((scene,i)=>{
   const start=i*perScene,end=start+perScene;
   out.push("","==================================================","SCENE "+String(i+1).padStart(2,"0")+" — "+scene.slug,"EDITORIAL BEAT: "+(scene.action||"Refer to screenplay action and performance."),"ROUGH ASSEMBLY SLOT: "+time(start)+" – "+time(end)+" (planning estimate only)");
   cueLibrary.forEach(c=>out.push("",c[0],"Record / design: "+c[1],"Edit / mix note: "+c[2]));
   out.push("","MUSIC CUE","Direction: "+music,"Entry / exit: Motivate music from the scene's emotional turn; test a clean version without score.","Mix note: Keep dialogue intelligible; avoid masking key effects and cultural/location sound detail.","","SUBTITLE & ACCESSIBILITY","□ Transcribe the approved dialogue verbatim; confirm names, local terms and spelling with the production team.","□ Time subtitles to speech, keep readable line lengths and check safe areas for the chosen platform.","□ Identify speakers and meaningful non-speech sounds where appropriate.","□ Review captions for accuracy, punctuation and synchronisation.","","CONTINUITY & EDIT","□ Match eyelines, screen direction, action and prop positions across cuts.","□ Check wardrobe, injuries, timeline and location ambience against the project canon.","□ Keep room tone under dialogue edits; avoid abrupt noise-floor changes.","□ Review pacing, scene entrances/exits and emotional transitions.");
  });
  out.push("","ASSEMBLY & DELIVERY CHECKLIST","□ Organise footage, audio, music and graphics by scene / take; keep original media untouched.","□ Sync production sound; label selects, wild tracks and room tone.","□ Build a dialogue-first assembly, then add effects, ambience, score and transitions.","□ Review picture lock, audio mix, colour consistency and subtitle timing.","□ Export a review copy and check it on a phone with headphones and device speakers.","□ Confirm aspect ratio, frame rate, resolution, loudness and file format against the actual delivery platform requirements.","□ Verify licences and permissions for every music, sound and stock asset.","","ESTIMATED EDITING MAP","Scene slots are planning placeholders, not measured screenplay durations or an automatically calculated runtime.");
  const text=out.join("\n");
  $("se-output").value=text;
  $("se-title").textContent=(script.title||"Project")+" — sound & edit plan";
  $("se-status").textContent="Plan prepared for "+scenes.length+" scene(s). "+(shots?.text?"A saved storyboard is available as a companion reference.":"No saved storyboard found yet.")+" Review the estimates and edit notes.";
  try{localStorage.setItem(key,JSON.stringify({title:$("se-title").textContent,format,music,notes,text,updatedAt:new Date().toISOString()}));}catch{}
 }
 function time(sec){const m=Math.floor(sec/60),s=sec%60;return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");}
 $("se-generate").addEventListener("click",build);
 $("se-save").addEventListener("click",()=>{try{localStorage.setItem(key,JSON.stringify({title:$("se-title").textContent,format:get("se-format"),music:get("se-music"),notes:get("se-notes"),text:get("se-output"),updatedAt:new Date().toISOString()}));$("se-status").textContent="Post-production plan saved in this browser.";}catch{$("se-status").textContent="Browser storage unavailable. Copy or export the plan to keep it."; }});
 $("se-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(get("se-output"));$("se-status").textContent="Post-production plan copied.";}catch{$("se-status").textContent="Clipboard unavailable. Select the plan text and copy it manually."; }});
 $("se-export").addEventListener("click",()=>{const data={title:$("se-title").textContent,format:get("se-format"),music:get("se-music"),notes:get("se-notes"),text:get("se-output"),exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="mishgene-sound-edit-plan.json";a.click();URL.revokeObjectURL(url);$("se-status").textContent="JSON export prepared."});
 const old=saved(key);if(old){$("se-output").value=old.text||"";$("se-title").textContent=old.title||"Saved post-production plan";if(old.format)$("se-format").value=old.format;if(old.music)$("se-music").value=old.music;if(old.notes)$("se-notes").value=old.notes;}
})();

 
/* Production Bible & Asset Continuity: local-first production asset register. */
(() => {
 const $=id=>document.getElementById(id);
 if(!$("pb-add"))return;
 const key="mishgene-production-bible-v1";
 const read=()=>{try{const v=JSON.parse(localStorage.getItem(key)||"{}");return {assets:Array.isArray(v.assets)?v.assets:[],scenes:Array.isArray(v.scenes)?v.scenes:[]};}catch{return {assets:[],scenes:[]};}};
 let data=read();
 const save=message=>{try{localStorage.setItem(key,JSON.stringify(data));$("pb-status").textContent=message||"Production bible saved in this browser."; $("pb-status").classList.add("saved");return true;}catch{$("pb-status").textContent="Browser storage is full or unavailable. Export a backup and clear space.";return false;}};
 const node=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
 const assetFields=["pb-type","pb-name","pb-owner","pb-scenes","pb-details","pb-state"];
 const val=id=>($(id)?.value||"").trim();
 function render(){
  const root=$("pb-list"),filter=val("pb-filter");root.replaceChildren();
  const items=data.assets.filter(a=>filter==="All assets"||a.type===filter);
  $("pb-count").textContent=data.assets.length+" asset"+(data.assets.length===1?"":"s");
  if(!items.length){root.append(node("p","memory-empty",data.assets.length?"No assets in this category.":"No production assets saved yet. Add your first location, costume or prop."));}
  items.forEach(asset=>{
   const card=node("article","memory-card"),top=node("div","memory-card-top");
   top.append(node("strong","",asset.name),node("span","memory-tag",asset.type),node("span","memory-tag",asset.state));
   const del=node("button","memory-delete","Delete");del.type="button";del.setAttribute("aria-label","Delete "+asset.name);
   del.addEventListener("click",()=>{data.assets=data.assets.filter(x=>x.id!==asset.id);save("Asset removed from your production bible.");render();});
   top.append(del);card.append(top);
   if(asset.owner)card.append(node("p","memory-detail","Character / department: "+asset.owner));
   if(asset.scenes)card.append(node("p","memory-detail","Scenes: "+asset.scenes));
   if(asset.details)card.append(node("p","memory-detail",asset.details));
   root.append(card);
  });
  renderScenes();
 }
 function renderScenes(){
  const root=$("pb-scenes-list");root.replaceChildren();
  if(!data.scenes.length){root.append(node("p","memory-empty","Save a screenplay first, then build your scene checklist."));return;}
  data.scenes.forEach((scene,index)=>{
   const card=node("article","production-scene"),head=node("div","production-scene-head");
   head.append(node("strong","",scene.slug),node("span","memory-tag","Scene "+(index+1)));card.append(head);
   const list=node("div","production-task-list");
   scene.tasks.forEach((task,ti)=>{
    const label=node("label","production-task"),input=node("input","");
    input.type="checkbox";input.checked=!!task.done;
    input.addEventListener("change",()=>{data.scenes[index].tasks[ti].done=input.checked;save("Scene checklist progress saved.");label.classList.toggle("is-done",input.checked);});
    const span=node("span","",task.label);label.classList.toggle("is-done",input.checked);label.append(input,span);list.append(label);
   });
   card.append(list);root.append(card);
  });
 }
 $("pb-add").addEventListener("click",()=>{
  if(!val("pb-name")){$("pb-name").focus();$("pb-status").textContent="Enter an asset or location name first.";return;}
  const [type,name,owner,scenes,details,state]=assetFields.map(val);
  data.assets.unshift({id:Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7),type,name,owner,scenes,details,state,createdAt:new Date().toISOString()});
  if(save("Asset added to your production bible.")){assetFields.forEach(id=>$(id).value="");$("pb-type").value=type;$("pb-state").value="To source / confirm";render();}
 });
 $("pb-filter").addEventListener("change",render);
 $("pb-build").addEventListener("click",()=>{
  let script=null;try{script=JSON.parse(localStorage.getItem("mishgene-screenplay-v1")||"null");}catch{}
  const source=(script?.text||"").trim();
  const slugs=source.split(/\r?\n/).map(line=>line.trim()).filter(line=>/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/i.test(line));
  if(!slugs.length){$("pb-status").textContent="No screenplay scene headings found. Draft and save a screenplay first.";return;}
  const tasks=["Confirm location access, permissions and weather plan","Check cast, costume and wardrobe continuity","Prepare scene-specific props and set dressing","Confirm sound, power, safety and crew requirements","Capture reference photos and record end-of-scene asset states"];
  data.scenes=slugs.map(slug=>({slug,tasks:tasks.map(label=>({label,done:false}))}));
  if(save("Built "+slugs.length+" scene checklists from your saved screenplay. Review and adapt each task."))renderScenes();
 });
 $("pb-export").addEventListener("click",()=>{
  const payload={app:"MishGene AI",type:"production-bible",version:1,exportedAt:new Date().toISOString(),...data};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="mishgene-production-bible.json";a.click();URL.revokeObjectURL(url);$("pb-status").textContent="Production bible backup exported.";
 });
 $("pb-import").addEventListener("click",()=>$("pb-import-file").click());
 $("pb-import-file").addEventListener("change",async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try{const incoming=JSON.parse(await file.text());if(incoming.app!=="MishGene AI"||incoming.type!=="production-bible"||!Array.isArray(incoming.assets)||!Array.isArray(incoming.scenes))throw new Error("This is not a MishGene production bible backup.");
   data={assets:incoming.assets,scenes:incoming.scenes};if(save("Production bible backup imported."))render();
  }catch(error){$("pb-status").textContent="Import failed: "+error.message;}event.target.value="";
 });
 render();
})();

 
/* Production Command Center: project-wide local status and portable backup. */
(() => {
 const $=id=>document.getElementById(id);
 if(!$("pc-refresh"))return;
 const keys={
  projectBrain:"mishgene-project-brain-v1",
  storyLab:"mishgene-story-lab-v1",
  characters:"mishgene-characters-v1",
  continuity:"mishgene-continuity-v1",
  screenplay:"mishgene-screenplay-v1",
  storyboard:"mishgene-storyboard-v1",
  soundEdit:"mishgene-sound-edit-v1",
  productionBible:"mishgene-production-bible-v1"
 };
 const read=key=>{try{return JSON.parse(localStorage.getItem(key)||"null")}catch{return null}};
 const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
 const nonempty=value=>typeof value==="string"&&value.trim().length>0;
 const stages=[
  {id:"story",label:"Story & world",detail:"pc-story-detail",state:"pc-story-state",ready:d=>!!(d.storyLab?.blueprint||nonempty(d.projectBrain?.["project-story"])||nonempty(d.storyLab?.fields?.["story-premise"])),summary:d=>d.storyLab?.blueprint?"Story blueprint saved":nonempty(d.projectBrain?.["project-story"])?"Project story notes saved":"Story notes saved"},
  {id:"canon",label:"Characters & canon",detail:"pc-canon-detail",state:"pc-canon-state",ready:d=>(Array.isArray(d.characters)&&d.characters.length>0)||(Array.isArray(d.continuity)&&d.continuity.length>0),summary:d=>(d.characters?.length||0)+" character profile(s) · "+(d.continuity?.length||0)+" canon fact(s)"},
  {id:"script",label:"Screenplay",detail:"pc-script-detail",state:"pc-script-state",ready:d=>nonempty(d.screenplay?.text),summary:d=>{const n=(d.screenplay?.text||"").split(/\r?\n/).filter(x=>/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/i.test(x.trim())).length;return n+" scene heading(s) in saved screenplay";}},
  {id:"visual",label:"Storyboard & shots",detail:"pc-visual-detail",state:"pc-visual-state",ready:d=>nonempty(d.storyboard?.text),summary:d=>d.storyboard?.title||"Shot plan saved"},
  {id:"sound",label:"Sound & edit",detail:"pc-sound-detail",state:"pc-sound-state",ready:d=>nonempty(d.soundEdit?.text),summary:d=>d.soundEdit?.title||"Post-production plan saved"},
  {id:"assets",label:"Production assets",detail:"pc-assets-detail",state:"pc-assets-state",ready:d=>(d.productionBible?.assets?.length||0)>0||(d.productionBible?.scenes?.length||0)>0,summary:d=>(d.productionBible?.assets?.length||0)+" asset(s) · "+(d.productionBible?.scenes?.length||0)+" scene checklist(s)"}
 ];
 function snapshot(){
  const d={};Object.entries(keys).forEach(([name,key])=>d[name]=read(key));
  return d;
 }
 function render(){
  const d=snapshot(),ready=stages.filter(s=>s.ready(d)).length;
  const project=d.projectBrain?.["project-name"]||d.storyLab?.fields?.["story-title"]||d.screenplay?.title||"Untitled project";
  $("pc-project-name").textContent=project;
  $("pc-project-detail").textContent=d.storyLab?.fields?.["story-genre"]||d.projectBrain?.["project-genre"]||"Creative project · saved on this device";
  $("pc-progress-label").textContent=ready+" / 6 stages";
  $("pc-progress-bar").style.width=(ready/6*100)+"%";
  $("pc-progress-note").textContent=ready===6?"All six workflow stages have saved material. Review each stage before production.":ready===0?"Start with a story idea, or open a workspace below.":(6-ready)+" stage(s) still need saved material.";
  stages.forEach(s=>{
   const ok=s.ready(d);
   $("pc-"+s.id+"-detail").textContent=ok?s.summary(d):"No saved "+s.label.toLowerCase()+" yet";
   $("pc-"+s.id+"-state").textContent=ok?"Saved":"To do";
   const card=document.querySelector('[data-stage="'+s.id+'"]');
   if(card)card.classList.toggle("is-ready",ok);
  });
  return d;
 }
 $("pc-refresh").addEventListener("click",()=>{render();$("pc-status").textContent="Project status refreshed from this browser's saved workspaces.";});
 $("pc-export").addEventListener("click",()=>{
  const data=render(),payload={app:"MishGene AI",type:"full-project-backup",version:1,exportedAt:new Date().toISOString(),data};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="mishgene-full-project-backup.json";a.click();URL.revokeObjectURL(url);
  $("pc-status").textContent="Full project backup exported. Keep the JSON file somewhere safe.";
 });
 $("pc-import").addEventListener("click",()=>$("pc-import-file").click());
 $("pc-import-file").addEventListener("change",async event=>{
  const file=event.target.files?.[0];if(!file)return;
  try{
   const payload=JSON.parse(await file.text());
   if(payload.app!=="MishGene AI"||payload.type!=="full-project-backup"||!payload.data||typeof payload.data!=="object")throw new Error("This is not a MishGene full project backup.");
   const validators={
    projectBrain:v=>v===null||(v&&typeof v==="object"&&!Array.isArray(v)),
    storyLab:v=>v===null||(v&&typeof v==="object"&&!Array.isArray(v)),
    characters:v=>v===null||Array.isArray(v),
    continuity:v=>v===null||Array.isArray(v),
    screenplay:v=>v===null||(v&&typeof v==="object"&&!Array.isArray(v)),
    storyboard:v=>v===null||(v&&typeof v==="object"&&!Array.isArray(v)),
    soundEdit:v=>v===null||(v&&typeof v==="object"&&!Array.isArray(v)),
    productionBible:v=>v===null||(v&&typeof v==="object"&&!Array.isArray(v)&&Array.isArray(v.assets)&&Array.isArray(v.scenes))
   };
   for(const [name,key] of Object.entries(keys)){
    if(Object.prototype.hasOwnProperty.call(payload.data,name)){
     if(!validators[name](payload.data[name]))throw new Error("The "+name+" section has an invalid format. No project data was imported.");
    }
   }
   for(const [name,key] of Object.entries(keys)){
    if(Object.prototype.hasOwnProperty.call(payload.data,name)){
     if(payload.data[name]===null)localStorage.removeItem(key);else write(key,payload.data[name]);
    }
   }
   render();$("pc-status").textContent="Project backup imported. Matching saved workspaces have been replaced on this device.";
  }catch(error){$("pc-status").textContent="Import failed: "+error.message;}
  event.target.value="";
 });
 render();
})();

/* MishGene multi-page workspace router and command header. */
(() => {
 const $=id=>document.getElementById(id);
 const shell=document.querySelector(".shell"),main=document.querySelector(".main");
 const sidebar=$("workspace-sidebar"),toggle=$("menu-toggle");
 const search=$("workspace-search"),results=$("workspace-search-results");
 if(!shell||!main||!sidebar||!toggle||!search||!results)return;
 const header=main.querySelector(".topbar");
 const pageHeading=document.createElement("div");
 pageHeading.className="mg-page-heading";pageHeading.id="mg-page-heading";pageHeading.hidden=true;
 pageHeading.innerHTML='<a class="mg-back-home" href="#home">← Dashboard</a><div><span class="mg-page-kicker">MISHGENE CREATIVE WORKSPACE</span><h1 id="mg-page-title"></h1><p id="mg-page-description"></p></div>';
 header.insertAdjacentElement("afterend",pageHeading);
 const routeInfo={
  home:{title:"Your creative universe",description:"Choose a studio and move from your first idea to a finished production.",selectors:[".hero","#creative-universe"]},
  "create-video":{title:"AI Video Generator",description:"Turn a written creative brief into a video using Agnes AI Video 2.5 Flash.",selectors:[".workspace"]},
  "neural-interface":{title:"Creative systems map",description:"Explore how MishGene's creative workspaces fit together.",selectors:["#neural-interface"]},
  "universe-graph":{title:"Film Universe Knowledge Graph",description:"Inspect the characters, scenes, canon and assets saved in this browser.",selectors:["#universe-graph"]},
  "creative-copilot":{title:"Creative Copilot",description:"Develop stories, challenge ideas and review continuity with the connected AI model.",selectors:["#creative-copilot"]},
  "production-command":{title:"Production Command Center",description:"Track progress across your creative workspaces and back up your project.",selectors:["#production-command"]},
  "project-brain":{title:"Project Brain & Memory",description:"Save the story world, character bible and rules that should stay consistent.",selectors:["#project-brain"]},
  "story-workshop":{title:"Story Development Lab",description:"Shape a premise into a structured story blueprint.",selectors:["#story-workshop"]},
  "continuity-lab":{title:"Character & Continuity",description:"Manage character profiles and the facts your story must preserve.",selectors:["#continuity-lab"]},
  "screenplay-lab":{title:"Screenplay Workshop",description:"Build and edit a scene-by-scene screenplay draft.",selectors:["#screenplay-lab"]},
  "storyboard-lab":{title:"AI Director & Storyboard Studio",description:"Translate screenplay scenes into a practical shot plan.",selectors:["#storyboard-lab"]},
  "sound-edit-lab":{title:"Sound & Edit Studio",description:"Plan sound cues, music direction, subtitles and editing flow.",selectors:["#sound-edit-lab"]},
  "production-breakdown":{title:"AI Production Breakdown",description:"Review cast, locations, props and scene requirements before production.",selectors:["#production-breakdown"]},
  "production-bible":{title:"Production Bible & Asset Continuity",description:"Keep locations, costumes, props and scene requirements organised.",selectors:["#production-bible"]},
  guide:{title:"Studio guide & formats",description:"Learn the workflow and choose the right frame for every platform.",selectors:["#formats","#how"]}
 };
 const studioInfo={
  movie:{title:"Movie & Series Studio",kicker:"LONG-FORM STORYTELLING",description:"Develop feature films, episodic drama, trailers and scene-by-scene productions.",primary:"Develop the story",target:"story-workshop"},
  comedy:{title:"Comedy Studio",kicker:"COMEDY & ENTERTAINMENT",description:"Build sketches, sitcom ideas, funny reactions, escalating misunderstandings and memorable punchlines.",primary:"Write a comedy concept",target:"story-workshop"},
  social:{title:"Social Creator Studio",kicker:"SHORT-FORM & SOCIAL",description:"Create hooks, Shorts, Reels, TikTok videos, explainers and creator campaigns.",primary:"Create a social video",target:"create-video"},
  documentary:{title:"Documentary & Culture Studio",kicker:"REAL-WORLD STORYTELLING",description:"Plan respectful documentaries about people, places, heritage, education and travel.",primary:"Build the documentary story",target:"story-workshop"},
  animation:{title:"Animation & Fantasy Studio",kicker:"IMAGINED WORLDS",description:"Create animated worlds, children's stories, fantasy adventures and science-fiction concepts.",primary:"Build an animated world",target:"story-workshop"},
  commercial:{title:"Commercial & Music Video Studio",kicker:"BRANDS & CAMPAIGNS",description:"Plan product adverts, brand films, promotional videos and music visuals.",primary:"Create a campaign video",target:"create-video"}
 };
 let studioPage=null;
 const pageNodes=[...main.children].filter(node=>node!==header&&node!==pageHeading);
 const closeMenu=()=>{sidebar.classList.remove("open");shell.classList.remove("menu-open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation menu");};
 toggle.addEventListener("click",()=>{
  const mobile=window.matchMedia("(max-width: 650px)").matches;
  const opening=mobile?!sidebar.classList.contains("open"):shell.classList.contains("sidebar-collapsed");
  if(mobile){sidebar.classList.toggle("open",opening);shell.classList.toggle("menu-open",opening);}
  else shell.classList.toggle("sidebar-collapsed",!opening);
  toggle.setAttribute("aria-expanded",String(opening));toggle.setAttribute("aria-label",opening?"Close navigation menu":"Open navigation menu");
 });
 shell.addEventListener("click",event=>{if(event.target===shell&&shell.classList.contains("menu-open"))closeMenu();});
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){results.hidden=true;closeMenu();}
  if(event.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")){event.preventDefault();search.focus();}
 });
 function buildStudio(kind){
  const item=studioInfo[kind];if(!item)return null;
  const section=document.createElement("section");section.className="mg-studio-page";
  const hero=document.createElement("div");hero.className="mg-studio-hero";
  const copy=document.createElement("div"),kicker=document.createElement("span"),title=document.createElement("h2"),desc=document.createElement("p"),tags=document.createElement("div");
  kicker.className="mg-page-kicker";kicker.textContent=item.kicker;title.textContent=item.title;desc.textContent=item.description;tags.className="mg-studio-tags";
  ["PROJECT MEMORY","CREATIVE PLANNING","VIDEO WORKFLOW"].forEach(label=>{const tag=document.createElement("span");tag.textContent=label;tags.append(tag);});
  copy.append(kicker,title,desc,tags);
  const art=document.createElement("div");art.className="mg-studio-art";art.innerHTML='<span class="mg-art-orbit"></span><span class="mg-art-core">M✦</span><small>CREATIVE SYSTEM / ACTIVE</small>';
  hero.append(copy,art);
  const actions=document.createElement("div");actions.className="mg-studio-actions";
  const primary=document.createElement("a");primary.className="mg-primary-action";primary.href="#"+item.target;primary.textContent=item.primary+" →";
  const video=document.createElement("a");video.className="mg-secondary-action";video.href="#create-video";video.textContent="Open video generator";
  const memory=document.createElement("a");memory.className="mg-secondary-action";memory.href="#project-brain";memory.textContent="Open project memory";
  actions.append(primary,video,memory);
  const note=document.createElement("p");note.className="mg-studio-note";note.textContent="Your project notes remain saved in this browser. Review AI-generated ideas and verify factual, cultural and production details before approving them.";
  section.append(hero,actions,note);return section;
 }
 function routeFromHash(){
  const raw=(location.hash||"#home").slice(1);
  if(raw.startsWith("studio-"))return {key:"studio",kind:raw.slice(7)};
  if(["formats","how"].includes(raw))return {key:"guide"};
  if(["create-video","workspace"].includes(raw))return {key:"create-video"};
  if(["home",""].includes(raw)||raw==="creative-universe")return {key:"home"};
  return routeInfo[raw]?{key:raw}:{key:"home"};
 }
 function render(){
  const route=routeFromHash(),info=routeInfo[route.key]||routeInfo.home;
  pageNodes.forEach(node=>node.hidden=true);
  if(studioPage){studioPage.remove();studioPage=null;}
  if(route.key==="studio"){
   if(!studioInfo[route.kind]){location.hash="#home";return;}
   studioPage=buildStudio(route.kind);pageHeading.insertAdjacentElement("afterend",studioPage);
  }else info.selectors.forEach(selector=>main.querySelectorAll(selector).forEach(node=>{if(node!==pageHeading)node.hidden=false;}));
  const home=route.key==="home";pageHeading.hidden=home;
  if(!home){$("mg-page-title").textContent=route.key==="studio"?studioInfo[route.kind].title:info.title;$("mg-page-description").textContent=route.key==="studio"?studioInfo[route.kind].description:info.description;}
  const footer=main.querySelector("footer");if(footer)footer.hidden=!home;
  sidebar.querySelectorAll("a.nav").forEach(link=>{const href=(link.getAttribute("href")||"").slice(1);link.classList.toggle("active",href===route.key||(route.key==="studio"&&href==="creative-universe"));});
  closeMenu();results.hidden=true;window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  document.title=(route.key==="studio"?studioInfo[route.kind].title:info.title)+" · MishGene AI";
 }
 document.addEventListener("click",event=>{
  const link=event.target.closest('a[href^="#"]');if(!link)return;
  const hash=link.getAttribute("href");if(!hash||hash==="#")return;
  const target=hash.slice(1);
  if(routeInfo[target]||target==="home"||target==="create-video"||target==="workspace"||target==="creative-universe"||target==="formats"||target==="how"||target.startsWith("studio-")){
   event.preventDefault();if(location.hash!==hash)location.hash=hash;else render();
  }
 });
 const entries=[
  ["Create video","AI video generator","#create-video"],["Movie & series studio","Feature films and episodes","#studio-movie"],["Comedy studio","Sketches and funny videos","#studio-comedy"],["Social creator studio","Shorts, Reels and TikTok","#studio-social"],["Documentary & culture","Real-world stories","#studio-documentary"],["Animation & fantasy","Animated and imagined worlds","#studio-animation"],["Commercial & music video","Brand films and campaigns","#studio-commercial"],
  ["Creative Copilot","AI writing assistant","#creative-copilot"],["Creative systems map","Workspace network","#neural-interface"],["Film universe graph","Saved project knowledge","#universe-graph"],["Project Brain","Story memory and canon","#project-brain"],["Story Development Lab","Premise and blueprint","#story-workshop"],["Character & Continuity","Characters and facts","#continuity-lab"],["Screenplay Workshop","Scene-by-scene script","#screenplay-lab"],["AI Director & Storyboard","Shot planning","#storyboard-lab"],["Sound & Edit Studio","Post-production planning","#sound-edit-lab"],["Production Command Center","Project overview and backup","#production-command"],["AI Production Breakdown","Cast, locations and props","#production-breakdown"],["Production Bible","Assets and readiness","#production-bible"],["Studio guide & formats","How MishGene works","#formats"]
 ];
 const renderSearch=()=>{
  const q=search.value.trim().toLocaleLowerCase();results.replaceChildren();if(!q){results.hidden=true;return;}
  const matches=entries.filter(item=>(item[0]+" "+item[1]).toLocaleLowerCase().includes(q)).slice(0,8);
  if(!matches.length){const empty=document.createElement("div");empty.className="workspace-search-empty";empty.textContent="No matching workspace found. Try a studio or tool name.";results.append(empty);}
  matches.forEach(item=>{
   const button=document.createElement("button");button.type="button";button.className="workspace-search-result";button.setAttribute("role","option");
   const glyph=document.createElement("span");glyph.textContent="✧";const copy=document.createElement("span"),name=document.createElement("strong"),detail=document.createElement("small");
   name.textContent=item[0];detail.textContent=item[1];copy.append(name,detail);button.append(glyph,copy);
   button.addEventListener("click",()=>{search.value="";results.hidden=true;location.hash=item[2];});results.append(button);
  });results.hidden=false;
 };
 search.addEventListener("input",renderSearch);search.addEventListener("focus",renderSearch);
 document.addEventListener("click",event=>{if(!event.target.closest(".topbar-search-wrap"))results.hidden=true;});
 window.addEventListener("hashchange",render);render();
})();