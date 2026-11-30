(() => {
 const toggle=document.getElementById("neural-motion-toggle");
 const stage=document.getElementById("neural-stage");
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(toggle){
  if(reduced){toggle.textContent="Motion reduced by device settings";toggle.disabled=true;toggle.setAttribute("aria-disabled","true");}
  else toggle.addEventListener("click",()=>{
   const paused=document.body.classList.toggle("neural-motion-paused");
   toggle.setAttribute("aria-pressed",String(paused));
   toggle.textContent=paused?"▶ Resume interface motion":"Ⅱ Pause interface motion";
  });
 }
 if(stage&&!reduced&&window.matchMedia("(hover: hover) and (pointer: fine)").matches){
  let frame=0;
  stage.addEventListener("pointermove",event=>{
   if(frame)return;
   frame=requestAnimationFrame(()=>{
    const rect=stage.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5;
    const y=(event.clientY-rect.top)/rect.height-.5;
    stage.style.setProperty("--pointer-x",(x*7).toFixed(2)+"deg");
    stage.style.setProperty("--pointer-y",(y*-7).toFixed(2)+"deg");
    stage.querySelector(".neural-core").style.transform="translate(-50%,-50%) rotateX("+(-y*10).toFixed(2)+"deg) rotateY("+(x*10).toFixed(2)+"deg)";
    frame=0;
   });
  });
  stage.addEventListener("pointerleave",()=>{
   stage.style.removeProperty("--pointer-x");stage.style.removeProperty("--pointer-y");
   const core=stage.querySelector(".neural-core");if(core)core.style.transform="";
  });
 }
 const ai=document.getElementById("copilot-model-status"),readout=document.getElementById("neural-ai-state");
 if(ai&&readout){
  const update=()=>{const value=ai.textContent.trim();if(value&& !/checking/i.test(value))readout.textContent=value;};
  update();new MutationObserver(update).observe(ai,{childList:true,subtree:true,characterData:true});
 }
})();
