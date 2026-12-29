import * as THREE from 'three';

/**
 * Aura+ opening: the star folds into the logo, and the logo opens into the film.
 * The geometry is traced from the real logo, so keep the point lists as they are.
 * @param {HTMLElement} track the tall section that contains the sticky stage
 * @returns {() => void} clean-up
 */
export function mountOpening(track) {
const $=s=>track.querySelector(s), stage=$('#stage'), tags=[...track.querySelectorAll('.tag')], film=$('#herofilm'), hero=$('#hero'), glass=$('#c');
const off=new AbortController(), on=(t,f,o={})=>addEventListener(t,f,{...o,signal:off.signal});
let raf=0, auto=0, watch=null, touched=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=x=>Math.min(1,Math.max(0,x)), lerp=(a,b,t)=>a+(b-a)*t;
const span=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
let gl;const plain=()=>{track.classList.add('plain');film.play&&film.play().catch(()=>{})};
if(calm)plain();else try{gl=new THREE.WebGLRenderer({canvas:glass,antialias:true,alpha:true})}catch(e){plain()}
if(gl){
gl.setClearColor(0x000000,1);
gl.outputEncoding=THREE.sRGBEncoding;
gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;
const lin=h=>new THREE.Color(h).convertSRGBToLinear(), CYAN=lin('#0acafa');
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,1,.1,300), rig=new THREE.Group();
scene.add(rig);

// Studio reflections: a dark room with a few bright softboxes
{const room=new THREE.Scene();
 const box=(x,y,z,w,h,v)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(v,v,v),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);room.add(m)};
 room.add(new THREE.Mesh(new THREE.SphereGeometry(20,16,12),new THREE.MeshBasicMaterial({color:0x15181c,side:1})));
 box(0,9,3,12,5,5);box(-9,2,5,3,10,3);box(9,1,4,2,10,4);box(0,-8,6,10,2,1.2);box(0,3,12,6,2,1.5);
 scene.environment=new THREE.PMREMGenerator(gl).fromScene(room,.03).texture}
const key=new THREE.DirectionalLight(0xffffff,1.5);key.position.set(-3,6,9);key.castShadow=true;
key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.radius=5;
Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:22});
scene.add(key,new THREE.AmbientLight(0xffffff,.22));

// ---- Geometry. Logo points are traced from the real logo artwork (pixels) ----
const px=a=>a.map(([x,y])=>[(x-800.5)/100,(325-y)/100]), D=.5;
const R=3.05,O=1.15,S=.658,r=R*S,o=O*S;   // star: outer tip, outer joint, inner scale
// point order for every arm: outer end, outer tip, outer end, inner end, inner tip, inner end
const star={
 top:[[-O,O],[0,R],[O,O],[o,o],[0,r],[-o,o]],
 bottom:[[-O,-O],[0,-R],[O,-O],[o,-o],[0,-r],[-o,-o]],
 left:[[-O,O],[-R,0],[-O,-O],[-o,-o],[-r,0],[-o,o]],
 right:[[O,O],[R,0],[O,-O],[o,-o],[r,0],[o,o]]};
const logo={
 top:px([[683,283],[800.5,461],[918,283],[918,189],[800.5,368],[683,189]]),
 bottom:px([[658,394],[800.5,189],[943,394],[897.5,448],[800.5,283],[703.5,448]]),
 left:px([[683,189],[498,448],[703.5,448],[658,394],[606,394],[683,283]]),
 right:px([[918,189],[1103,448],[897.5,448],[943,394],[995,394],[918,283]])};
const HT=.89,HB=-.96,H0=(O+o)/2;          // fold lines
const mirror=(pts,h)=>pts.map(([x,y])=>[x,2*h-y]);
const unfolded={top:mirror(logo.top,HT),bottom:mirror(logo.bottom,HB)};

const gap={value:0},wipe={value:-9},lit={value:1};
function arm(color,cut){
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(22*18),3));
 const m=new THREE.MeshStandardMaterial({metalness:.35,roughness:.3,side:THREE.DoubleSide});
 m.onBeforeCompile=s=>{s.uniforms.gap=gap;s.uniforms.wipe=wipe;s.uniforms.lit=lit;s.uniforms.cyan={value:CYAN};
  s.vertexShader='varying vec2 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position.xy;');
  s.fragmentShader='varying vec2 vP;uniform float gap,wipe,lit;uniform vec3 cyan;\n'+s.fragmentShader.replace('#include <color_fragment>','float q=wipe-vP.x-vP.y*.35;diffuseColor.rgb=mix(diffuseColor.rgb,cyan*lit,smoothstep(-.12,.12,q));').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vec3(.55,.9,1.)*exp(-q*q*22.)*step(-3.9,wipe)*step(wipe,3.9);').replace('void main() {','void main() {'+(cut?'\nfloat e=abs(vP.x)-(vP.y+1.36)*.6601;if(gap>.001&&e>-.02&&e<.395*gap)discard;':''))};
 m.customProgramCacheKey=()=>cut?'cut':'plain';
 const mesh=new THREE.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;rig.add(mesh);
 return{mesh,m,base:lin(color)}}
const arms={top:arm('#ffc400'),bottom:arm('#12b8aa',true),left:arm('#7436f0'),right:arm('#ff3b3b')};

function inset(p,b){                       // mitred inset used for the bevel
 const n=p.length;let A=0;for(let i=0;i<n;i++){const a=p[i],c=p[(i+1)%n];A+=a[0]*c[1]-c[0]*a[1]}
 const s=Math.sign(A),N=p.map((a,i)=>{const c=p[(i+1)%n],x=c[0]-a[0],y=c[1]-a[1],l=Math.hypot(x,y)||1;return[-y/l*s,x/l*s]});
 return p.map((a,i)=>{const u=N[(i+n-1)%n],v=N[i],k=Math.max(.3,1+u[0]*v[0]+u[1]*v[1]);return[a[0]+(u[0]+v[0])/k*b,a[1]+(u[1]+v[1])/k*b]})}
function build(a,pts,place,bev){
 const P=a.mesh.geometry.attributes.position,q=inset(pts,bev),h=D/2;
 const rings=[[q,-h],[pts,-h+bev],[pts,h-bev],[q,h]].map(([l,z])=>l.map(([x,y])=>place(x,y,z)));
 let i=0;const quad=(A,B,C,E)=>{for(const v of[A,B,C,A,C,E])P.setXYZ(i++,v[0],v[1],v[2])};
 for(const g of[rings[0],rings[3]]){quad(g[0],g[1],g[4],g[5]);quad(g[1],g[2],g[3],g[4])}
 for(let k=0;k<3;k++)for(let j=0;j<6;j++){const n=(j+1)%6;quad(rings[k][j],rings[k][n],rings[k+1][n],rings[k+1][j])}
 P.needsUpdate=true;a.mesh.geometry.computeVertexNormals()}
const mix=(A,B,t)=>A.map((a,i)=>{const k=typeof t==='number'?t:t[i];return[lerp(a[0],B[i][0],k),lerp(a[1],B[i][1],k)]});
const fold=(t,h,zh,flat)=>{const c=Math.cos(Math.PI*t),s=Math.sin(Math.PI*t);return(x,y,z)=>{const u=y-h,w=z-zh;return[x,h+u*c-w*s,(zh+u*s+w*c)*flat]}};

// ---- Aura: outlines of the current shape radiating outward ----
const sil={star:[[0,R],[O,O],[R,0],[O,-O],[0,-R],[-O,-O],[-R,0],[-O,O]],
 logo:px([[498,448],[683,189],[742,276],[800.5,189],[859,276],[918,189],[1103,448],[897,448],[874,411],[833,411],[800.5,461],[768,411],[727,411],[703,448]])};
const pad=l=>Array.from({length:14},(_,i)=>new THREE.Vector2(...l[Math.min(i,l.length-1)]));
const padS=pad(sil.star),padL=pad(sil.logo);
const U={pts:{value:padS},t:{value:0},amt:{value:1},cy:{value:0},reach:{value:1}};
const aura=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;uniform vec2 pts[14];uniform float t,amt,cy,reach;
 float sd(vec2 q){float d=1e9,s=1.;vec2 b=pts[13];for(int i=0;i<14;i++){vec2 a=pts[i];vec2 e=b-a,w=q-a;float l=dot(e,e);
  if(l>1e-6){vec2 k=w-e*clamp(dot(w,e)/l,0.,1.);d=min(d,dot(k,k));bvec3 c=bvec3(q.y>=a.y,q.y<b.y,e.x*w.y>e.y*w.x);if(all(c)||all(not(c)))s=-s;}b=a;}return s*sqrt(d);}
 void main(){float raw=sd(p),d=max(raw,0.);float f=fract(d*1.15-t);float w=fwidth(d)*1.6;
  float line=smoothstep(.0,.05+w,f)*smoothstep(.16+w*2.,.06,f);
  float a=exp(-d*1.7)*.42+line*exp(-d*.62)*.75*smoothstep(reach,reach-1.6,d);a*=smoothstep(-.12,0.,raw);
  vec2 n=normalize(p+1e-4);float T=max(n.y,0.),B=max(-n.y,0.),L=max(-n.x,0.),Q=max(n.x,0.);T*=T;B*=B;L*=L;Q*=Q;
  vec3 c4=T*vec3(1.,.77,0.)+B*vec3(.07,.72,.67)+L*vec3(.45,.21,.94)+Q*vec3(1.,.23,.23);
  gl_FragColor=vec4(mix(c4,vec3(.039,.792,.98),cy)*a*amt,1.);}`,extensions:{derivatives:true}}));
aura.renderOrder=-1;rig.add(aura);

// ---- The logo becomes a window: the film shows through it, then fills the screen ----
const win=new THREE.Scene(), flatCam=new THREE.Camera(), logoPts=px([[498,448],[683,189],[742,276],[800.5,189],[859,276],[918,189],[1103,448],[897.5,448],[874,411],[912,350],[943,394],[995,394],[918,283],[800.5,461],[683,283],[606,394],[658,394],[688,350],[727,411],[703.5,448]]), holePts=px([[800.5,283],[773,325],[800.5,368],[828,325]]);
const V={a:{value:logoPts.map(p=>new THREE.Vector2(...p))},h:{value:holePts.map(p=>new THREE.Vector2(...p))},half:{value:new THREE.Vector2()},s:{value:1},e:{value:0},k:{value:0}};
win.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:V,blending:THREE.NoBlending,depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 n;void main(){n=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 n;uniform vec2 a[20];uniform vec2 h[4];uniform vec2 half;uniform float s,e,k;
 float dist=1e9,side=1.;
 void edge(vec2 q,vec2 A,vec2 B){vec2 d=B-A,w=q-A;vec2 c=w-d*clamp(dot(w,d)/dot(d,d),0.,1.);dist=min(dist,dot(c,c));bvec3 t=bvec3(q.y>=A.y,q.y<B.y,d.x*w.y>d.y*w.x);if(all(t)||all(not(t)))side=-side;}
 void main(){vec2 c=vec2(0.,-.9),p=n*half;vec2 q=c+(p-c*(1.-e))/s;
  vec2 b=a[19];for(int i=0;i<20;i++){edge(q,a[i],b);b=a[i];}b=h[3];for(int i=0;i<4;i++){edge(q,h[i],b);b=h[i];}
  float D=side*sqrt(dist)*s,w=2.*half.y/PXH;float in_=smoothstep(w*.6,-w*.6,D);
  float rim=exp(-max(D,0.)*2.2)*.4*(1.-in_)*smoothstep(0.,.6,k)*(1.-smoothstep(.5,1.,e));
  vec3 blue=vec3(.039,.792,.98);gl_FragColor=vec4(blue*((1.-k)*in_+rim),mix(1.,1.-k,in_));}`.replace(/\bhalf\b/g,'hv').replace('PXH','pxh').replace('uniform float s,e,k;','uniform float s,e,k,pxh;')})));
win.children[0].frustumCulled=false;win.children[0].material.uniforms.hv=V.half;V.pxh=win.children[0].material.uniforms.pxh={value:800};
let W=0,H=0,need=1;
const size=()=>{W=stage.clientWidth;H=stage.clientHeight;gl.setPixelRatio(Math.min(devicePixelRatio||1,W<700?1.75:2));gl.setSize(W,H,false);cam.aspect=W/H;V.pxh.value=H*gl.getPixelRatio()};
watch=new ResizeObserver(size);watch.observe(stage);size();
const read=()=>clamp(scrollY/Math.max(1,track.offsetHeight-innerHeight));
let pos=read(),mx=0,my=0,tx=0,ty=0,time=0,last=0;
on('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}});
const v=new THREE.Vector3(), tips=[[0,R+.18,0],[R,-.42,0],[0,-R-.18,0],[-R,-.42,0]];

function frame(ms){
 raf=requestAnimationFrame(frame);
 const dt=Math.min(.05,(ms-last)/1000||0);last=ms;
 if(read()>=.999){done=true;armed=false}
 pos+=(read()-pos)*(calm?1:1-Math.exp(-dt*9));if(scrollY>track.offsetHeight){if(!film.paused)film.pause();return}
 const P=clamp(pos/.58)*.86, k0=span(pos,.60,.66), zoom=clamp((pos-.66)/.2), shown=span(pos,.84,.92);  // scroll 0..1 -> star to flat logo
 if(!calm)time+=dt;
 if(!touched&&time>1.2){touched=true;start()}
 if(armed&&!held&&performance.now()>wait){armed=false;start()}
 mx+=(tx-mx)*.06;my+=(ty-my)*.06;
 const a=span(P,.12,.38),b=span(P,.38,.64),flat=span(P,.66,.82);
 const thin=lerp(1,.02,flat),bev=lerp(.055,.0005,flat);
 build(arms.top,mix(star.top,unfolded.top,a),fold(a,lerp(H0,HT,a),D/2,thin),bev);
 build(arms.bottom,mix(star.bottom,unfolded.bottom,b),fold(b,lerp(-H0,HB,b),-D/2,thin),bev);
 const m=(a+b)/2,side=[a,m,b,b,m,a],still=(x,y,z)=>[x,y,z*thin];
 build(arms.left,mix(star.left,logo.left,side),still,bev);build(arms.right,mix(star.right,logo.right,side),still,bev);
 gap.value=flat;
 wipe.value=lerp(-4,4,clamp((P-.62)/.13));key.intensity=1.5*(1-span(P,.74,.82));
 const glow=span(P,.74,.82);lit.value=1-glow;
 for(const k in arms){const s=arms[k];s.m.color.copy(s.base).multiplyScalar(1-glow);s.m.emissive.copy(CYAN).multiplyScalar(glow);s.m.envMapIntensity=1-glow;s.m.metalness=.35*(1-glow);s.m.roughness=lerp(.3,1,glow)}
 // orientation and dolly-zoom to a flat, exact front view
 const k=1-flat,turn=span(P,.05,.3);
 rig.rotation.y=k*(lerp(-.28,-.62,turn)+b*.98+Math.sin(time*.5)*.09+mx*.5);
 rig.rotation.x=k*(lerp(.16,.34,turn)-b*.16+Math.cos(time*.4)*.05+my*.35);
 rig.rotation.z=k*Math.sin(time*.33)*.03;
 const shape=span(P,.3,.66), needW=7.3, needH=lerp(10.8,6.2,shape);
 const half=Math.max(needH/2,needW/2/cam.aspect);
 cam.fov=lerp(32,5,flat);const dist=half/Math.tan(cam.fov*Math.PI/360);
 cam.position.set(0,0,dist);cam.near=Math.max(.1,dist-20);cam.far=dist+40;cam.updateProjectionMatrix();
 rig.position.y=.08*(1-shape);
 // aura
 const early=1-span(P,.08,.22),late=span(P,.77,.82)*(1-span(P,.83,.859));
 U.pts.value=P<.5?padS:padL;U.amt.value=P<.5?early*.8:late;U.cy.value=P<.5?0:1;U.reach.value=P<.5?3.4:0;U.t.value=time*.32+P*3;
 aura.position.z=lerp(-1.1,-.05,flat);aura.visible=U.amt.value>.002;
 if(pos>.48){if(film.paused)film.play().catch(()=>{})}else if(!film.paused)film.pause();
 film.style.opacity=pos>.5?1:0;
 if(zoom>=1)glass.style.visibility='hidden';else{glass.style.visibility='';
  if(pos>.58){const e=zoom*zoom*(3-2*zoom);V.half.value.set(half*cam.aspect,half);V.e.value=e;V.s.value=Math.exp(Math.log(70)*e);V.k.value=k0;gl.setClearColor(0,0);gl.render(win,flatCam);gl.setClearColor(0,1)}
  else gl.render(scene,cam)}
 hero.style.opacity=shown;hero.style.transform=`translateY(${(1-shown)*30}px)`;hero.style.visibility=shown>.01?'visible':'hidden';
 // skill names follow the star's points, then fade as it folds
 rig.updateMatrixWorld();
 tips.forEach((t,i)=>{v.set(...t).applyMatrix4(rig.matrixWorld).project(cam);const e=tags[i],w=e.offsetWidth,x=Math.min(W-w-12,Math.max(12,(v.x+1)/2*W-w/2));
  e.style.transform=`translate(${x}px,${(1-v.y)/2*H-(i===0?26:0)}px)`;e.style.opacity=1-span(P,.07,.13)});
}
// The opening scrolls the page by itself shortly after load. Any touch, wheel, click or key hands control back.
// After scrolling down it carries on from there once the visitor pauses. Scrolling up, a click or a key keeps it stopped.
// Once the opening has been passed it never starts again.
// Someone who lands further down the page, or on a #section link, is left where they are.
touched=!!location.hash||read()>.01;
let armed=false,held=false,done=false,wait=0,ly=0;
const rest=()=>{wait=performance.now()+1500};
const stop=()=>{touched=true;armed=false;if(auto){cancelAnimationFrame(auto);auto=0}};
const start=()=>{
 const max=()=>track.offsetHeight-innerHeight;let at=read(),prev=performance.now();
 const go=n=>{at=clamp(at+Math.min(100,Math.max(0,n-prev))/14000);prev=n;scrollTo(0,at*max());auto=at<1?requestAnimationFrame(go):0};auto=requestAnimationFrame(go)};
const scrolled=down=>{stop();armed=down&&!done;rest()};
on('wheel',e=>{if(e.deltaY)scrolled(e.deltaY>0&&!e.ctrlKey)},{passive:true});
on('touchstart',e=>{held=true;ly=e.touches[0].clientY},{passive:true});
on('touchmove',e=>{const y=e.touches[0].clientY;if(Math.abs(y-ly)>3){scrolled(y<ly&&e.touches.length===1);ly=y}},{passive:true});
for(const t of['touchend','touchcancel'])on(t,e=>{held=e.touches.length>0;rest()},{passive:true});
on('scroll',()=>{if(armed)rest()},{passive:true});
on('pointerdown',stop);
on('keydown',stop);
raf=requestAnimationFrame(frame);
}
return () => { off.abort(); cancelAnimationFrame(raf); cancelAnimationFrame(auto); watch?.disconnect(); if (gl) gl.dispose(); };
}
