import * as T from './three.js';
import {inks} from './shift.js';
import {flat,unit,vec,add,rad,clamp} from './space.js';

const white='#fff9e8',danger='#ff4158';
const color=i=>i===3?'#bbc7ec':inks[i];
const turn=(v,t)=>vec(v.x*Math.cos(t)-v.z*Math.sin(t),0,v.x*Math.sin(t)+v.z*Math.cos(t));

// Keep critical effects in separate batches. The debris budget never limits bullets or warnings.
export function effects(scene,kit) {
  const {keep}=kit, tmp=new T.Object3D(), tint=new T.Color();
  const batches=[],chips=[],stains=[],ripples=[];
  function batch(geo,n,alpha=1) {
    const mat=keep(new T.MeshBasicMaterial({side:T.DoubleSide,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1}));
    const b=new T.InstancedMesh(keep(geo),mat,n);
    b.frustumCulled=false;
    b.count=0;
    keep(b);scene.add(b);batches.push(b);
    return (p,c,x,y,z,a=0,beta=0,gamma=0)=>{
      const i=b.count++;
      tmp.position.copy(p);tmp.scale.set(x,y,z);tmp.rotation.set(a,beta,gamma,'YXZ');
      tmp.updateMatrix();
      b.setMatrixAt(i,tmp.matrix);
      b.setColorAt(i,tint.set(c));
    };
  }
  const ring=batch(new T.RingGeometry(.925,1,56),64,.92);
  const fill=batch(new T.CircleGeometry(1,48),32,.24);
  const cone=batch(new T.CircleGeometry(1,36,40*rad,100*rad),4,.56);
  const lane=batch(new T.BoxGeometry(),32,.36);
  const stripe=batch(new T.BoxGeometry(),240);
  const beads=batch(new T.SphereGeometry(1,12,7),128);
  const debris=batch(new T.BoxGeometry(),360);
  function circle(p,r,c,t) {
    const floor=vec(p.x,.024,p.z);
    fill(floor,c,r,r,1,-Math.PI/2);
    ring(floor,c,r,r,1,-Math.PI/2);
    ring(add(floor,vec(0,.004)),white,r*t,r*t,1,-Math.PI/2);
  }
  function warning(a,tick,contrast) {
    const t=clamp((a.at-tick)/a.ticks,0,1);
    const p=vec(a.start.x,.032,a.start.z), d=unit(flat(a.dir)), k=a.kind;
    const c=contrast?'#ffef55':danger;
    if(k===3) return circle(p,3.1,c,t);
    if(k==='pin') {
      for(const x of [-3,0,3]) circle(add(a.goal,vec(x)),1.8,c,t);
      return;
    }
    if(k===0) {
      const yaw=Math.atan2(-d.x,-d.z);
      cone(p,c,1.9,1.9,1,-Math.PI/2,yaw);
      cone(add(p,vec(0,.005)),white,1.9*t,1.9*t,1,-Math.PI/2,yaw);
      return;
    }
    for(const theta of k==='dots'?[-12,0,12]:[0]) {
      const f=turn(d,theta*rad), yaw=Math.atan2(f.x,f.z);
      const len=k===1?8:k==='voice'?18:25;
      const w=k==='voice'?2.4:k===1?.98:.34;
      lane(add(p,f,len*.5),c,w,.015,len,0,yaw);
      stripe(add(p,f,len*t),white,w,.045,.08,0,yaw);
      for(let m=0;m<len;m+=.68) {
        if(k==='voice') {
          const amp=m>len*(1-t)?.14:.65+Math.abs(Math.sin(m*5+tick*.2))*1.55;
          stripe(add(p,f,m),white,amp,.045,.18,0,yaw);
        } else if(k===1) stripe(add(p,f,m),white,.29,.04,.29,0,yaw+Math.PI/4);
        else stripe(add(p,f,m),white,.065,.04,.38,0,yaw);
      }
    }
  }
  let quality=120;
  function event(e,now) {
    if(!e.pos) return;
    const big=e.type==='kill'||e.type==='burst';
    if(!big && !['miss','splash','impact','dash'].includes(e.type)) return;
    const c=color(e.ink);
    if(big||e.type==='dash'||e.type==='splash') ripples.push({p:e.pos,c,now,r:e.type==='burst'?4:big?1.3:.58});
    if(big||e.type==='miss') {
      if(stains.length===24) stains.shift();
      stains.push({p:vec(e.pos.x,.016,e.pos.z),c,now});
    }
    for(let i=0;i<(big?22:6) && chips.length<quality;i++) {
      const angle=Math.random()*Math.PI*2, speed=Math.random()*3+.6;
      chips.push({p:e.pos,v:vec(Math.sin(angle)*speed,2+Math.random()*3,Math.cos(angle)*speed),
        now,life:big?1:.37,c:i%3===0||e.match===false?white:c,w:big?.138:.07});
    }
  }
  function draw(s,now,low,contrast) {
    quality=low?120:360;
    for(const b of batches) b.count=0;
    for(const a of [...s.files.map(f=>f.attack),s.warning]) if(a) warning(a,s.tick,contrast);
    for(const g of s.reservations) circle(g.pos,.95,color(g.ink),(g.at-s.tick)/60);
    for(const shot of s.shots) {
      const {pos:p,dir:d,r}=shot;
      const c=shot.enemy?danger:inks[shot.ink],yaw=Math.atan2(d.x,d.z),pitch=-Math.asin(d.y);
      beads(p,c,r,r,r*(shot.enemy?1:2.1),pitch,yaw);
      beads(add(p,d,-r*1.7),white,r*.54,r*.54,r*1.55,pitch,yaw);
    }
    for(const a of [chips,ripples,stains]) for(let i=a.length-1;i>=0;i--) {
      const item=a[i],t=now-item.now;
      if(a===chips) {
        if(t>item.life){a.splice(i,1);continue;}
        const p=add(item.p,item.v,t),w=item.w*(1-t/item.life);
        p.y=Math.max(.04,p.y-7.8*t*t);
        if(i<quality) debris(p,item.c,w,.023,w*1.8,t*9,i,t*7);
      } else if(a===ripples) {
        if(t>.33){a.splice(i,1);continue;}
        const r=item.r*Math.sqrt(t*3);
        ring(vec(item.p.x,.052,item.p.z),item.c,r,r,1,-Math.PI/2);
      } else {
        if(t>6){a.splice(i,1);continue;}
        const r=.39*Math.min(1,6-t);
        fill(item.p,item.c,r*1.1,r*.8,1,-Math.PI/2);
      }
    }
    for(const b of batches) if(b.count) {
      b.instanceMatrix.needsUpdate=true;
      b.instanceColor.needsUpdate=true;
    }
  }
  return {event,draw,clear(){chips.length=ripples.length=stains.length=0;}};
}
