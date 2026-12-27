import * as T from './three.js';
import {modelKit} from './models.js';
import {effects} from './effects.js';
import {inks,shapes,roster} from './shift.js';
import {vec,sub,add,center,clamp,clear,cameraRig,unit,mag} from './space.js';

const smooth=n=>{n=clamp(n,0,1);return n*n*(3-2*n);};
const mix=(a,b,t)=>add(a,sub(b,a),t);
const v=p=>new T.Vector3(p.x,p.y,p.z);
const paint=i=>i===3?'#e1e6ff':inks[i];
const dark='#091530';
const full=Math.PI*2;

function overlay(ctx,camera,w,h,s,contrast) {
  ctx.clearRect(0,0,w,h);
  if(!['wave','boss'].includes(s.phase)) return;
  const projected=p=>v(p).project(camera);
  const x=w*.5,y=h*s.camera.reticle;
  const warnings=[], target=s.aim.actor;
  for(const f of [...s.files,...(s.boss?[s.boss]:[]),...s.reservations]) {
    const point=f.boss?vec(0,4.35,-6.8):add(f.pos,vec(0,(f.h||1.05)+.42));
    const pt=projected(point);
    const px=(pt.x+1)*w*.5,py=(1-pt.y)*h*.5;
    const attack=f.boss?s.warning:f.attack??(f.at?{at:f.at,ticks:60}:null);
    const visible=pt.z<1 && Math.abs(pt.x)<.96 && py>20 && py<h-15;
    if(!visible && attack) {
      const back=pt.z>1?-1:1;
      const theta=Math.atan2(-pt.y*back,pt.x*back);
      warnings.push({theta,attack,ink:f.ink});
    }
    if(!visible || (!attack && !clear(camera.position,point))) continue;
    const active=f===target||f.flash>s.tick, r=active?17:13;
    ctx.save();ctx.translate(px,py);
    ctx.fillStyle=dark;
    ctx.beginPath();ctx.roundRect(-r*1.42,-r,2.84*r,r*1.75,8);ctx.fill();
    ctx.lineWidth=active||contrast?2.7:1.3;
    ctx.strokeStyle=attack?'#ff645a':active?'white':paint(f.ink);ctx.stroke();
    ctx.fillStyle=paint(f.ink);ctx.font='900 '+r+'px Arial';
    ctx.fillText('CMYK'[f.ink]+' '+shapes[f.ink],0,-1);
    if(f.hp && !f.boss) ctx.fillRect(-r*1.2,r+1,2.4*r*f.hp/roster[f.ink].hp,3);
    if(attack) {ctx.fillStyle='#ff5943';ctx.fillRect(-r*1.2,r+6,2.4*r*clamp((attack.at-s.tick)/attack.ticks,0,1),4);}
    ctx.restore();
  }
  for(const {theta,attack,ink} of warnings.sort((a,b)=>a.attack.at-b.attack.at).slice(0,3)) {
    const dx=Math.cos(theta),dy=Math.sin(theta),len=Math.min((x-32)/Math.abs(dx),(h*.5-72)/Math.abs(dy));
    ctx.save();ctx.translate(x+len*dx,h*.5+len*dy);
    ctx.rotate(theta);ctx.fillStyle='#ff4a47';ctx.beginPath();ctx.moveTo(24,0);ctx.lineTo(9,19);ctx.lineTo(9,-19);ctx.fill();
    ctx.rotate(-theta);
    ctx.fillStyle=dark;ctx.beginPath();ctx.arc(0,0,16,0,full);ctx.fill();
    ctx.fillStyle=paint(ink);ctx.font='bold 14px Arial';ctx.fillText('CMYK'[ink]+shapes[ink],0,0);
    ctx.fillRect(-14,15,28*clamp((attack.at-s.tick)/attack.ticks,0,1),3);ctx.restore();
  }
  ctx.save();ctx.translate(x,y);
  ctx.shadowColor=dark;ctx.shadowBlur=3;
  ctx.fillStyle=s.aim.blocked?'#ff6552':'white';ctx.font='bold 15px Arial';
  ctx.fillText(s.aim.blocked?'⊘':shapes[s.hero.ink],0,0);
  for(let i=0;i<8;i++) {
    ctx.strokeStyle=i<s.burst?paint(s.hero.ink):'#faffffaf';
    ctx.lineWidth=i<s.burst?4:1.5;
    ctx.beginPath();ctx.arc(0,0,19,.09,.68);ctx.stroke();
    if(i%2===0) ctx.fillRect(8,-1,7,2);
    ctx.rotate(full/8);
  }
  if(target) {
    ctx.strokeStyle=paint(target.ink);ctx.lineWidth=target.ink===s.hero.ink?3:1;
    ctx.beginPath();ctx.arc(0,0,24,0,full);ctx.stroke();
  }
  ctx.restore();
}

export function display(canvas,hud,logo,touch) {
  const context=canvas.getContext('webgl2',{alpha:false,antialias:!touch,powerPreference:'high-performance'});
  if(!context) throw new Error('webgl2');
  const renderer=new T.WebGLRenderer({canvas,context,antialias:!touch});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.08,70);
  scene.background=new T.Color(0x142648);
  scene.fog=new T.Fog(0x142549,12,39);
  const kit=modelKit(), fx=effects(scene,kit), clock=kit.workshop(scene,logo);
  const hero=kit.designer(scene), ctx=hud.getContext('2d');
  const pool=[[],[],[],[]],boss=kit.monster(scene,1,true);
  const cards=[kit.approval(scene,'APPROVED'),kit.approval(scene,'معتمد')];
  const heroMaterials=new Map();
  hero.root.traverse(child=>{
    if(!child.isMesh||child.material.transparent)return;
    if(!heroMaterials.has(child.material))heroMaterials.set(child.material,kit.keep(child.material.clone()));
    child.material=heroMaterials.get(child.material);
  });
  const key=new T.DirectionalLight(0xffedcf,2.22);
  key.position.set(-4,10,4);
  scene.add(key,new T.HemisphereLight(0xfff5ee,0x90adff,1.72));
  for(const [c,x] of [[0x00ceff,-1],[0xff308b,1]]) {
    const rim=new T.PointLight(c,59,12);
    rim.position.set(4*x,3,-2); scene.add(rim);
  }
  const lamp=new T.PointLight(0x26deff,0,3);
  scene.add(lamp);
  let width,height,ratio,low,quality,drop=0,stable=0,slow=0,elapsed=0;
  let samples=[],stride=0,damageAt=-100;
  function resize(settings) {
    quality=settings.quality;
    low=quality==='low'||(quality==='auto'&&touch);
    const w=canvas.clientWidth,h=canvas.clientHeight;
    const next=Math.max(low?.75:1,Math.min(devicePixelRatio,low?1:1.5)-drop*.1);
    if(!w||!h||(w===width&&h===height&&next===ratio)) return;
    width=w;height=h;ratio=next;
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
    camera.aspect=w/h;
    const density=Math.min(devicePixelRatio,2);
    hud.width=w*density;hud.height=h*density;
    ctx.setTransform(density,0,0,density,0,0);
    ctx.textAlign='center';ctx.textBaseline='middle';
  }
  function sample(ms) {
    if(quality!=='auto'||ms<=0) return;
    samples.push(ms);elapsed+=ms;
    if(elapsed<2000)return;
    const poor=samples.sort((a,b)=>a-b)[Math.floor(samples.length*.9)]>(low?40:20);
    stable=poor?0:stable+1;slow=poor?slow+1:0;
    if(slow>=2) drop=Math.min(low?3:5,drop+1);
    if(stable>=5){drop=Math.max(0,drop-1);stable=0;}
    samples=[];elapsed=0;
  }
  function draw(s,now,settings,ready,ar,ended) {
    if(quality!==settings.quality) drop=0;
    resize(settings);
    const h=s.hero,portrait=camera.aspect<1, intro=!ready&&s.phase==='intro', enter=s.phase==='entrance';
    const win=s.phase==='won',lost=s.phase==='lost', calm=settings.reducedMotion;
    const time=calm&&ready?0:now, bob=Math.sin(time*3);
    const cam=s.camera||cameraRig(h,portrait);
    let eye=cam.pos, look=add(eye,cam.forward), fov=cam.fov;
    clock.rotation.z=win?0:.105;
    const counts=[0,0,0,0];
    function file(ink) {
      const i=counts[ink]++;
      if(!pool[ink][i]) pool[ink][i]=kit.monster(scene,ink);
      const model=pool[ink][i];model.root.visible=true;return model;
    }
    for(const group of pool) for(const model of group) model.root.visible=false;
    const opacity=ready?1:clamp((cam.distance-.38)/.42,0,1);
    hero.root.visible=opacity>0;
    for(const mat of heroMaterials.values()){
      mat.transparent=opacity<1;mat.opacity=opacity;
    }
    const dash=h.dashEnd>s.tick, recoil=clamp((h.fireAt-s.tick)/7,0,1);
    const run=clamp((h.speed||0)/6,0,1);
    if(h.prev && !dash) stride+=mag(sub(h.pos,h.prev))*2.6;
    hero.root.position.copy(h.pos);
    hero.root.rotation.y=Math.PI-h.yaw;
    hero.hips.position.y=.72+(dash?-.23:run*.052*Math.abs(Math.sin(stride)));
    hero.spine.rotation.x=(dash?.85:run*.16)+(lost?.57:0)+(!calm&&now-damageAt<.22?-.26:0);
    hero.head.rotation.x=-h.pitch*.7+(lost?.7:0);
    hero.head.rotation.y=win?Math.sin(ended*2)*.73:0;
    hero.legs.forEach((leg,i)=>leg.rotation.x=(dash?.88:Math.sin(stride)*run*.64)*(i?1:-1));
    hero.arms.forEach((a,i)=>a.rotation.x=lost?1.23:-h.pitch-(calm?0:.13*recoil)+(i?.13:0));
    hero.arms[1].rotation.y=-1.13;
    hero.drum.rotation.z+=(-h.ink*Math.PI/2-hero.drum.rotation.z)*.4;
    hero.gun.position.z=.28-recoil*.07;
    hero.marker.material=hero.nozzle.material=kit.material(inks[h.ink],true);
    lamp.position.copy(cam.muzzle);lamp.color.set(inks[h.ink]);lamp.intensity=calm||low?0:recoil*3;
    if(ready) {
      const sign=ar?-1:1, mid=portrait?0:sign*camera.aspect*.575;
      eye=vec(0,1.28,portrait?5.98:4.82);look=vec(0,portrait?-.065:1.04,0);fov=portrait?49:36;
      hero.root.position.set(mid,0,1.02);
      hero.root.rotation.y=portrait?-.14:ar?.1:-.32;
      hero.head.rotation.y=portrait?.13:sign*.24;
      hero.arms[0].rotation.x=-.09+bob*.036;
      hero.hips.position.y=.72+.019*bob;
      const side=portrait?1.03:Math.min(1.34,camera.aspect*.76);
      for(const i of [0,1]) {
        const f=file(i);
        f.root.position.set(mid+sign*(i?side:-side),i?.38-.12*bob:.02+.08*(1+bob),i?-.49:.26);
        f.root.rotation.set(0,(i?-.56:.5)*sign,(i?-.27:.23)*sign+.04*bob);
        f.fold.visible=!(f.plane.visible=!!i&&ar);
        if(f.plane.visible) {
          f.root.position.set(mid-(portrait?.99:1.09),1.69+.055*bob,-.47);
          f.root.rotation.set(.32,.48,.25+.07*bob);
          f.plane.scale.setScalar(.75);
          f.shadow.visible=false;
        }
        f.fold.position.y=.79;
        f.arms[0].rotation.z=-1.68+bob*.2;f.arms[1].rotation.z=.93;
      }
    }
    cards.forEach((card,i)=>{
      card.visible=intro && i===Number(ar) && s.local<45;
      if(card.visible) {
        const drift=smooth(s.local/45);
        card.position.y=4.28-drift*1.8;
        card.rotation.z=-.13+.44*drift;
        card.scale.setScalar(portrait?.67:1);
      }
    });
    if(intro) {
      const pan=smooth((s.local-48)/34),back=calm?Number(s.local>=182):smooth((s.local-149)/91);
      const start=vec(3.66,4.27,-6.77),tray=vec(.32,1.64,-5.86);
      eye=mix(mix(start,tray,pan),eye,back);
      look=mix(mix(vec(3.66,4.3,-9.3),vec(0,1.46,-8.54),pan),add(cam.pos,cam.forward,15),back);
      const f=file(0),pop=smooth((s.local-70)/31);
      f.root.visible=s.local>65&&s.local<207;
      f.root.position.set(0,0,-8.32);f.root.rotation.set(0,0,.09*bob);
      f.fold.position.y=.86+pop*.62;
      f.fold.scale.y=Math.max(.025,pop);
      f.brows.forEach((b,i)=>b.rotation.z=(i?1:-1)*(.68*smooth((s.local-79)/18)-.32));
      f.arms[0].rotation.z=-pop*1.6;
      hero.arms[0].rotation.x=(1-back)*1.1;
    }
    boss.root.visible=!!s.boss;
    if(s.boss) {
      const f=s.boss,arrival=enter?smooth(s.local/79):1;
      boss.root.position.set(0,0,f.pos.z);
      boss.root.rotation.y=Math.atan2(h.pos.x,h.pos.z-f.pos.z);
      boss.fold.position.y=2.6+.092*bob-(win?2.34*smooth(ended):0);
      boss.fold.scale.setScalar(Math.max(.015,arrival*(win?1-.89*smooth(ended):1)));
      if(f.flash>s.tick) boss.fold.scale.y*=.91;
      boss.brows.forEach((b,i)=>b.rotation.z=(i?1:-1)*(win?-.51:s.warning?.53:.33));
      boss.arms.forEach((arm,i)=>arm.rotation.z=(i?1:-1)*(s.warning?1.47:.47)+.125*bob);
      boss.dots.forEach((dot,i)=>{
        dot.position.y=-.49+(i<=s.seal?.16*Math.sin(time*9-i*1.7):0);
        dot.material=kit.material(i<=s.seal?paint(f.ink):0xfff6df,true);
      });
      if(enter) {
        const out=calm?Number(s.local>150):smooth((s.local-117)/63);
        eye=mix(vec(0,2.3,portrait?.6:-1.46),eye,out);
        look=mix(f.pos,add(cam.pos,cam.forward,16),out);
      }
    }
    for(const f of s.files) {
      const m=file(f.ink),u=time*13+f.id,walk=f.state==='approach',wind=f.state==='windup';
      m.root.position.copy(f.pos);
      m.root.rotation.set(0,Math.atan2(f.heading.x,f.heading.z),0);
      m.fold.visible=!(m.plane.visible=f.state==='lunge');
      m.shadow.visible=true;m.plane.scale.setScalar(1);
      m.plane.position.y=.56;
      m.corner.rotation.y=.21+.19*Math.sin(u*.6);
      m.brows.forEach((b,i)=>b.rotation.z=(i?1:-1)*(f.state==='stun'?-.46:wind?.59:.36));
      m.fold.position.y=m.h*.48+.325+(walk?.087*Math.abs(Math.sin(u)):0);
      m.fold.rotation.set(f.bent?.49:wind?-.27:walk?.12:0,0,f.state==='stun'?.48:walk?.082*Math.sin(u):0);
      m.fold.scale.y=f.flash>s.tick?.79:wind?.93:1;
      m.fold.scale.x=f.flash>s.tick?1.17:1;
      m.arms.forEach((arm,i)=>arm.rotation.z=(i?1:-1)*(wind?2.22:.41+.25*Math.sin(u)));
      m.feet.forEach((foot,i)=>foot.rotation.x=walk?(i?1:-1)*.73*Math.sin(u):0);
    }
    camera.position.copy(eye);
    camera.lookAt(v(look));camera.fov=fov;camera.updateProjectionMatrix();
    fx.draw(s,now,low,settings.highContrast);
    renderer.render(scene,camera);
    overlay(ctx,camera,width,height,s,settings.highContrast);
  }
  return {draw,sample,event(e,t){fx.event(e,t);if(e.type==='hurt')damageAt=t;},
    reset(){fx.clear();damageAt=-100;stride=0;},
    dispose(){kit.dispose();renderer.dispose();renderer.forceContextLoss();}};
}
