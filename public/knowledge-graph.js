(() => {
 const $=id=>document.getElementById(id);
 const svg=$("ug-graph-svg");if(!svg)return;
 const NS="http://www.w3.org/2000/svg";
 const keys={project:"mishgene-project-brain-v1",story:"mishgene-story-lab-v1",characters:"mishgene-characters-v1",canon:"mishgene-continuity-v1",screenplay:"mishgene-screenplay-v1",assets:"mishgene-production-bible-v1"};
 let nodes=[],edges=[],selected="project";
 const read=key=>{try{return JSON.parse(localStorage.getItem(key)||"null")}catch{return null}};
 const clean=value=>typeof value==="string"?value.trim():"";
 const short=(value,n=24)=>value.length>n?value.slice(0,n-1)+"…":value;
 const element=(name,attrs={})=>{const el=document.createElementNS(NS,name);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));return el;};
 const parseScenes=script=>{
  const lines=clean(script?.text).split(/\r?\n/),out=[];let current=null;
  lines.forEach(line=>{const t=line.trim();if(/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/i.test(t)){if(current)out.push(current);current={slug:t,body:""};}else if(current)current.body+=" "+t;});
  if(current)out.push(current);return out;
 };
 const makeData=()=>{
  const project=read(keys.project)||{},story=read(keys.story)||{},chars=Array.isArray(read(keys.characters))?read(keys.characters):[],facts=Array.isArray(read(keys.canon))?read(keys.canon):[],script=read(keys.screenplay)||{},bible=read(keys.assets)||{},assets=Array.isArray(bible.assets)?bible.assets:[],scenes=parseScenes(script);
  const title=clean(story.fields?.["story-title"]||project["project-name"])||"Untitled project";
  const out=[{id:"project",type:"project",name:title,description:clean(project["project-story"]||story.fields?.["story-premise"])||"Project root: records saved in MishGene workspaces.",source:"Project Brain + Story Development Lab",detail:clean(project["project-rules"]||story.blueprint)||"No additional project rules or story blueprint are saved.",links:[]}];
  chars.slice(0,7).forEach((c,i)=>{if(!clean(c?.name))return;out.push({id:"character-"+i,type:"character",name:c.name,description:[c.role,c.look,c.personality,c.goal].map(clean).filter(Boolean).join(" · ")||"Character profile saved.",source:"Character Bible",detail:[["Role",c.role],["Appearance",c.look],["Personality",c.personality],["Goal / fear / secret",c.goal],["Voice",c.voice],["Relationships / rules",c.links]].filter(x=>clean(x[1])).map(x=>x[0]+": "+x[1]).join("\n")||"No additional profile details saved.",raw:c});});
  scenes.slice(0,8).forEach((sc,i)=>out.push({id:"scene-"+i,type:"scene",name:sc.slug,description:short(sc.body,150)||"Scene heading saved in screenplay.",source:"Saved Screenplay",detail:sc.body.trim()||"Only the scene heading is saved.",raw:sc}));
  assets.slice(0,7).forEach((a,i)=>{if(!clean(a?.name))return;out.push({id:"asset-"+i,type:"asset",name:a.name,description:[a.type,a.state].map(clean).filter(Boolean).join(" · ")||"Production asset saved.",source:"Production Bible",detail:[["Category",a.type],["Owner / department",a.owner],["Scene references",a.scenes],["Continuity details",a.details],["State",a.state]].filter(x=>clean(x[1])).map(x=>x[0]+": "+x[1]).join("\n")||"No additional asset details saved.",raw:a});});
  facts.slice(0,7).forEach((f,i)=>{if(!clean(f?.detail))return;out.push({id:"canon-"+i,type:"canon",name:clean(f.category)||"Canon fact "+(i+1),description:short(f.detail,150),source:"Continuity Ledger",detail:[f.where?"Where / when: "+f.where:"",f.detail].filter(Boolean).join("\n"),raw:f});});
  return {nodes:out,scenes};
 };
 const addEdge=(a,b,strong=false)=>{if(a&&b&&a!==b&&!edges.some(e=>(e.a===a&&e.b===b)||(e.a===b&&e.b===a)))edges.push({a,b,strong});};
 const buildEdges=(data)=>{
  edges=[];const root=data.nodes.find(n=>n.id==="project");data.nodes.filter(n=>n.id!=="project").forEach(n=>addEdge(root.id,n.id));
  const byId=id=>data.nodes.find(n=>n.id===id);
  data.nodes.filter(n=>n.type==="character").forEach(ch=>{
   data.nodes.filter(n=>n.type==="scene").forEach(sc=>{if((sc.raw.body||"").toLowerCase().includes(ch.name.toLowerCase()))addEdge(ch.id,sc.id,true);});
   data.nodes.filter(n=>n.type==="character"&&n.id!==ch.id).forEach(other=>{const text=(ch.raw.links||"").toLowerCase();if(text.includes(other.name.toLowerCase()))addEdge(ch.id,other.id,true);});
  });
  data.nodes.filter(n=>n.type==="asset").forEach(asset=>{
   data.nodes.filter(n=>n.type==="scene").forEach((scene,i)=>{const refs=(asset.raw.scenes||"").toLowerCase();if(refs&&(refs.includes(scene.name.toLowerCase())||(refs.match(/\d+/g)||[]).includes(String(i+1))))addEdge(asset.id,scene.id,true);});
  });
  data.nodes.filter(n=>n.type==="canon").forEach(fact=>{
   data.nodes.filter(n=>n.type==="scene").forEach((scene,i)=>{const where=(fact.raw.where||"").toLowerCase();if(where&&(where.includes(scene.name.toLowerCase())||new RegExp("(?:^|\\\\D)"+(i+1)+"(?:\\\\D|$)").test(where)))addEdge(fact.id,scene.id,true);});
  });
 };
 const positions=list=>{
  const center={x:450,y:280},groups={character:[],scene:[],asset:[],canon:[]};
  list.filter(n=>n.type!=="project").forEach(n=>groups[n.type].push(n));
  const sectors={character:[-158,-25],scene:[-20,55],asset:[60,135],canon:[145,205]};
  const pos={project:center};
  Object.entries(groups).forEach(([type,items])=>items.forEach((n,i)=>{
   const [start,end]=sectors[type],angle=(items.length===1?(start+end)/2:start+(end-start)*(i/(items.length-1)))*Math.PI/180;
   const radius=type==="scene"?228:type==="canon"?208:218;
   pos[n.id]={x:center.x+Math.cos(angle)*radius,y:center.y+Math.sin(angle)*radius};
  }));
  return pos;
 };
 const detail=node=>{
  selected=node.id;
  $("ug-kind").textContent=node.type.toUpperCase();
  $("ug-icon").textContent=({project:"M",character:"◉",scene:"▤",asset:"▣",canon:"⌁"})[node.type];
  $("ug-name").textContent=node.name;$("ug-description").textContent=node.description;
  $("ug-source").textContent=node.source;
  const root=$("ug-links");root.replaceChildren();
  const related=edges.filter(e=>e.a===node.id||e.b===node.id).map(e=>{const id=e.a===node.id?e.b:e.a;return nodes.find(n=>n.id===id);}).filter(Boolean);
  if(!related.length){const span=document.createElement("span");span.textContent="No other saved record is explicitly linked to this item.";root.append(span);}
  else related.forEach(n=>{const b=document.createElement("div");b.className="ug-link-chip";b.textContent=n.type.toUpperCase()+" · "+n.name;root.append(b);});
  let more=node.detail||"";
  if(more.length>1100)more=more.slice(0,1097)+"…";
  const p=document.createElement("p");p.className="ug-detail-text";p.textContent=more;
  root.append(p);
 };
 const render=()=>{
  const data=makeData();nodes=data.nodes;buildEdges(data);
  const query=clean($("ug-search").value).toLowerCase(),filter=$("ug-filter").value;
  const visible=nodes.filter(n=>(filter==="all"||n.type===filter)&&(n.name+" "+n.description+" "+n.detail).toLowerCase().includes(query));
  const showIds=new Set(visible.map(n=>n.id));if(showIds.has("project"))nodes.filter(n=>n.id!=="project").forEach(n=>showIds.add(n.id));
  const active=nodes.filter(n=>showIds.has(n.id)),pos=positions(active);
  svg.replaceChildren();
  const defs=element("defs"),grad=element("radialGradient",{id:"ug-glow"});grad.append(element("stop",{offset:"0%","stop-color":"#a78bfa","stop-opacity":".3"}),element("stop",{offset:"100%","stop-color":"#a78bfa","stop-opacity":"0"}));defs.append(grad);svg.append(defs);
  svg.append(element("circle",{cx:450,cy:280,r:250,fill:"url(#ug-glow)"}));
  edges.filter(e=>showIds.has(e.a)&&showIds.has(e.b)).forEach(e=>{const a=pos[e.a],b=pos[e.b];if(a&&b)svg.append(element("line",{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:"ug-edge"+(e.strong?" strong":"")}));});
  active.forEach(n=>{
   const p=pos[n.id];if(!p)return;
   const g=element("g",{class:"ug-node "+n.type+(selected===n.id?" selected":""),tabindex:"0",role:"button","aria-label":n.type+": "+n.name});
   g.append(element("circle",{cx:p.x,cy:p.y,r:n.type==="project"?30:19}));
   const t=element("text",{x:p.x,y:p.y+4});t.textContent=n.type==="project"?"M":({character:"◉",scene:"▤",asset:"▣",canon:"⌁"})[n.type];g.append(t);
   const label=element("text",{x:p.x,y:p.y+34});label.textContent=short(n.name,20);g.append(label);
   const sub=element("text",{x:p.x,y:p.y+46,class:"ug-node-sub"});sub.textContent=n.type.toUpperCase();g.append(sub);
   const activate=()=>{detail(n);renderSelection();};g.addEventListener("click",activate);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activate();}});
   svg.append(g);
  });
  $("ug-empty").hidden=nodes.length>1 && active.length>0;
  if(active.length===0){$("ug-empty").querySelector("b").textContent="No matching records";$("ug-empty").querySelector("p").textContent="Try another search term or choose a different record category.";}else if(nodes.length===1){$("ug-empty").querySelector("b").textContent="Your universe is waiting to be built.";$("ug-empty").querySelector("p").textContent="Save a story, character, screenplay, continuity fact or production asset. This map will then visualize those actual records.";}
  const count=nodes.length-1,related=edges.filter(e=>e.strong).length;
  $("ug-summary").textContent=count+" saved record"+(count===1?"":"s")+" · "+related+" evidence-based connection"+(related===1?"":"s")+" · "+Math.max(0,nodes.length-1-active.length)+" hidden by current filters";
  const current=nodes.find(n=>n.id===selected)||nodes[0];if(current)detail(current);
 };
 const renderSelection=()=>{svg.querySelectorAll(".ug-node").forEach(g=>g.classList.toggle("selected",g.getAttribute("aria-label")===((nodes.find(n=>n.id===selected)||{}).type+": "+((nodes.find(n=>n.id===selected)||{}).name||""))));};
 $("ug-refresh").addEventListener("click",render);
 $("ug-search").addEventListener("input",render);
 $("ug-filter").addEventListener("change",render);
 window.addEventListener("storage",render);
 render();
})();