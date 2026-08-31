/* Lesano 95 desktop runtime. Apps are loaded from /apps/*.js before this file. */
const apps=window.LesanoApps || [];
function app(id){return apps.find(x=>x.id===id)}

const desktopIcons=document.getElementById("desktopIcons"),startList=document.getElementById("startList"),windowsRoot=document.getElementById("windows"),menu=document.getElementById("menu"),start=document.getElementById("start"),clock=document.getElementById("clock");let z=20;
function routeFor(p){return p||"/"}
function openApp(id,opts={}){const a=app(id);if(!a)return;let w=document.getElementById("window-"+id);if(!w){w=document.createElement("section");w.className="window";w.id="window-"+id;w.innerHTML=`<header class="titlebar"><span>${a.icon} ${a.name}</span><div><button class="min">_</button><button class="close">×</button></div></header><div class="window-body">${a.render()}</div>`;windowsRoot.appendChild(w);wireWindow(w,a)}
w.classList.add("open");w.style.zIndex=++z;if(!w.dataset.placed){const i=apps.indexOf(a);w.style.left=Math.max(4,Math.min(innerWidth-w.offsetWidth-5,120+i*22))+"px";w.style.top=Math.max(4,Math.min(innerHeight-w.offsetHeight-48,45+i*15))+"px";w.dataset.placed="1"}if(opts.browserUrl) renderBrowserRoute(opts.browserUrl);if(a.id==="music") initMusic(w)}
function closeApp(w){w.classList.remove("open")}
function wireWindow(w,a){w.addEventListener("pointerdown",()=>w.style.zIndex=++z);w.querySelector(".close").onclick=()=>closeApp(w);w.querySelector(".min").onclick=()=>closeApp(w);const bar=w.querySelector(".titlebar");let d=null;bar.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;const r=w.getBoundingClientRect();d={x:e.clientX,y:e.clientY,l:r.left,t:r.top};bar.setPointerCapture(e.pointerId)});bar.addEventListener("pointermove",e=>{if(!d)return;w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,d.l+e.clientX-d.x))+"px";w.style.top=Math.max(0,Math.min(innerHeight-43-w.offsetHeight,d.t+e.clientY-d.y))+"px"});bar.addEventListener("pointerup",()=>d=null);bar.addEventListener("pointercancel",()=>d=null)}
function createIcons(){apps.forEach(a=>{const b=document.createElement("button");b.className="desktop-icon";b.innerHTML=`<span>${a.icon}</span><b>${a.name}</b>`;b.ondblclick=()=>{openApp(a.id);if(a.id==="explorer")renderBrowserRoute(location.pathname)};desktopIcons.appendChild(b);const m=document.createElement("button");m.innerHTML=`${a.icon} ${a.name}`;m.onclick=()=>{openApp(a.id);menu.hidden=true};startList.appendChild(m)});const hr=document.createElement("hr");startList.appendChild(hr);const p=document.createElement("a");p.href="https://lesano.pp.ua";p.target="_blank";p.rel="noopener";p.textContent="💼 Portfolio";startList.appendChild(p)}
function tick(){clock.textContent=new Date().toLocaleTimeString("pt-PT",{hour:"2-digit",minute:"2-digit"})}tick();setInterval(tick,1000);start.onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden};document.addEventListener("click",e=>{if(!menu.hidden&&e.target!==start&&!menu.contains(e.target))menu.hidden=true});
document.addEventListener("click",async e=>{const b=e.target.closest("[data-copy]");if(b){try{await navigator.clipboard.writeText(b.dataset.copy);const old=b.textContent;b.textContent="✓ Copied!";setTimeout(()=>b.textContent=old,1000)}catch{prompt("Copy:",b.dataset.copy)}}const ob=e.target.closest("[data-open-browser]");if(ob){openApp("explorer");renderBrowserRoute(ob.dataset.openBrowser)}});

let browserHistory=[],browserIndex=-1;
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function showBrowserMessage(html){const v=document.querySelector("#window-explorer #browserView");if(v)v.innerHTML=html}
function loadWebsite(url,add=true){
  const w=document.getElementById("window-explorer"); if(!w)return;
  const input=w.querySelector("#address"),view=w.querySelector("#browserView");
  if(!/^https?:\/\//i.test(url)) url="https://"+url;
  input.value=url;
  if(add){browserHistory=browserHistory.slice(0,browserIndex+1);browserHistory.push(url);browserIndex++}
  if(url==="https://lesano.pp.ua"||url==="https://lesano.pp.ua/"){
    view.innerHTML=`<div class="portfolio-wrap"><iframe class="portfolio-frame" src="https://lesano.pp.ua" title="Lesano Portfolio"></iframe><div class="browser-external"><b>Portfolio</b><span>If this website blocks embedding, open it in a new window.</span><a class="button" href="https://lesano.pp.ua" target="_blank" rel="noopener">Open in new window</a></div></div>`;
    return;
  }
  view.innerHTML=`<div class="browser-loading">Loading <b>${escapeHtml(url)}</b>...</div><iframe class="portfolio-frame generic-frame" src="${escapeHtml(url)}" title="Website"></iframe><div class="browser-external"><span>If the website refuses to load here, use the button.</span><a class="button" href="${escapeHtml(url)}" target="_blank" rel="noopener">Open in new window</a></div>`;
}
function wireExplorer(){
  const w=document.getElementById("window-explorer");if(!w)return;
  const input=w.querySelector("#address");
  w.querySelector("[data-go]").onclick=()=>loadWebsite(input.value.trim()||"https://lesano.pp.ua");
  input.onkeydown=e=>{if(e.key==="Enter")loadWebsite(e.target.value.trim()||"https://lesano.pp.ua")};
  w.querySelector("[data-back]").onclick=()=>{if(browserIndex>0){browserIndex--;loadWebsite(browserHistory[browserIndex],false)}};
  w.querySelector("[data-forward]").onclick=()=>{if(browserIndex<browserHistory.length-1){browserIndex++;loadWebsite(browserHistory[browserIndex],false)}};
  w.querySelector("[data-reload]").onclick=()=>loadWebsite(browserHistory[browserIndex]||"https://lesano.pp.ua",false);
  w.querySelector("[data-home]").onclick=()=>loadWebsite("https://lesano.pp.ua");
  w.querySelectorAll("[data-url]").forEach(b=>b.onclick=()=>loadWebsite(b.dataset.url));
}
function initMusic(w){if(w.dataset.musicInit)return;w.dataset.musicInit="1";const audio=w.querySelector("#audio"),list=w.querySelector("#musicList"),title=w.querySelector("#musicTitle"),artist=w.querySelector("#musicArtist"),seek=w.querySelector("#musicSeek");let songs=[],idx=-1;fetch("assets/music/music.json").then(r=>r.json()).then(data=>{songs=data;list.innerHTML=songs.length?songs.map((s,i)=>`<div class="track" data-track="${i}"><span class="num">${i+1}</span><div class="track-info"><b>${escapeHtml(s.title)}</b><small>${escapeHtml(s.artist||"Unknown artist")}</small></div></div>`).join(""):`<p class="small">No songs yet. Add entries to assets/music/music.json.</p>`;list.querySelectorAll("[data-track]").forEach(x=>x.onclick=()=>load(i=Number(x.dataset.track),true))}).catch(()=>list.innerHTML=`<p class="small">Could not load music.json.</p>`);function load(i,play){if(!songs[i])return;idx=i;const s=songs[i];audio.src="assets/music/"+s.file;title.textContent=s.title;artist.textContent=s.artist||"Unknown artist";list.querySelectorAll(".track").forEach((x,n)=>x.classList.toggle("active",n===i));if(play)audio.play().catch(()=>{})}w.querySelector("[data-mplay]").onclick=()=>{if(idx<0&&songs.length)load(0,false);if(audio.paused)audio.play().catch(()=>{});else audio.pause()};w.querySelector("[data-mprev]").onclick=()=>load((idx-1+songs.length)%songs.length,true);w.querySelector("[data-mnext]").onclick=()=>load((idx+1)%songs.length,true);w.querySelector("[data-volume]").oninput=e=>audio.volume=e.target.value;audio.addEventListener("timeupdate",()=>{seek.value=audio.duration?(audio.currentTime/audio.duration)*100:0});seek.oninput=()=>{if(audio.duration)audio.currentTime=(seek.value/100)*audio.duration};audio.addEventListener("ended",()=>{if(songs.length)load((idx+1)%songs.length,true)})}

menu.hidden=true;menu.hidden=true;createIcons();openApp("profile");setTimeout(()=>{wireExplorer();},0);
window.addEventListener("popstate",()=>{const a=apps.find(x=>x.path===location.pathname);if(a)openApp(a.id)});
if(location.pathname!=="/"){const a=apps.find(x=>x.path===location.pathname);if(a)openApp(a.id)}

setTimeout(wireExplorer,20);
