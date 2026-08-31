// Global Lesano 95 easter eggs and system effects
(function(){
  let konami=[];
  const code=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  document.addEventListener("keydown", e=>{
    konami.push(e.key);
    if(konami.length>code.length) konami.shift();
    if(konami.join("|")===code.join("|")){
      konami=[];
      showEgg("🎮 KONAMI CODE", "You found a secret in Lesano 95.");
    }
    if(e.key==="Escape"){
      const bsod=document.getElementById("bsod");
      if(bsod) bsod.remove();
    }
  });

  let lesanoClicks=0;
  document.addEventListener("dblclick", e=>{
    const icon=e.target.closest(".desktop-icon");
    if(icon && icon.textContent.includes("Lesano.exe")){
      lesanoClicks++;
      if(lesanoClicks>=5){
        lesanoClicks=0;
        showEgg("🐆 You found me!", "The snow leopard was hiding in plain sight.");
      }
    }
  });

  function showEgg(title,msg){
    const old=document.getElementById("egg-window");
    if(old) old.remove();
    const w=document.createElement("div");
    w.id="egg-window";
    w.className="window open";
    w.style.cssText="display:block;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9999;width:360px";
    w.innerHTML=`<header class="titlebar"><span>${title}</span><button class="close">×</button></header><div class="window-body center"><h2>${msg}</h2><button class="button" id="egg-ok">OK</button></div>`;
    document.querySelector(".desktop").appendChild(w);
    const close=()=>w.remove();
    w.querySelector(".close").onclick=close;
    w.querySelector("#egg-ok").onclick=close;
  }

  window.triggerBSOD=function(){
    if(document.getElementById("bsod")) return;
    const b=document.createElement("div");
    b.id="bsod";
    b.className="bsod";
    b.innerHTML=`<div class="bsod-inner">
      <div class="sad">:(</div>
      <h1>LESANO 95</h1>
      <p>A problem has been detected and Lesano 95 has been shut down to prevent damage to your computer.</p>
      <p class="code">STOP: 0x00000095 (LESANO_OS_FAKE_ERROR)</p>
      <p>Press <b>ESC</b> to return to Lesano 95.</p>
      <button id="bsod-reboot">Reboot</button>
    </div>`;
    document.body.appendChild(b);
    document.getElementById("bsod-reboot").onclick=()=>b.remove();
  };

  // Secret Recycle Bin interaction.
  document.addEventListener("dblclick",e=>{
    const icon=e.target.closest(".desktop-icon");
    if(icon && icon.textContent.includes("Recycle Bin")){
      setTimeout(()=>{
        if(window.confirm("Empty Recycle Bin?\n\nThere is nothing in it anyway.")){
          showEgg("🗑️ Recycle Bin", "Nice try. It was already empty.");
        }
      },80);
    }
  });
})();
