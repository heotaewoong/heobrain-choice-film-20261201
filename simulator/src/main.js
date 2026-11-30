import {makeTrial} from "./trial.js";
import {architecture} from "./architecture.js";
import {RATE,choices,record,paintSignal} from "./traces.js";
const B=window.BABYLON,params=new URLSearchParams(location.search),film=params.has("film");
if(film)document.body.classList.add("film");
const el=id=>document.getElementById(id),canvas=el("world");
const started=performance.now(),reduced=matchMedia("(prefers-reduced-motion: reduce)");
let trial=null,previousReduced=reduced.matches;
function syncMotion(){const value=reduced.matches;if(value!==previousReduced&&value){paused=true;el('pause').textContent='이동 계속하기';el('pause').setAttribute('aria-pressed','true');}previousReduced=value;}
let engine,scene,cam,world,mode="campus",clock=0,campusTime=0,paused=reduced.matches,events=[],lastPerf=performance.now(),lastTex=-100;
const V=(x,y,z)=>new B.Vector3(x,y,z),C=B.Color3.FromHexString;
function setMode(name){mode=name;document.body.classList.toggle("trial-mode",name==="trial");el("trialTab").setAttribute("aria-pressed",String(name==="trial"));el("trial").hidden=name!=="trial";el("controls").hidden=name==="trial";el("campusTab").setAttribute("aria-pressed",String(name==="campus"));el("signalTab").setAttribute("aria-pressed",String(name==="signal"));
 el("heading").textContent=name==="campus"?"연구 공간":"선택을 기록해 보세요";el("hint").textContent=name==="campus"?"광학 장비와 선택 궤적이 전시된 연구실을 지나갑니다.":"두 반응 중 하나를 누르면 합성 EEG와 같은 256Hz 시계에 기록됩니다.";
 el("pause").hidden=name!=="campus";el("pause").textContent=paused?"이동 계속하기":"이동 잠시 멈추기";el("pause").setAttribute("aria-pressed",String(paused));el("decisionA").hidden=el("decisionB").hidden=name!=="signal";lastTex=-100;}
function respond(key){if(mode!=="signal"||!choices[key])return;
 clock=(performance.now()-started)/1000;const e=record(clock,key);events.push(e);if(events.length>64)events.shift();
 el("eventlog").textContent=e.text+" · "+e.sec.toFixed(3)+"초 · 샘플 "+e.sample;lastTex=-100;return e;}
function cameraAt(t,shot){
 if(shot==="signal"){const u=Math.min(1,t/8),e=u*u*(3-2*u);
  cam.position.set(2.98+.51*e,2.16+.015*e,.47+.68*e);cam.setTarget(V(3.64,2.02,4.97));cam.fov=.67-.035*e;if(!film){const aspect=engine.getRenderWidth()/engine.getRenderHeight();cam.fov=2*Math.atan(Math.tan(cam.fov/2)*Math.max(1,1.74/aspect));}
 }else{const u=Math.max(0,Math.min(1,t/9)),e=u*u*(3-2*u);
  cam.position.set(-2.67+1.18*u,2.08+.13*Math.sin(u*Math.PI),-7.95+9.55*u);
  cam.setTarget(V(.52+.38*e,1.76+.22*e,6.21+1.1*e));cam.fov=.77-.06*e;
 }}
function draw(t,shot,exact=false){
 if(shot==="trial"&&trial){
   if(trial.phase!=="record"){trial.renderCue();return;}
   cameraAt(8,"signal");const e=trial.event,tt=e.sec;
   if(lastTex!==tt){paintSignal(world.screenTexture.getContext(),1280,720,tt,[e],{frozen:true});world.screenTexture.update();lastTex=tt;}
   for(const [id,ring] of Object.entries(world.controls))ring.setEnabled(id===e.key);
   scene.render();return;
 }
 cameraAt(t,shot);const tt=exact?4+t:clock;
 const recorded=exact?[record(6.375,"A"),record(9.50,"B")].filter(e=>e.sec<=tt):events;
 if(shot==="signal"||Math.abs(tt-lastTex)>.22){const c=world.screenTexture.getContext();paintSignal(c,1280,720,tt,recorded);world.screenTexture.update();lastTex=tt;}
 for(const [id,ring] of Object.entries(world.controls)){const e=recorded.filter(x=>x.key===id).at(-1);const flash=e?Math.max(0,1-(tt-e.sec)/.83):0;ring.setEnabled(flash>0);ring.scaling.setAll(1+.22*flash);}
 scene.render();}
async function boot(){
 if(!B||!B.Engine.isSupported())throw new Error("WebGL이 지원되는 브라우저에서 연구 공간을 열어 주세요.");
 engine=new B.Engine(canvas,true,{preserveDrawingBuffer:true,stencil:true,alpha:false,powerPreference:"high-performance"},false);
 engine.setHardwareScalingLevel(1);scene=new B.Scene(engine);
 scene.clearColor=new B.Color4(.17,.22,.23,1);scene.ambientColor=C("#494c49");
 scene.imageProcessingConfiguration.contrast=1.12;scene.imageProcessingConfiguration.exposure=.98;
 scene.imageProcessingConfiguration.vignetteEnabled=true;scene.imageProcessingConfiguration.vignetteWeight=1.0;
 scene.imageProcessingConfiguration.vignetteStretch=.15;scene.imageProcessingConfiguration.vignetteColor=new B.Color4(.015,.026,.03,.20);
 const hemi=new B.HemisphericLight("diffuse ceiling",V(.04,1,.13),scene);hemi.diffuse=C("#edead9");hemi.groundColor=C("#687a7d");hemi.intensity=.74;
 const key=new B.DirectionalLight("east clerestory",V(-.75,-.71,.29),scene);key.position=V(8.4,5.03,-4);key.diffuse=C("#ffedce");key.intensity=1.02;
 const rim=new B.PointLight("field reflection",V(-2.0,3.26,5.1),scene);rim.diffuse=C("#cad8c6");rim.intensity=2.85;rim.range=8.9;
 const bounce=new B.PointLight("entrance bounce",V(-5.1,2.85,-5),scene);bounce.diffuse=C("#e5bb89");bounce.intensity=3.4;bounce.range=9.1;
 cam=new B.FreeCamera("dolly",V(0,2,-6),scene);cam.minZ=.08;cam.maxZ=80;scene.activeCamera=cam;
 world=architecture(B,scene);
 const shadow=new B.ShadowGenerator(1024,key);shadow.usePercentageCloserFiltering=true;shadow.filteringQuality=B.ShadowGenerator.QUALITY_LOW;shadow.darkness=.32;shadow.bias=.0012;shadow.normalBias=.024;
 for(const m of scene.meshes){if(m.material&&!m.material.name.includes("glass")&&!m.material.name.includes("daylight")&&!m.material.name.includes("ceiling lamp")&&!m.material.disableLighting){shadow.addShadowCaster(m);m.receiveShadows=true;}}
 shadow.getShadowMap().refreshRate=B.RenderTargetTexture.REFRESHRATE_RENDER_ONCE;
 if(!film)trial=makeTrial(B,engine,{now:()=>Math.max(0,(performance.now()-started)/1000),update:()=>{lastTex=-100;}});
 setMode(film?(params.get("shot")==="signal"?"signal":"campus"):(params.get("view")==="signal"?"signal":params.get("view")==="campus"?"campus":"trial"));engine.resize();
 draw(0,"campus",true);await scene.whenReadyAsync();draw(0,mode,film);
 window.institute={version:B.Engine.Version,webgl:engine.webGLVersion,getState:()=>({mode,clock,reducedMotion:reduced.matches,trial:trial?{phase:trial.phase,onset:trial.onset,event:trial.event}:null,events:events.map(x=>({...x})),meshes:scene.meshes.length}),respond,setMode,
 frame:(t,shot)=>{draw(t,shot,true);return canvas.toDataURL("image/jpeg",.94);}};
 if(!film)engine.runRenderLoop(()=>{syncMotion();const now=performance.now(),dt=Math.min((now-lastPerf)/1000,.2);lastPerf=now;clock=(now-started)/1000;if(!paused)campusTime+=dt;
 const tm=mode==="campus"?(reduced.matches&&paused?4.5:4.5-4.5*Math.cos(campusTime*.13)):(reduced.matches?8:Math.min(8,clock));draw(tm,mode);});
 window.addEventListener("resize",()=>engine.resize());document.body.dataset.ready="true";
}
el("trialTab").onclick=()=>setMode("trial");
el("campusTab").onclick=()=>setMode("campus");el("signalTab").onclick=()=>setMode("signal");el("decisionA").onclick=()=>respond("A");el("decisionB").onclick=()=>respond("B");
el("pause").onclick=()=>{paused=!paused;el("pause").textContent=paused?"이동 계속하기":"이동 잠시 멈추기";el("pause").setAttribute("aria-pressed",String(paused));};
reduced.addEventListener("change",syncMotion);
window.addEventListener("keydown",e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;if(e.key==="1"||e.key==="2"){const k=e.key==="1"?"A":"B";if(mode==="signal"){e.preventDefault();respond(k);}else if(mode==="trial"&&trial?.phase==="cue"){e.preventDefault();trial.choose(k);}}});
boot().catch(e=>{el("failure").hidden=false;el("failure").textContent="연구 공간을 열지 못했습니다. "+e.message;document.body.dataset.error=e.message;console.error(e);});