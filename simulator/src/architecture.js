// Original architectural set. All dimensions in metres.
export function architecture(B,scene) {
 const V=(x,y,z)=>new B.Vector3(x,y,z), C=B.Color3.FromHexString;
 const groups=new Map(), Bld=B.MeshBuilder;
 function mat(name,hex,opts={}){const m=new B.StandardMaterial(name,scene);m.diffuseColor=C(hex);m.specularColor=C(opts.spec||"#6c7677");m.specularPower=opts.power||74;m.ambientColor=C("#282f31");
 if(opts.emit)m.emissiveColor=C(opts.emit);if(opts.alpha){m.alpha=opts.alpha;m.backFaceCulling=false;m.needDepthPrePass=true;}
 return m;}
 const finish={stone:mat("brushed chalk ceramic","#b4b4a6",{spec:"#5c625c"}),floor:mat("dark cast terrazzo","#354346",{spec:"#758d8f",power:91}),rail:mat("anodized bronze","#986942",{spec:"#fee3b1",power:95}),metal:mat("gunmetal gray","#394447",{spec:"#b7c1bc",power:96}),navy:mat("graphite instrument","#17272d",{spec:"#b1c0bc",power:110}),shadow:mat("recess","#152227",{spec:"#40535a"}),seam:mat("expansion joint","#253033"),sage:mat("deep-green enamel","#344d4a",{spec:"#b5ccc5"}),glass:mat("low iron optical glass","#8dbabb",{alpha:.095,spec:"#dfefe7",power:120}),window:mat("diffuse daylight","#aebfbd",{emit:"#647e7f"}),white:mat("linear ceiling lamp","#e9e7d5",{emit:"#f6f2e1"}),amber:mat("amber status","#e7ad6e",{emit:"#ca8b48"}),phosphor:mat("tracking teal","#6daa9e",{emit:"#72a89b"})};
 let seed=17712;function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
 function grain(m,scale){const dt=new B.DynamicTexture(m.name+" finish",{width:128,height:128},scene,false);const c=dt.getContext();const im=c.createImageData(128,128);for(let i=0;i<im.data.length;i+=4){const v=225+random()*30;im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=255;}c.putImageData(im,0,0);dt.update();dt.uScale=scale;dt.vScale=scale;m.diffuseTexture=dt;}
 grain(finish.floor,7);grain(finish.stone,4);grain(finish.rail,4);
 function add(m,mesh){mesh.material=m;if(!groups.has(m))groups.set(m,[]);groups.get(m).push(mesh);return mesh;}
 function box(n,x,y,z,w,h,d,m,angle=0){const k=Bld.CreateBox(n,{width:w,height:h,depth:d},scene);k.position.set(x,y,z);k.rotation.y=angle;return add(m,k);}
 function cyl(n,x,y,z,diam,h,m,nseg=32){const k=Bld.CreateCylinder(n,{height:h,diameter:diam,tessellation:nseg},scene);k.position.set(x,y,z);return add(m,k);}
 function tor(n,x,y,z,diam,gauge,m,tilt=0){const k=Bld.CreateTorus(n,{diameter:diam,thickness:gauge,tessellation:64},scene);k.position.set(x,y,z);k.rotation.x=tilt;return add(m,k);}
 function post(a,b,r,m){const d=b.subtract(a);const k=Bld.CreateCylinder("round rail",{height:d.length(),diameter:2*r,tessellation:12},scene);
 k.position=a.add(b).scale(.5);k.rotationQuaternion=B.Quaternion.FromUnitVectorsToRef(B.Axis.Y,d.normalize(),new B.Quaternion());return add(m,k);}
 function label(name,txt,x,y,z,w,h,{bg="#203033",fg="#e9e9db",sub="",font="sans-serif"}={}){const dt=new B.DynamicTexture(name+" printing",{width:1024,height:256},scene,false);const c=dt.getContext();c.fillStyle=bg;c.fillRect(0,0,1024,256);c.fillStyle=fg;c.font="550 79px "+font;c.fillText(txt,38,sub?126:159);if(sub){c.font="36px "+font;c.fillStyle="#becdc1";c.fillText(sub,40,202)}dt.update();
 const m=mat(name+" enamel","#ffffff",{spec:"#363e3c"});m.diffuseTexture=dt;m.emissiveColor=C("#606769");
 const p=Bld.CreatePlane(name,{width:w,height:h,sideOrientation:B.Mesh.DOUBLESIDE},scene);p.position.set(x,y,z);p.material=m;return p;}
 box("polished floor",0,-.13,1,20,.25,32,finish.floor);
 for(let x=-9;x<=9;x+=2)box("floor inlay",x,.002,1,.014,.006,32,finish.seam);
 for(let z=-14;z<17;z+=2)box("floor joint",0,.003,z,20,.006,.014,finish.seam);
 box("painted roof",0,5.65,1,20,.27,32,finish.stone);
 box("rear shell",0,2.75,14.9,20,5.5,.25,finish.stone);
 box("left facade",-9.6,2.7,1,.22,5.4,32,finish.stone);
 box("window projection",9.58,2.8,0,.22,5.3,32,finish.window);
 for(let z=-13;z<15;z+=2.32){
  box("daylight mullion",9.15,2.75,z,.3,5.45,.105,finish.rail);
  for(let y=.6;y<5.2;y+=.59)box("external louvre",9.39,y,z+.98,.31,.082,2.12,finish.stone);
 }
 for(let z=-12;z<=14;z+=3.15){
  box("structure portal",0,5.33,z,19.8,.44,.18,finish.metal);
  box("northern columns",-8.94,2.65,z,.33,5.3,.35,finish.metal);
  box("gallery light",-.2,5.05,z,10.5,.07,.11,finish.white);
 }
 for(const x of [-7.6,-5.1,-2.5,2.5,5.1,7.6])box("roof acoustic rail",x,5.45,.0,.065,.13,30.3,finish.sage);
 for(const z of [-7.2,-.1,7.0]){
  for(const side of [-1,1]){
   const x=side*6.2;
   box("isolation table",x,1.04,z,4.0,.17,2.12,finish.stone);
   box("bronze edge",x,.925,z,4.02,.055,2.14,finish.rail);
   for(const dx of [-1.54,1.54])for(const dz of [-.79,.79])box("isolation foot",x+dx,.44,z+dz,.18,.86,.18,finish.metal);
   box("cabinet",x-.46,.46,z,2.17,.87,1.73,finish.sage);
   for(let i=0;i<3;i++){box("flush drawer",x-.46,.23+.25*i,z-.877,1.96,.19,.035,finish.metal);box("pull",x-.46,.27+.25*i,z-.911,.47,.027,.032,finish.rail);}
   // Two rails, an optical carriage and detector cabinet on each instrument bench.
   for(const dx of [-.38,.38])box("optical bench rail",x+dx,1.18,z,.043,.085,1.51,finish.metal);
   box("camera base",x,1.25,z+.30,1.06,.12,.74,finish.metal);
   box("spectrometer",x,1.53,z+.30,.88,.48,.68,finish.stone);
   for(let k=0;k<6;k++)box("vent",x-.29+k*.113,1.55,z-.055,.035,.22,.01,finish.shadow);
   const rr=cyl("lens housing",x+.75,1.52,z-.12,.37,.36,finish.metal);rr.rotation.x=Math.PI/2;
   tor("lens collar",x+.75,1.52,z-.32,.31,.049,finish.rail,Math.PI/2);
   for(let k=0;k<4;k++){cyl("sample",x-1.26+.17*k,1.235,z-.45,.105,.28,finish.glass,12);cyl("sample cap",x-1.26+.17*k,1.393,z-.45,.116,.038,finish.metal,16);}
  }
 }
 // A real optical inspection carriage in the near foreground provides scale and a parallax reveal.
 const fx=-3.89,fz=-4.77;
 box("portable metrology deck",fx,.96,fz,1.56,.14,1.45,finish.metal);
 for(const dx of [-.62,.62])for(const dz of [-.52,.52]){box("carriage foot",fx+dx,.47,fz+dz,.11,.92,.12,finish.metal);cyl("damping pad",fx+dx,.045,fz+dz,.22,.08,finish.shadow);}
 box("optical granite",fx,1.08,fz,1.36,.12,1.27,finish.sage);
 for(const xx of [-.24,.24])box("steel linear rail",fx+xx,1.18,fz,.052,.075,1.14,finish.rail);
 box("optical stage base",fx,1.28,fz+.03,.73,.21,.63,finish.metal);
 box("industrial scope upright",fx-.19,1.64,fz+.25,.20,.72,.25,finish.stone);
 const lensBar=cyl("optical housing",fx-.01,1.93,fz+.04,.365,.70,finish.navy);lensBar.rotation.x=Math.PI/2;
 for(let j=0;j<5;j++)tor("focus barrel machining",fx-.01,1.93,fz-.31+j*.058,.357,.012,finish.rail,Math.PI/2);
 const en=cyl("optical glass",fx-.01,1.93,fz-.322,.26,.026,finish.sage);en.rotation.x=Math.PI/2;
 tor("field stop",fx-.01,1.93,fz-.345,.233,.026,finish.metal,Math.PI/2);
 const dial=cyl("stage fine adjustment",fx+.43,1.32,fz-.13,.23,.16,finish.rail);dial.rotation.z=Math.PI/2;
 for(let j=0;j<6;j++)box("etched ruling",fx-.53+j*.064,1.147,fz-.38,.009,.009,.115,finish.rail);
 // Inset rear panels and a service door introduce distinct working sections beyond the exhibit.
 box("rear service bay",-7.1,1.65,14.57,2.7,3.30,.13,finish.metal);
 box("service door",-7.1,1.65,14.48,2.42,3.08,.09,finish.sage);
 box("inspection light",-7.1,3.32,14.42,2.16,.06,.07,finish.white);
 box("door pull",-6.28,1.38,14.39,.055,.45,.084,finish.rail);
 for(let j=0;j<8;j++)box("wall acoustic fluting",2.9+j*.19,2.63,14.4,.052,4.47,.095,finish.metal);
 // Optical partition and instrument-room frames; the gallery aisle remains open.
 for(let z=-6;z<11;z+=3.6){
  const x=-3.85;box("glass partition",x,2.15,z,.036,3.77,3.28,finish.glass);
  box("bronze glass shoe",x,.22,z,.13,.23,3.35,finish.rail);
  box("glass upright",x,2.12,z-1.7,.105,4.1,.11,finish.metal);
  box("hand rail",x,1.06,z,.14,.063,3.4,finish.rail);
 }
 for(let z=-12;z<14;z+=1.8){box("guidance strip",-2.5,.009,z,.025,.01,1.52,finish.rail);}
 // A physical optical tracking column contains an original trajectory point cloud.
 const ox=-.45,oz=6.65;
 cyl("tracking plinth",ox,.18,oz,2.34,.34,finish.metal,80);
 cyl("stone turntable",ox,.42,oz,2.10,.20,finish.stone,80);
 cyl("recessed field",ox,.55,oz,1.79,.053,finish.shadow,80);
 tor("precision lip",ox,.56,oz,1.92,.046,finish.rail);
 for(const a of [-.95,.98,2.2]){const x=ox+1.01*Math.cos(a),z=oz+1.01*Math.sin(a);post(V(x,.58,z),V(x,3.01,z),.029,finish.rail);}
 tor("top crown",ox,3.03,oz,2.02,.065,finish.metal);
 cyl("optical enclosure",ox,1.79,oz,2.0,2.46,finish.glass,64);
 label("tracking exhibit","TRAJECTORY FIELD",ox,.40,oz-1.065,1.41,.27,{bg:"#263438"});
 // Further architectural destination, a built-in projection wall and physical studio identity.
 box("rear panel",-2.42,3.28,14.67,6.45,2.54,.15,finish.sage);
 label("institute brand","HeoBrain",-2.63,3.49,14.57,5.80,1.26,{bg:"#334b47",sub:"RESEARCH INSTITUTE",fg:"#eeeee2"});
 for(let k=0;k<3;k++)box("back wall recess",5.3+k*.65,2.65,14.5,.32,4.6,.13,finish.rail);
 // Dedicated scientific acquisition console in the same geometry, facing the aisle.
 const sx=3.65,sz=5.10,sy=2.05;
 box("instrument desk",sx,.88,sz-.13,4.72,.18,1.4,finish.stone);
 for(const dx of [-1.75,1.75])box("console foot",sx+dx,.44,sz-.1,.25,.86,.92,finish.metal);
 for(const dx of [-.82,.82])box("monitor stem",sx+dx,1.27,sz+.18,.13,.66,.15,finish.rail);
 box("display case",sx,sy,sz,3.88,2.23,.23,finish.shadow);
 box("display edge",sx,sy,sz-.116,3.79,2.14,.016,finish.rail);
 box("input slab",sx+1.03,1.015,sz-.53,1.24,.085,.47,finish.navy);
 for(let i=0;i<5;i++)box("encoder slot",sx+.59+i*.15,1.066,sz-.53,.073,.012,.24,finish.rail);
 for(const dx of [-1.14,-.64]){cyl("choice button",sx+dx,1.017,sz-.58,.28,.085,finish.metal);cyl("lit rim",sx+dx,1.064,sz-.58,.205,.022,dx<-.9?finish.amber:finish.phosphor);}
 for(const [m,list] of groups){const combined=B.Mesh.MergeMeshes(list,true,true,undefined,false,true);if(combined){combined.name=m.name;combined.freezeWorldMatrix();combined.isPickable=false;}}
 const spatial=[],colors=[];const pal=[C("#e3ac6e"),C("#bed1c2"),C("#78b2a8")];
 for(let j=0;j<1800;j++){const t=random()*Math.PI*2,k=j%3;const rad=.56+.18*Math.sin(t*3+k*1.4)+.13*(random()-.5);
 spatial.push(ox+rad*Math.cos(t),1.65+.57*Math.sin(t*1.0+k*.52)+(random()-.5)*.23,oz+rad*Math.sin(t));const c=pal[k];colors.push(c.r,c.g,c.b,.84);}
 const cloud=new B.Mesh("volumetric track points",scene),vd=new B.VertexData();vd.positions=spatial;vd.colors=colors;vd.indices=Array.from({length:spatial.length/3},(_,i)=>i);vd.applyToMesh(cloud);
 const cm=mat("illuminated coordinates","#ffffff",{emit:"#e3e4da"});cm.pointsCloud=true;cm.pointSize=2.9;cm.disableLighting=true;cloud.material=cm;cloud.hasVertexAlpha=false;
 for(let k=0;k<3;k++){
  const pts=[];for(let i=0;i<=96;i++){const u=i/96*Math.PI*2,rr=.71+.11*Math.sin(u*3+k);pts.push(V(ox+rr*Math.cos(u),1.62+.61*Math.sin(u*1.0+k*.52),oz+rr*Math.sin(u)));}
  const path=Bld.CreateTube("choice path",{path:pts,radius:.010,tessellation:6},scene);path.material=k===0?finish.amber:finish.phosphor;
 }
 const screenTexture=new B.DynamicTexture("Live 256 Hz acquisition",{width:1280,height:720},scene,false);
 const screenMat=mat("emissive monitor","#ffffff");screenMat.diffuseTexture=screenTexture;screenMat.emissiveTexture=screenTexture;screenMat.emissiveColor=C("#ffffff");screenMat.disableLighting=true;screenMat.backFaceCulling=false;
 const screen=Bld.CreatePlane("live EEG display",{width:3.72,height:2.095,sideOrientation:B.Mesh.DOUBLESIDE},scene);
 screen.position.set(sx,sy,sz-.134);screen.material=screenMat;
 const controls={};
 for(const [id,dx,col] of [["A",-1.14,"#f2a94e"],["B",-.64,"#7bd8c8"]]){
  const glow=Bld.CreateTorus("active response "+id,{diameter:.25,thickness:.026,tessellation:32},scene);
  glow.position.set(sx+dx,1.079,sz-.58);const light=mat("response "+id,col,{emit:col});glow.material=light;controls[id]=glow;
 }
 return {screenTexture,cloud,controls};}