import { vec, dot, unit, mag, add, sub, flat, clamp, direction, rad, clear, move, target,
  cameraRig, center, obstruction, waypoint, capsuleTime, bossPoint, gates, sphereTime } from './space.js';

export const inks=['#00ccff','#ff288e','#ffcf26','#181b33'];
export const shapes=['●','◆','▲','■'];
export const names=['Final.pdf','Final_Final.pdf','Final_Approved_v7.pdf','Final_Approved_Actually_Final.pdf'];
export const roster=[
  {hp:30,r:.52,h:1.4,speed:2.7,damage:10,points:100,tell:36,recovery:72,reach:1.65},
  {hp:40,r:.49,h:1.1,speed:3.6,damage:14,points:150,tell:45,recovery:90,reach:9},
  {hp:50,r:.62,h:1.9,speed:2.1,damage:12,points:200,tell:54,recovery:126,reach:12},
  {hp:70,r:.78,h:2.2,speed:1.8,damage:20,points:300,tell:72,recovery:144,reach:3.2}
];
export const groups=[
  [[0,0,0],[300,0,1],[600,1,0]],
  [[0,2,0,0],[360,1,2,1],[720,3,0,2]],
  [[0,1,3,0],[360,2,0,2],[720,3,1,0,1]]
];
export const seals=[1,2,3,0];
const bossActions=['dots','voice','pin'];
const facingNorth=()=>({pos:vec(0,0,6),yaw:0,pitch:-6*rad});
const locations=gates.map(([x,z])=>vec(x,0,z));
const hasSight=(a,b)=>clear(center(a),center(b));
const near=(a,b,r)=>mag(sub(a,b))<r;
const combat=phase=>phase==='wave'||phase==='boss';

export function newRun(tutorial=true) {
  const hero={...facingNorth(),hp:100,ink:0,r:.4,h:1.75,immune:0,dashEnd:0,ready:0,fireAt:0};
  return {hero,tick:0,local:0,phase:'intro',wave:0,group:0,queue:[],reservations:[],files:[],
    shots:[],events:[],id:0,seed:2005,burst:0,score:0,chain:0,lastKill:-Infinity,kills:0,
    fired:0,hits:0,matches:0,seen:new Set(),tutorial,firstDart:tutorial,moved:false,
    camera:cameraRig(hero,false),aim:{},lock:null,seal:0,shield:0,dead:false};
}

export function setPhase(s,phase) {
  s.phase=phase;
  s.local=0;
  s.lock=null;
  s.aim={};
  s.events.push({type:'phase',phase});
  if(combat(phase)) {
    Object.assign(s.hero,{immune:0,ready:0,dashEnd:0,fireAt:0});
    s.group=0;
  } else {
    s.shots.length=0;
    s.warning=null;
    if(phase==='break') {
      s.hero.hp=Math.min(100,s.hero.hp+15);
      s.hero.dashEnd=0;
      s.chain=0;
      s.lastKill=-Infinity;
    }
    if(phase==='entrance') {
      Object.assign(s.hero,facingNorth());
      s.boss={id:++s.id,boss:true,pos:bossPoint,hp:200,ink:1};
      s.camera=null;
    }
  }
}

export function ticket(s) {
  const accuracy=s.hits/(s.fired||1), rate=s.matches/(s.hits||1);
  return {won:s.phase==='won',time:s.tick/60,points:s.score,accuracy:Math.round(100*accuracy),
    rate:Math.round(100*rate),perfect:s.phase==='won' && accuracy>=.7 && rate>=.9};
}

function validGate(s,p) {
  return !near(s.hero.pos,p,5) && !s.files.some(f=>near(f.pos,p,2));
}
function spawn(s,aspect) {
  const script=groups[s.wave];
  while(s.group<script.length && script[s.group][0]<=s.local) {
    const [, ...types]=script[s.group++];
    for(const ink of types) s.queue.push({id:++s.id,ink,after:0});
  }
  s.reservations=s.reservations.filter(entry=>{
    if(entry.at>s.tick) return true;
    if(!validGate(s,entry.pos)) {
      s.queue.push({...entry,after:s.tick+30});
    } else {
      const {id,ink,pos}=entry;
      s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;
      s.files.push({...roster[ink],id,ink,pos,prev:pos,state:'approach',until:0,born:s.tick,
        strafe:s.seed%2?1:-1,heading:unit(sub(s.hero.pos,pos))});
      if(!s.seen.has(ink)) {
        s.seen.add(ink);
        s.events.push({type:'introFile',ink});
      }
    }
    return false;
  });
  while(s.queue.length && s.files.length+s.reservations.length<6 && s.queue[0].after<=s.tick) {
    const next=s.queue[0], cam=s.camera;
    let score=-Infinity, point;
    for(const [i,p] of locations.entries()) {
      if(!validGate(s,p) || s.reservations.some(g=>g.pos===p)) continue;
      const offset=sub(p,cam.pos);
      const visible=Math.abs(dot(offset,cam.right)) < dot(offset,cam.forward)*Math.tan(cam.fov*rad/2)*aspect;
      const priority=(next.id===i+1&&next.id<=2?100:0)+(visible?40:0)+mag(sub(s.hero.pos,p));
      if(priority>score) {score=priority;point=p;}
    }
    if(!point){next.after=s.tick+30;break;}
    s.reservations.push({...s.queue.shift(),pos:point,at:s.tick+60});
    s.events.push({type:'gate',pos:point,ink:next.ink});
  }
}

function separate(a,b,weight=1) {
  const offset=sub(a.pos,b.pos);
  const gap=a.r+b.r-mag(offset);
  if(gap<=0) return;
  const axis=mag(offset)>1e-5?unit(offset):vec(1);
  move(a,add(vec(),axis,gap*weight));
  if(weight<1) move(b,add(vec(),axis,-gap*(1-weight)));
}

function warn(s,actor,kind,ticks) {
  const start=center(actor), goal=center(s.hero);
  const attack={id:++s.id,actor,kind,start,goal,dir:unit(sub(goal,start)),at:s.tick+ticks,ticks};
  s.events.push({type:'warn',pos:start,ink:actor.ink,kind});
  return attack;
}
function recover(s,f) {
  f.state='recover';
  f.until=s.tick+f.recovery;
  f.attack=null;
}
function moveFiles(s,intents) {
  const hero=s.hero, waiting=[];
  let occupied=0;
  for(const f of s.files) {
    f.prev=f.pos;
    if(f.state==='recover'||f.state==='stun') {
      if(s.tick<f.until) continue;
      f.state='approach';
    }
    if(f.state==='windup') {
      if(s.tick<f.attack.at){occupied++;continue;}
      if(f.ink===1){ f.state='lunge'; f.travel=8; }
      else {intents.push(f.attack); recover(s,f);continue;}
    }
    if(f.state==='lunge') {
      const length=Math.min(f.travel,14/60);
      const delta=add(vec(),f.heading,length);
      const contact=sphereTime(sub(f.pos,hero.prev),sub(delta,sub(hero.pos,hero.prev)),hero.r+f.r);
      const wall=obstruction(f.pos,delta,f.r,false).t;
      f.travel-=length;
      move(f,add(vec(),delta,Math.min(1,contact)),false,true);
      if(contact<wall) intents.push(f.attack);
      if(wall<=1 || contact<=1 || f.travel<.001) {f.bent=wall<=contact && wall<=1;recover(s,f);}
      else occupied++;
      continue;
    }
    const d=mag(sub(hero.pos,f.pos)), sight=hasSight(f,hero);
    if(d<=f.reach && sight) {
      f.eligible??=s.tick;
      waiting.push(f);
    } else f.eligible=null;
  }
  waiting.sort((a,b)=>a.eligible-b.eligible || a.id-b.id);
  for(const f of waiting.slice(0,Math.max(0,2-occupied))) {
    const extra=f.ink===1 && s.firstDart ? 60:0;
    if(extra) s.firstDart=false;
    f.eligible=null;
    f.heading=unit(sub(hero.pos,f.pos));
    f.state='windup';
    f.bent=false;
    f.attack=warn(s,f,f.ink,f.tell+extra);
  }
  for(const f of s.files) {
    if(f.state!=='approach') continue;
    const d=mag(sub(hero.pos,f.pos));
    if(f.eligible!=null && f.ink!==2)continue;
    let dir=unit(sub(waypoint(f,hero.pos,s.tick),f.pos));
    f.heading=unit(sub(hero.pos,f.pos));
    if(f.ink===2 && d<11 && hasSight(f,hero)) {
      dir=d<7?add(vec(),dir,-1):vec(-dir.z*f.strafe,0,dir.x*f.strafe);
    }
    const distance=f.ink!==2&&hasSight(f,hero)?Math.min(f.speed/60,Math.max(0,d-f.reach+.001)):f.speed/60;
    move(f,add(vec(),dir,distance));
    if(mag(sub(f.pos,f.prev))<.001) f.strafe*=-1;
  }
  for (const [i,a] of s.files.entries()) {
    if(a.state==='lunge') continue;
    for(const b of s.files.slice(i+1)) if(b.state!=='lunge') separate(a,b,.5);
    if(s.tick>=hero.dashEnd) separate(a,hero);
  }
}

function directBoss(s,intents) {
  if(s.tick<s.shield || s.tick<s.nextAttack) return;
  if(!s.warning) {
    const action=s.action%3;
    s.warning=warn(s,s.boss,bossActions[action],[54,75,90][action]);
  } else if(s.tick>=s.warning.at) {
    intents.push(s.warning);
    s.warning=null;
    s.nextAttack=s.tick+[102,105,90][s.action++%3];
  }
}

function hurt(s,damage,source) {
  if(s.tick<s.hero.immune || !s.hero.hp) return;
  s.hero.hp=Math.max(0,s.hero.hp-damage);
  s.hero.immune=s.tick+42;
  s.attacker=source;
  s.events.push({type:'hurt',source});
}

export function resolveAttack(s,a) {
  const {actor,kind,dir,start,goal}=a;
  if(a.hit || actor.hp<=0 || actor.state==='stun' || (actor.boss && s.tick<s.shield)) return;
  a.hit=true;
  const relative=flat(sub(s.hero.pos,start));
  const axis=unit(flat(dir)), projection=dot(relative,axis), d=mag(relative);
  const visible=hasSight(actor,s.hero);
  if(kind===0 && d<=1.9 && projection>=Math.cos(50*rad)*d && visible) hurt(s,10,0);
  if(kind===1) hurt(s,14,1);
  if(kind===3 && d<=3.1 && visible) hurt(s,20,3);
  if(kind==='voice' && projection>=0 && projection<=18 && Math.abs(relative.x*axis.z-relative.z*axis.x)<=1.2 && visible) hurt(s,18,kind);
  if(kind==='pin' && [-3,0,3].some(x=>Math.hypot(s.hero.pos.x-goal.x-x,s.hero.pos.z-goal.z)<=1.8)) hurt(s,16,kind);
  if(kind===2 || kind==='dots') {
    for(const angle of (kind===2 ? [0] : [-12*rad,0,12*rad])) {
      const aim=vec(dir.x*Math.cos(angle)-dir.z*Math.sin(angle),dir.y,dir.x*Math.sin(angle)+dir.z*Math.cos(angle));
      s.shots.push({id:++s.id,attack:a.id,kind,pos:start,dir:aim,enemy:true,
        r:kind===2?.16:.21,speed:kind===2?9:10,left:kind===2?24:30});
    }
  }
  s.events.push({type:'impact',pos:kind==='pin'?goal:start,ink:actor.ink,kind});
}

function burst(s) {
  const origin=center(s.hero);
  for(const shot of s.shots) if(shot.enemy && mag(sub(shot.pos,origin))<=4) shot.spent=true;
  for(const f of s.files) if(f.hp && mag(sub(center(f),origin))<=4) {
    f.until=Math.max(f.state==='stun'?f.until:0,s.tick+48);
    f.state='stun'; f.attack=null; f.eligible=null;
  }
  s.burst=0;
  s.events.push({type:'burst',pos:origin,ink:s.hero.ink});
}

export function hit(s,f,ink,pos) {
  if(!f.hp || (f.boss && s.tick<s.shield) || s.phase==='won') return;
  const match=f.ink===ink;
  s.hits++;
  f.hp=Math.max(0,f.hp-(match?10:5));
  f.flash=s.tick+5;
  s.events.push({type:'splash',pos,ink,match});
  if(match) {
    s.matches++;
    if(++s.burst===8) burst(s);
  }
  if(f.hp>0) return;
  if(f.boss) {
    s.warning=null;
    for(const shot of s.shots) if(shot.enemy) shot.spent=true;
    if(++s.seal===4) {
      s.score+=1500+5*s.hero.hp+10*Math.max(0,120-Math.floor((s.tick+1)/60));
      setPhase(s,'won');
    } else {
      f.hp=200; f.ink=seals[s.seal];
      s.nextAttack=s.shield=s.tick+45;
      s.action=s.seal%3;
      s.events.push({type:'seal',ink:f.ink});
    }
  } else {
    f.attack=null;
    s.kills++;
    s.chain=s.tick-s.lastKill<=180?Math.min(5,s.chain+1):1;
    s.lastKill=s.tick;
    s.score+=Math.floor(f.points*(1+(s.chain-1)*.25));
    s.events.push({type:'kill',pos:center(f),ink:f.ink});
    if(f.ink===1 && s.tutorial){s.tutorial=false;s.events.push({type:'taught'});}
  }
}

function stepShots(s,intents) {
  const actors=s.boss?[s.boss]:s.files;
  // Resolve outgoing damage first. A burst can erase a pending incoming hit.
  for(const shot of s.shots) {
    if(shot.enemy || shot.spent) continue;
    const step=Math.min(shot.left,shot.speed/60),delta=add(vec(),shot.dir,step);
    let t=obstruction(shot.pos,delta,shot.r).t, victim;
    for(const f of actors) {
      if(!f.hp) continue;
      const contact=capsuleTime(shot.pos,delta,f,shot.r,true);
      if(contact<t){t=contact;victim=f;}
    }
    shot.pos=add(shot.pos,delta,Math.min(t,1));
    shot.left-=step;
    shot.spent=t<=1 || shot.left<=0;
    if(victim) hit(s,victim,shot.ink,shot.pos);
    else if(t<=1) s.events.push({type:'miss',pos:shot.pos,ink:shot.ink});
    if(s.phase==='won') return;
  }
  for(const shot of s.shots) {
    if(!shot.enemy || shot.spent) continue;
    const step=Math.min(shot.left,shot.speed/60),delta=add(vec(),shot.dir,step);
    const t=capsuleTime(shot.pos,delta,s.hero,shot.r,true),wall=obstruction(shot.pos,delta,shot.r).t;
    if(t<wall) intents.push({id:shot.attack,shot});
    shot.pos=add(shot.pos,delta,Math.min(1,t,wall));
    shot.left-=step;
    shot.spent=Math.min(t,wall)<=1 || shot.left<=0;
  }
  s.shots=s.shots.filter(shot=>!shot.spent);
  for(const a of intents.sort((a,b)=>a.id-b.id)) {
    if(a.shot) hurt(s,12,a.shot.kind);
    else resolveAttack(s,a);
  }
  s.files=s.files.filter(f=>f.hp>0);
}

function positionHero(s,input,combatActive) {
  const h=s.hero;
  h.prev=h.pos;
  h.yaw+=input.lookX||0;
  h.pitch=clamp(h.pitch+(input.lookY||0),-45*rad,50*rad);
  const forward=direction(h.yaw),right=direction(h.yaw+Math.PI/2);
  let walk=add(add(vec(),right,input.x||0),forward,input.z||0);
  if(mag(walk)>1) walk=unit(walk);
  if(mag(walk)>.01) s.moved=true;
  if(combatActive && input.dash && s.tick>=h.ready) {
    h.dash=mag(walk)>.01?unit(walk):forward;
    h.dashEnd=s.tick+12;
    h.ready=s.tick+120;
    h.immune=Math.max(h.immune,h.dashEnd);
    s.events.push({type:'dash',pos:h.pos,ink:h.ink});
  }
  const dashing=combatActive && s.tick<h.dashEnd;
  if(move(h,dashing?add(vec(),h.dash,.25):add(vec(),walk,.1),s.phase==='boss',dashing)) h.dash=vec();
  h.speed=mag(sub(h.pos,h.prev))*60;
  s.camera=cameraRig(h,input.aspect<1,s.camera?.distance);
}

export function step(s,input={}) {
  s.events=[];
  if(s.phase==='won'||s.phase==='lost') return;
  if(s.phase==='intro'||s.phase==='entrance') {
    const boss=s.phase==='entrance';
    if(input.skip || ++s.local>=(boss?180:240)) {
      setPhase(s,boss?'boss':'wave');
      s.camera=cameraRig(s.hero,input.aspect<1);
      if(boss) {s.action=0;s.nextAttack=s.tick;}
    }
    return;
  }
  if(s.phase==='break') {
    positionHero(s,input,false);
    if(++s.local>=180) {
      if(s.wave===2) setPhase(s,'entrance');
      else {s.wave++;setPhase(s,'wave');}
    }
    return;
  }
  positionHero(s,input,true);
  const h=s.hero;
  if(s.phase==='wave') spawn(s,input.aspect||1.6);
  s.aim=target(s.camera,s.boss?[s.boss]:s.files,input.mode,input.aspect||1.6,s.lock,input.assist!==false);
  s.lock=s.aim.actor?.id;
  const previousInk=h.ink;
  if(input.ink!=null) h.ink=input.ink;
  else if(input.match && s.aim.actor) h.ink=s.aim.actor.ink;
  else if(input.cycle || input.match) h.ink=(h.ink+(input.cycle||1)+4)%4;
  if(h.ink!==previousInk) s.events.push({type:'ink',ink:h.ink});
  if((input.fire || (input.auto && s.aim.assisted)) && s.tick>=h.fireAt && s.tick>=h.dashEnd) {
    s.fired++;
    h.fireAt=s.tick+8;
    s.shots.push({id:++s.id,pos:s.camera.muzzle,dir:s.aim.dir,ink:h.ink,r:.11,speed:42,left:32});
    s.events.push({type:'shot',ink:h.ink});
  }
  const intents=[];
  if(s.phase==='wave') moveFiles(s,intents);
  else directBoss(s,intents);
  stepShots(s,intents);
  if(s.phase!=='won') {
    if(!h.hp) setPhase(s,'lost');
    else if(s.phase==='wave' && s.group===groups[s.wave].length && !s.queue.length && !s.reservations.length && !s.files.length) setPhase(s,'break');
    else s.local++;
  }
  s.tick++;
}
