/* GX hidden easter eggs — deliberately undisclosed, lightweight, and optional. */
(function(){
 "use strict";
 const found=new Set();
 let logoClicks=0,versionClicks=0,clockClicks=0,arcadeClicks=0,logoTimer=0,versionTimer=0,clockTimer=0,arcadeTimer=0,typed="";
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
 function count(which,max,delay,key,message){
  const state=which==="logo"?{get:()=>logoClicks,set:v=>logoClicks=v,t:()=>logoTimer,st:v=>logoTimer=v}:which==="version"?{get:()=>versionClicks,set:v=>versionClicks=v,t:()=>versionTimer,st:v=>versionTimer=v}:which==="clock"?{get:()=>clockClicks,set:v=>clockClicks=v,t:()=>clockTimer,st:v=>clockTimer=v}:{get:()=>arcadeClicks,set:v=>arcadeClicks=v,t:()=>arcadeTimer,st:v=>arcadeTimer=v};
  state.set(state.get()+1);clearTimeout(state.t());state.st(setTimeout(()=>state.set(0),delay));
  if(state.get()>=max){state.set(0);reveal(key,message)}
 }
 document.addEventListener("click",e=>{
  if(e.target.closest(".brand-name,.brand-icon"))count("logo",7,6500,"logo","LOGANO WAS HERE");
  if(e.target.closest("#gxVersion"))count("version",12,9000,"version","YOU FOUND THE VERSION VAULT");
  if(e.target.closest("#gx8Clock"))count("clock",6,5000,"clock","TIME IS A FLAT ROOFTOP");
  if(e.target.closest("#gxArcadeLaunch"))count("arcade",9,8000,"arcade","THE ARCADE KNOWS YOUR NAME");
 });
 document.addEventListener("keydown",e=>{
  const tag=(e.target&&e.target.tagName||"").toLowerCase();
  if(tag==="input"||tag==="textarea"||e.target?.isContentEditable)return;
  if(e.key.length!==1||!/[a-z]/i.test(e.key))return;
  typed=(typed+e.key.toLowerCase()).slice(-6);
  if(typed==="logano"){typed="";reveal("sequence","THE LOGANO PROTOCOL IS REAL")}
 });
 window.gxRevealSecret=(key,message)=>reveal(String(key),String(message));
})();