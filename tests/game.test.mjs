import {test} from 'node:test';
import assert from 'node:assert/strict';
import {step,newRun,hit,setPhase,resolveAttack,roster,ticket,groups,seals} from '../src/game/shift.js';
import {clear,center,sub,mag,vec,capsuleTime,move,cameraRig,target} from '../src/game/space.js';
import {profile} from '../src/game/profile.js';

function run() {
  const s=newRun();
  step(s,{skip:true});
  return s;
}
function actor(ink=0,pos=vec()) {
  return {...roster[ink],pos,prev:pos,ink,id:7,state:'approach'};
}

test('a projectile keeps the ink selected at launch and firing respects eight ticks',()=>{
  for(const ink of [0,3]) {
    const s=run();
    for(let i=0;i<64;i++) step(s);
    const first=s.files[0];
    step(s,{fire:true,ink,mode:'keyboard'});
    assert.equal(s.shots[0].ink,ink);
    for(let i=0;i<7;i++)step(s,{fire:true,ink:1});
    assert.equal(s.fired,1);
    step(s,{fire:true});
    assert.equal(s.fired,2);
    assert.deepEqual(s.shots.map(a=>a.ink),[ink,1]);
    while(!s.hits&&s.tick<124)step(s);
    assert.equal(first.hp,ink===0?20:25);
    for(let i=1;i<(ink===0?3:6);i++)hit(s,first,ink,first.pos);
    assert.equal(s.kills,1);
  }
});

test('dash stops at the wall, protects ticks 0–11 and damage immunity ends after 42 ticks',()=>{
  const s=run(),f=actor(1);
  s.hero.pos=vec(0,0,-9.3);
  for(let tick=0;tick<=120;tick++) {
    if([11,12,53,54].includes(tick))resolveAttack(s,{actor:f,start:f.pos,kind:1,dir:vec(0,0,1)});
    step(s,{dash:true,fire:tick<12});
    assert.ok(s.hero.pos.z>=-9.6);
    assert.equal(s.hero.hp,tick<12?100:tick<54?86:72);
    assert.equal(s.hero.ready,tick===120?240:120);
  }
  assert.equal(s.fired,0);
});

test('eight matching hits clear only nearby projectiles and stun living files without damage',()=>{
  const s=run(),a=actor(3,vec(0,0,4)),b=actor(1,vec(0,0,3));
  s.files=[a,b];s.burst=7;
  s.shots=[{enemy:true,pos:vec(0,1,4)},{enemy:true,pos:vec(0,1,1)}];
  hit(s,a,0,a.pos);
  assert.equal(s.burst,7);
  hit(s,a,3,a.pos);
  assert.equal(s.burst,0);
  assert.equal(s.shots[0].spent,true);assert.ok(!s.shots[1].spent);
  assert.equal(b.state,'stun');assert.equal(b.until,48);assert.equal(b.hp,40);
  assert.equal(s.events.filter(e=>e.type==='burst').length,1);
});

test('sweeps catch a crossing projectile, block movement and prevent targeting through a press',()=>{
  const f=actor(1,vec(1,0,0));f.prev=vec(-1);
  assert.ok(capsuleTime(vec(0,.6,.07),vec(0,0,-.14),f,.11,true)<1);
  const h=run().hero;h.pos=vec(6,0,1);
  const cam=cameraRig(h,false);
  assert.equal(target(cam,[actor(0,vec(6,0,-6))],'keyboard',1.6,null,true).actor,null);
  move(h,vec(0,0,-5));
  assert.ok(h.pos.z>=-1.85);
  for(const portrait of [false,true]) {
    const lens=cameraRig(h,portrait);
    assert.ok(Number.isFinite(lens.distance));
    assert.equal(lens.reticle,portrait?.43:.48);
  }
});

test('camping a reserved gate reschedules its file and grants a fresh warning',()=>{
  const s=run();step(s);
  const file=s.reservations[0];
  s.hero.pos=file.pos;
  while(s.tick<91)step(s);
  const again=s.reservations.find(g=>g.id===file.id);
  assert.ok(again.at>=150);assert.notDeepEqual(again.pos,file.pos);
});

test('boss attacks and damage cannot cross a seal or end a winning tick',()=>{
  const s=run();setPhase(s,'entrance');step(s,{skip:true});
  assert.ok(s.camera);s.hero.hp=1;s.score=3950;
  const f=s.boss;
  for(const [i,ink] of seals.entries()) {
    assert.equal(f.ink,ink);
    s.tick=i===3?5999:s.shield+1;
    f.hp=5;
    s.shots=[{enemy:true,kind:'dots',attack:1,pos:center(s.hero),dir:vec(1),speed:10,left:1,r:.2},
      {ink,pos:f.pos,dir:vec(1),r:.11,speed:42,left:5}];
    step(s);
    assert.equal(s.hero.hp,1);
    assert.ok(!s.warning&&!s.shots.some(a=>a.enemy));
    if(i<3){hit(s,f,f.ink,f.pos);assert.equal(f.hp,200);}
  }
  assert.equal(s.phase,'won');
  assert.equal(s.score,5655);
  hit(s,f,f.ink,f.pos);step(s);
  assert.equal(s.score,5655);
});

test('roster totals and the 180-tick inclusive chain threshold match the brief',()=>{
  const all=groups.flatMap(w=>w.flatMap(g=>g.slice(1)));
  assert.equal(all.length,25);
  assert.equal(all.reduce((n,i)=>n+roster[i].points,0),3950);
  assert.equal(all.reduce((n,i)=>n+roster[i].hp/10,0),104);
  for(const ticks of [180,181]) {
    const s=run();hit(s,{...actor(),hp:10},0,vec());s.tick=ticks;
    hit(s,{...actor(1),hp:10},1,vec());
    assert.equal(s.score,ticks===180?287:250);
  }
});

function auto(s,i=0) {
  const hero=s.hero;
  const score=f=>mag(sub(center(f),hero.pos))+(clear(s.camera.pos,center(f))&&clear(s.camera.muzzle,center(f),.11)?0:100);
  const victim=s.boss||[...s.files].sort((a,b)=>score(a)-score(b))[0];
  if(!victim||!s.camera) return {skip:true,mode:'keyboard',aspect:1.7};
  const d=sub(center(victim),s.camera.pos);
  const delta=Math.atan2(d.x,-d.z)-hero.yaw;
  const pitch=Math.atan2(d.y,Math.hypot(d.x,d.z))-.023;
  const steer=Math.atan2(Math.sin(delta),Math.cos(delta));
  return {aspect:1.7,lookX:steer,lookY:pitch-hero.pitch,fire:s.tick>=s.shield&&score(victim)<100,
    mode:'keyboard',ink:victim.ink,z:score(victim)>100?.8:0,x:i*.012,skip:true};
}

function complete(i,perFrame) {
  const s=run(),breaks=[];s.seed+=i;
  for(let frame=0;frame<8000&&s.phase!=='won';frame++) {
    for(let j=0;j<perFrame;j++) {
      const hp=s.hero.hp;
      step(s,auto(s,i));
      assert.ok(s.files.length+s.reservations.length<=6);
      assert.ok(s.files.filter(f=>f.attack).length<=2);
      if(s.phase==='break'&&!s.local){
        breaks.push(s.kills);assert.equal(s.hero.hp,Math.min(hp+15,100));
      }
    }
  }
  assert.equal(s.phase,'won');assert.equal(s.seal,4);
  assert.deepEqual(breaks,[6,15,25]);
  return ticket(s);
}
test('ten complete seeded runs, with deterministic 30/60 fps outcomes',()=>{
  for(let i=0;i<10;i++) assert.deepEqual(complete(i,1),complete(i,2));
});

test('an idle player loses and a retry resets every combat counter',()=>{
  const s=run();
  while(s.phase!=='lost'&&s.tick<3600)step(s);
  assert.equal(s.phase,'lost');assert.equal(ticket(s).accuracy,0);
  const retry=run();assert.equal(retry.hero.hp,100);assert.equal(retry.tick,0);
  assert.equal(retry.burst,0);assert.equal(retry.shots.length,0);
});

test('local records validate fields, preserve unknown versions and never reset cart data',()=>{
  const key='qaryatain.finalRevision.v1';
  const storage=new Map([['cart','untouched']]);
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)
  }});
  storage.set(key,JSON.stringify({version:1,settings:{volume:7,muted:'true',sensitivity:-3,locale:'bad'}}));
  const a=profile();
  assert.equal(a.p.settings.volume,1);assert.equal(a.p.settings.muted,false);
  assert.equal(a.p.settings.sensitivity,.4);assert.equal(a.p.settings.locale,'auto');
  a.finish({phase:'won',score:6666,tick:5000});a.finish({phase:'won',score:5555,tick:4800});
  assert.equal(a.p.fastestWinTicks,4800);assert.equal(a.p.bestScore,6666);
  a.reset();assert.equal(storage.size,1);assert.equal(storage.get('cart'),'untouched');
  storage.set(key,'{"version":2}');profile().save();assert.equal(storage.get(key),'{"version":2}');
  storage.set(key,'broken');assert.equal(profile().p.bestScore,0);
});
