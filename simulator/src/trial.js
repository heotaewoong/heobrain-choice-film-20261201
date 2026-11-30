// One synthetic, browser-local trial; all timestamps come from the same EEG sample clock.
import {RATE} from "./traces.js";
const labels={A:"거절",B:"도움 요청"};
export function makeTrial(B,engine,{now,update}) {
 const $=id=>document.getElementById(id);
 let phase="ready",onset=null,event=null,room=null,object=null,seen="";
 function cueScene(){
  const sc=new B.Scene(engine);sc.clearColor=new B.Color4(.058,.095,.10,1);
  const V=(x,y,z)=>new B.Vector3(x,y,z),color=B.Color3.FromHexString;
  const camera=new B.FreeCamera("cue observer",V(.18,1.43,-2.43),sc);camera.setTarget(V(.01,1.29,.15));camera.fov=.66;
  const hemi=new B.HemisphericLight("study room diffuse",V(.1,1,-.2),sc);hemi.intensity=.94;hemi.groundColor=color("#455358");
  const sun=new B.DirectionalLight("window diffuse",V(-.7,-.65,.27),sc);sun.diffuse=color("#ffe8c5");sun.intensity=.7;
  function material(n,h){const m=new B.StandardMaterial(n,sc);m.diffuseColor=color(h);m.specularColor=color("#7c8983");m.specularPower=93;return m;}
  const dark=material("anodized case","#202e31"),panel=material("slate finishing","#425755"),wood=material("oak trim","#966e45"),chalk=material("perforated ceramic","#b6b5a4"),black=material("recess","#161f21");
  function box(n,x,y,z,w,h,d,m){const g=B.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},sc);g.position.set(x,y,z);g.material=m;return g;}
  box("quiet wall",0,1.52,1.4,7,3.05,.14,panel);box("floor",0,-.05,-.1,7,.10,7,dark);box("side wall",-2.92,1.55,0,.15,3.1,4,chalk);
  for(let j=0;j<13;j++)box("acoustic timber",-2.35+j*.095,1.52,1.29,.027,3.0,.045,wood);
  box("station desk",0,.71,.22,3.51,.14,1.32,chalk);box("table trim",0,.62,.22,3.5,.05,1.27,wood);
  for(const x of [-1.32,1.32])box("desk support",x,.29,.18,.14,.57,.76,dark);
  box("display stand",0,.93,.26,.26,.29,.18,dark);box("screen bezel",0,1.43,.1,1.75,1.07,.099,dark);
  const dt=new B.DynamicTexture("virtual content cue",{width:1024,height:600},sc,false);const m=material("cue glass","#ffffff");m.diffuseTexture=dt;m.emissiveTexture=dt;m.emissiveColor=color("#ffffff");m.disableLighting=true;
  const screen=B.MeshBuilder.CreatePlane("virtual notification",{width:1.66,height:.973},sc);screen.position.set(0,1.43,.044);screen.material=m;
  const socket=box("switch bank",1.13,.812,-.11,.40,.095,.40,black);socket.rotation.y=-.2;
  return {sc,dt,camera};
 }
 function paintCue(active){
  if(!room)room=cueScene();const {dt}=room,c=dt.getContext();c.fillStyle="#142b31";c.fillRect(0,0,1024,600);
  const g=c.createLinearGradient(0,0,1024,600);g.addColorStop(0,"#254649");g.addColorStop(1,"#12272e");c.fillStyle=g;c.fillRect(0,0,1024,600);
  c.fillStyle="#c8b489";c.fillRect(54,61,74,6);c.fillStyle="#b8cec6";c.font='500 28px "Noto Sans CJK KR",sans-serif';c.fillText(active?"가상 알림":"VR 선택 과제",55,119);
  c.fillStyle="#f3f1e4";c.font='650 61px "Noto Sans CJK KR",sans-serif';c.fillText(active?"다음 영상을":"선택을 기록하는",55,254);c.fillText(active?"계속 볼까요?":"가상 실험실",55,342);
  c.fillStyle="#a7bdb6";c.font='400 28px "Noto Sans CJK KR",sans-serif';c.fillText(active?"아래에서 반응을 선택해 주세요.":"과제를 시작하면 가상의 단서가 나타납니다.",57,505);
  dt.update();
 }
 function start(){
  const a=Math.floor(now()*RATE);onset={sample:a,sec:a/RATE};event=null;phase="cue";seen="";sync();$("trialA").focus({preventScroll:true});update();
 }
 function choose(key){if(phase!=="cue"||!labels[key])return;
  const sample=Math.max(onset.sample,Math.floor(now()*RATE));
  event={key,text:labels[key],sample,sec:sample/RATE,latency:(sample-onset.sample)/RATE};phase="record";sync();$("retry").focus({preventScroll:true});update();
 }
 function sync(){
  const ready=phase==="ready", cue=phase==="cue",done=phase==="record";
  $("trialStart").hidden=!ready;$("trialA").hidden=$("trialB").hidden=!cue;$("retry").hidden=!done;
  $("trialResult").hidden=!done;
  $("trialTitle").textContent=ready?"VR 선택 과제":cue?"알림에 어떻게 반응할까요?":"선택이 파형에 기록됐습니다";
  $("trialHelp").textContent=ready?"가상의 알림에 한 번 반응하고, 그 순간을 합성 뇌파에서 확인하세요.":cue?"거절 또는 도움 요청을 선택하세요. 숫자 키 1과 2도 사용할 수 있습니다.":"세로선은 선택 시각을 나타냅니다. 두 값은 같은 256 Hz 시계를 사용합니다.";
  if(done){$("selected").textContent=event.text;$("timecode").textContent=event.sec.toFixed(3)+"초";$("dtime").textContent=event.latency.toFixed(3)+"초";$("sample").textContent="#"+event.sample;$("trialStatus").textContent=event.text+" 선택. 단서 제시 후 "+event.latency.toFixed(3)+"초, 샘플 "+event.sample+"에 기록했습니다.";}
  else{$("trialStatus").textContent=cue?"단서가 나타났습니다. 다음 영상을 계속 볼까요?":"";}
 }
 $("trialStart").onclick=start;$("retry").onclick=start;$("trialA").onclick=()=>choose("A");$("trialB").onclick=()=>choose("B");sync();
 return {get phase(){return phase},get event(){return event},get onset(){return onset},start,choose,sync,renderCue(){if(!room||seen!==phase){paintCue(phase==="cue");seen=phase;}room.sc.render();}};
}