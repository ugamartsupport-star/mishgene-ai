(() => {
 const $=id=>document.getElementById(id);
 const form=$("copilot-form");if(!form)return;
 const historyKey="mishgene-ai-chat-v1";
 let messages=[];\n let latestAssistantReply="";
 const contextKeys={projectBrain:"mishgene-project-brain-v1",storyLab:"mishgene-story-lab-v1",characters:"mishgene-characters-v1",continuity:"mishgene-continuity-v1",screenplay:"mishgene-screenplay-v1",storyboard:"mishgene-storyboard-v1",soundEdit:"mishgene-sound-edit-v1",productionBible:"mishgene-production-bible-v1"};
 const read=key=>{try{return JSON.parse(localStorage.getItem(key)||"null")}catch{return null}};
 function projectContext(){const data={};for(const [name,key] of Object.entries(contextKeys)){const value=read(key);if(value!==null)data[name]=value;}return JSON.stringify(data).slice(0,7000);}
 function addMessage(role,content,save=true){
  messages.push({role,content});if(role==="assistant"){latestAssistantReply=content;const saveButton=$("copilot-save-reply");if(saveButton)saveButton.disabled=false;}const wrap=document.createElement("div");wrap.className="copilot-message "+role;
  const avatar=document.createElement("span");avatar.className="copilot-avatar";avatar.textContent=role==="assistant"?"✦":"You";
  const body=document.createElement("div"),name=document.createElement("b"),p=document.createElement("p");name.textContent=role==="assistant"?"MishGene Copilot":"You";p.textContent=content;body.append(name,p);wrap.append(avatar,body);$("copilot-messages").append(wrap);$("copilot-messages").scrollTop=$("copilot-messages").scrollHeight;
  if(save){try{localStorage.setItem(historyKey,JSON.stringify(messages.slice(-20)))}catch{}}
 }
 function renderSaved(){try{const saved=JSON.parse(localStorage.getItem(historyKey)||"[]");if(Array.isArray(saved)){messages=saved.filter(x=>["user","assistant"].includes(x.role)&&typeof x.content==="string").slice(-20);if(messages.length){$("copilot-messages").innerHTML="";messages.forEach(x=>addMessage(x.role,x.content,false));}}}catch{}}

 function saveReplyToWorkspace(){
  if(!latestAssistantReply){$("copilot-status").textContent="Ask MishGene for a reply first.";return;}
  const target=$("copilot-save-target").value,stamp=new Date().toLocaleString();
  const note="\\n\\n---\\nCOPILOT DEVELOPMENT NOTE · "+stamp+"\\nReview this suggestion against the project canon before treating it as approved.\\n"+latestAssistantReply;
  const configs={
   story:{key:"mishgene-story-lab-v1",field:"blueprint",title:"Story blueprint"},
   screenplay:{key:"mishgene-screenplay-v1",field:"text",title:"Screenplay notes"},
   storyboard:{key:"mishgene-storyboard-v1",field:"text",title:"Director / shot notes"},
   sound:{key:"mishgene-sound-edit-v1",field:"text",title:"Sound & edit notes"}
  };
  const config=configs[target],existing=read(config.key);
  if(!existing||typeof existing[config.field]!=="string"||!existing[config.field].trim()){
   $("copilot-status").className="copilot-status error";
   $("copilot-status").textContent="No saved "+config.title.toLowerCase()+" exists yet. Create and save that workspace first.";
   return;
  }
  try{
   existing[config.field]+=note;existing.updatedAt=new Date().toISOString();
   localStorage.setItem(config.key,JSON.stringify(existing));
   $("copilot-status").className="copilot-status ok";
   $("copilot-status").textContent="Saved as a clearly labelled development note in "+config.title+". Open that workspace to review and edit it.";
  }catch{$("copilot-status").className="copilot-status error";$("copilot-status").textContent="Could not save the note. Browser storage may be full.";}
 }
 async function health(){try{const r=await fetch("/api/assistant/health"),d=await r.json();$("copilot-model-status").textContent=d.ready?"Cloudflare AI · Llama 3.2 · connected":"AI binding needs setup";$("copilot-status").textContent=d.ready?"Connected to a live language model. Free daily allocation and rate limits apply.":"Enable the Cloudflare Workers AI binding named AI, then redeploy. No paid provider is configured.";}catch{$("copilot-model-status").textContent="Connection unavailable";$("copilot-status").textContent="Could not check the AI connection. Refresh the page and try again.";}}
 form.addEventListener("submit",async event=>{
  event.preventDefault();const input=$("copilot-input"),content=input.value.trim();if(!content)return;
  addMessage("user",content);input.value="";input.disabled=true;$("copilot-send").disabled=true;$("copilot-send").textContent="Thinking…";$("copilot-status").className="copilot-status";$("copilot-status").textContent="MishGene is developing a response…";
  try{const body={messages:messages.slice(-8),projectContext:$("copilot-use-memory").checked?projectContext():""};const response=await fetch("/api/assistant",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});const data=await response.json();if(!response.ok)throw new Error(data.error||"The AI assistant is unavailable.");addMessage("assistant",data.reply);$("copilot-status").className="copilot-status ok";$("copilot-status").textContent="Live AI reply · "+data.model+" · Chat saved in this browser.";}
  catch(error){$("copilot-status").className="copilot-status error";$("copilot-status").textContent=error.message||"Could not reach the AI assistant.";}
  finally{input.disabled=false;$("copilot-send").disabled=false;$("copilot-send").innerHTML="<span>✦</span> Ask MishGene <b>→</b>";input.focus();}
 });
 $("copilot-input").addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();form.requestSubmit();}});
 $("copilot-save-reply").addEventListener("click",saveReplyToWorkspace);\n $("copilot-clear").addEventListener("click",()=>{latestAssistantReply="";$("copilot-save-reply").disabled=true;messages=[];localStorage.removeItem(historyKey);$("copilot-messages").innerHTML="";addMessage("assistant","Chat cleared. What would you like to create next?",false);$("copilot-status").textContent="A new creative conversation is ready.";});
 renderSaved();health();
})();