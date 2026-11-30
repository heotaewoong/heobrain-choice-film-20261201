export const RATE=256;
export const choices={A:"잠시 멈추기",B:"도움 요청"};
export function record(sec,key){const sample=Math.max(0,Math.floor(sec*RATE));return {sample,sec:sample/RATE,key,text:choices[key]};}
export function wave(i,ch){const t=i/RATE,phi=ch*.89;
 const carrier=Math.sin(2*Math.PI*(9.7+.23*ch)*t+phi)*(5.8+2.7*Math.sin(t*1.62+phi));
 const slow=2.9*Math.sin(2*Math.PI*(2.45-.19*ch)*t+phi)+2.1*Math.sin(2*Math.PI*(.48+.08*ch)*t);
 return carrier+slow+1.45*Math.sin(2*Math.PI*(18.3+.6*ch)*t+1.2)+.85*Math.sin(2*Math.PI*28.1*t+phi*.82);}
export function paintSignal(ctx,w,h,sec,events,{frozen=false}={}){
 const n=Math.floor(sec*RATE), label=(txt,x,y,size,color="#dae3da",family='"Noto Sans CJK KR",sans-serif',weight=500)=>{ctx.font=weight+" "+size+"px "+family;ctx.fillStyle=color;ctx.fillText(txt,x,y)};
 ctx.fillStyle="#102026";ctx.fillRect(0,0,w,h);
 const zx=w/1280,zy=h/720;ctx.save();ctx.scale(zx,zy);
 ctx.fillStyle="#192d32";ctx.fillRect(0,0,1280,124);
 label("동시 기록",46,73,45,"#f6f3e5");label("합성 EEG · 4채널 · 256 Hz",48,110,22,"#bac7be");
 const clock=(n/RATE).toFixed(3).padStart(6,"0");
 label(clock+" s",937,75,53,"#efd19b","monospace",500);label(frozen?"선택 시각":"공통 시계",999,108,21,"#cad1c6");
 const x=98,y=190,pw=862,ph=374,windowN=RATE*4, start=n-windowN+(frozen?Math.round(.42*RATE):0);
 for(let k=0;k<=16;k++){const xx=x+k*pw/16;ctx.strokeStyle=k%4?"#23373c":"#3d5052";ctx.lineWidth=k%4?1:1.5;ctx.beginPath();ctx.moveTo(xx,y);ctx.lineTo(xx,y+ph);ctx.stroke();}
 for(let k=0;k<4;k++){const yy=y+53+k*84;label(["F3","F4","C3","C4"][k],35,yy+7,25,"#b8c6c1","monospace");ctx.strokeStyle="#304247";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+pw,yy);ctx.stroke();
 ctx.beginPath();ctx.lineWidth=2.7;ctx.strokeStyle=["#b6d7c4","#94c8c4","#ccbb93","#a9bccb"][k];
 for(let j=0;j<windowN;j++){const sample=start+j;if(frozen&&sample>n)break;const xx=x+pw*j/windowN,yy2=yy-(sample<0?0:wave(sample,k))*1.75;if(j===0)ctx.moveTo(xx,yy2);else ctx.lineTo(xx,yy2);}ctx.stroke();}
 for(const e of events){if(e.sample<start||e.sample>n)continue;const xx=x+pw*(e.sample-start)/windowN;
 ctx.strokeStyle=e.key==="A"?"#edb575":"#a0d9d0";ctx.lineWidth=2.7;ctx.beginPath();ctx.moveTo(xx,y-15);ctx.lineTo(xx,y+ph);ctx.stroke();ctx.fillStyle=ctx.strokeStyle;ctx.fillRect(xx-5,y-19,10,10);}
 label(frozen?"−3.58 s":"−4 s",x,599,19,"#a4b4ae","monospace");label(frozen?"+0.42 s":"현재",x+pw-55,599,19,"#a4b4ae");
 ctx.fillStyle="#1b3034";ctx.fillRect(985,157,275,454);ctx.fillStyle="#4d615f";ctx.fillRect(984,164,2,422);label("선택 기록",1009,196,25,"#f2ead9");
 const last=events.slice(-2).reverse();if(!last.length){label("선택 대기",1009,260,27,"#b8c8bc");}
 last.forEach((e,k)=>{const ey=260+128*k;label(e.text,1008,ey,33,e.key==="A"?"#f2c48d":"#b0dfd4");label(e.sec.toFixed(3)+" s",1010,ey+43,27,"#e5ebe1","monospace");label("#"+e.sample,1010,ey+70,19,"#acbab6","monospace");});
 ctx.fillStyle="#223338";ctx.fillRect(0,629,1280,91);label("연구용 시뮬레이션",45,682,25,"#d6dfd3");label("동일한 시계에서 선택과 파형을 기록합니다.",718,682,22,"#c2cec8");
 ctx.restore();}