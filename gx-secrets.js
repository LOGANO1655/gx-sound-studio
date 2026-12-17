/* GX hidden easter eggs — lightweight, subtle, and never block normal controls. */
(function(){
 "use strict";
 const found=new Set();
 const counts={logo:0,version:0,clock:0,arcade:0,brandSub:0,arcadeTitle:0,date:0};
 const timers={};
 let typed="";
 function reveal(key,message){
  if(found.has(key))return;
  found.add(key);
  let toast=document.getElementById("gxSecretToast");
  if(!toast){
   toast=document.createElement("div");toast.id="gxSecretToast";
   toast.style.cssText="position:fixed;left:50%;bottom:26px;transform:translate(-50%,18px);z-index:1000000;max-width:calc(100vw - 28px);padding:13px 20px;border:1px solid #e8b94f;border-radius:14px;background:linear-gradient(145deg,#2c210e,#100d08);color:#ffe6a0;font:800 12px/1.45 system-ui,sans-serif;letter-spacing:1.2px;text-align:center;box-shadow:0 12px 42px #000c,0 0 24px #e8b94f33;opacity:0;transition:opacity .22s ease,transform .22s ease;pointer-events:none";
   document.body.appendChild(toast);
  }
  toast.textContent="✦ SECRET FOUND · "+message;
  toast.style.opacity="1";toast.style.transform="translate(-50%,0)";
  clearTimeout(toast._gxHide);
  toast._gxHide=setTimeout(()=>{toast.style.opacity="0";toast.style.transform="translate(-50%,18px)"},3200);
 }
 function count(id,max,delay,key,message){
  counts[id]=(counts[id]||0)+1;clearTimeout(timers[id]);
  timers[id]=setTimeout(()=>counts[id]=0,delay);
  if(counts[id]>=max){counts[id]=0;reveal(key,message)}
 }
 document.addEventListener("click",e=>{
  if(e.target.closest(".brand-name,.brand-icon"))count("logo",7,6500,"logo","LOGANO WAS HERE");
  if(e.target.closest("#gxVersion"))count("version",12,9000,"version","YOU FOUND THE VERSION VAULT");
  if(e.target.closest("#gx8Clock"))count("clock",6,5000,"clock","TIME IS A FLAT ROOFTOP");
  if(e.target.closest("#gxArcadeLaunch"))count("arcade",9,8000,"arcade","THE ARCADE KNOWS YOUR NAME");
  if(e.target.closest(".brand-sub"))count("brandSub",5,5000,"brand-sub","THE FINE PRINT ISN'T SO FINE");
  if(e.target.closest("#gx8Date"))count("date",8,6500,"date","CALENDAR OF QUESTIONABLE EVENTS");
  if(e.target.closest("#gxArcade .gxahead h1,#gxArcade .gx-home-hero"))count("arcadeTitle",6,6000,"arcade-title","WELCOME TO THE SECRET LEVEL");
 });
 document.addEventListener("keydown",e=>{
  const tag=(e.target&&e.target.tagName||"").toLowerCase();
  if(tag==="input"||tag==="textarea"||e.target?.isContentEditable)return;
  if(e.key.length!==1||!/[a-z]/i.test(e.key))return;
  typed=(typed+e.key.toLowerCase()).slice(-10);
  if(typed.endsWith("logano")){typed="";reveal("sequence-logano","THE LOGANO PROTOCOL IS REAL")}
  if(typed.endsWith("orion")){typed="";reveal("sequence-orion","ORION LEFT A NOTE")}
 });
 document.addEventListener("keydown",e=>{
  if(e.key!=="Enter")return;
  const q=document.getElementById("searchInput");
  if(q&&q.value.trim().toLowerCase()==="the golden toaster")reveal("search-toaster","THE TOASTER HAS BEEN EXPECTING YOU");
  if(q&&q.value.trim().toLowerCase()==="where is logano")reveal("search-logano","LOCATION: LEGENDARY");
 });
 let logoHold;
 document.addEventListener("pointerdown",e=>{
  if(e.target.closest(".brand-name,.brand-icon"))logoHold=setTimeout(()=>reveal("logo-hold","THE GOLDEN BRAND SEAL"),2600);
 });
 document.addEventListener("pointerup",()=>clearTimeout(logoHold));
 document.addEventListener("pointercancel",()=>clearTimeout(logoHold));
 window.gxRevealSecret=(key,message)=>reveal(String(key),String(message));
})();