import {clamp,rad} from './space.js';

const codes=['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyQ','KeyE','Digit1','Digit2','Digit3','Digit4','Space','ShiftLeft','ShiftRight','KeyP','Escape','Enter'];
export function controls(root,canvas,settings,{playing,cinematic,pause,skip,touch,signal}) {
  const keys=new Set(), pointers=new Map();
  const stick=root.querySelector('.fr-stick'),chooser=root.querySelector('.fr-wheel');
  const pad=root.querySelector('.fr-pad');
  let mode=touch?'touch':'keyboard', locked=false, buttons=0, edges={}, dx=0,dy=0, x=0,z=0;
  function listen(node,type,fn,opts={}) {node.addEventListener(type,fn,{...opts,signal});}
  function reset() {
    keys.clear();
    for(const p of pointers.values()) {
      clearTimeout(p.timer);
      if(p.el.hasPointerCapture(p.id))p.el.releasePointerCapture(p.id);
    }
    pointers.clear();buttons=x=z=dx=dy=0;edges={};
    stick.hidden=chooser.hidden=true;
  }
  function release() {
    reset();
    if(document.pointerLockElement===canvas) document.exitPointerLock();
    locked=false;
  }
  function focus(mouse) {
    canvas.focus({preventScroll:true});
    if(!mouse||!canvas.requestPointerLock)return;
    try {canvas.requestPointerLock()?.catch(()=>{});} catch { /* Drag fallback stays visible. */ }
  }
  listen(document,'pointerlockchange',()=>{
    const next=document.pointerLockElement===canvas;
    if(next&&!playing()) return release();
    if(locked&&!next) pause();
    locked=next;
    root.classList.toggle('fr-locked',locked);
  });
  listen(root,'keydown',e=>{
    if(!playing()||!codes.includes(e.code)||e.altKey||e.ctrlKey||e.metaKey) return;
    if(e.target!==canvas&&e.code!=='Escape'&&e.code!=='KeyP')return;
    e.preventDefault();
    if(e.repeat) return;
    if(e.code==='Escape'||e.code==='KeyP')return pause();
    if(cinematic())return skip();
    keys.add(e.code);
    if(e.code.startsWith('Arrow'))mode='keyboard';
    if(e.code.startsWith('Shift'))edges.dash=true;
    if(e.code.startsWith('Digit')) edges.ink=Number(e.code.slice(5))-1;
    if(e.code==='KeyQ')edges.cycle=1;
    if(e.code==='KeyE')edges.match=true;
    if(e.code==='Space')edges.fire=true;
  });
  listen(document,'keyup',e=>keys.delete(e.code));
  listen(canvas,'blur',reset);
  listen(canvas,'contextmenu',e=>e.preventDefault());
  listen(canvas,'wheel',e=>{
    if(!playing()||e.ctrlKey)return;
    e.preventDefault();edges.cycle=Math.sign(e.deltaY);
  },{passive:false});
  listen(document,'mousemove',e=>{
    if(!playing()||(!locked&&!(buttons&2)))return;
    mode='mouse';dx+=e.movementX*.12;dy-=e.movementY*.12;
  });
  listen(document,'mouseup',e=>{buttons&=e.buttons;});
  function wheel(p) {
    if(!pointers.has(p.id))return;
    p.open=true;chooser.hidden=false;
    p.cx=clamp(p.ox,79,root.clientWidth-79);
    p.cy=clamp(p.oy,79,root.clientHeight-79);
    chooser.style.left=p.cx+'px';chooser.style.top=p.cy+'px';
    choose(p,p.cx,p.cy);
  }
  function choose(p,a,b) {
    const ox=a-p.cx,oy=b-p.cy;
    p.pick=Math.hypot(ox,oy)<20?null:(Math.round(Math.atan2(ox,-oy)/(Math.PI/2))+4)%4;
    [...chooser.children].forEach((c,i)=>c.classList.toggle('picked',i===p.pick));
  }
  function begin(e) {
    if(!playing())return;
    e.preventDefault();
    canvas.focus({preventScroll:true});
    if(cinematic())return skip();
    if(e.pointerType==='mouse'&&e.target===canvas) {
      mode='mouse';buttons=e.buttons;
      if(e.button===2)edges.match=true;
      if(e.button===0)edges.fire=true;
      return;
    }
    mode='touch';pad.hidden=false;
    const ox=e.clientX,oy=e.clientY, el=e.target.closest('[data-pad]')||canvas;
    const left=settings.leftHanded?root.clientWidth-ox:ox;
    const role=el.dataset.pad||(left<root.clientWidth*.42?'move':'look');
    if([...pointers.values()].some(p=>p.role===role))return;
    const p={id:e.pointerId,el,role,ox,oy,lastX:ox,lastY:oy};
    pointers.set(p.id,p);
    el.setPointerCapture(p.id);
    if(role==='dash')edges.dash=true;
    if(role==='fire')edges.fire=true;
    if(role==='ink')p.timer=setTimeout(()=>wheel(p),250);
    if(role==='move') {
      p.ox=clamp(ox,57,root.clientWidth-57);p.oy=clamp(oy,57,root.clientHeight-57);
      stick.style.left=p.ox+'px';stick.style.top=p.oy+'px';
      stick.firstElementChild.style.transform='';stick.hidden=false;
    }
  }
  listen(canvas,'pointerdown',begin);
  listen(pad,'pointerdown',begin);
  listen(root,'pointermove',e=>{
    const p=pointers.get(e.pointerId);
    if(!p)return;
    const a=e.clientX,b=e.clientY;
    if(p.role==='move') {
      const vx=a-p.ox,vy=b-p.oy,len=Math.hypot(vx,vy)||1;
      const power=clamp((len-8)/46,0,1);
      x=vx/len*power;z=-vy/len*power;
      stick.firstElementChild.style.transform='translate('+x*47+'px,'+-z*47+'px)';
    } else if(p.role==='look'||p.role==='fire') {
      const degrees=160/Math.min(root.clientWidth,root.clientHeight);
      dx+=(a-p.lastX)*degrees;dy-=(b-p.lastY)*degrees;
    } else if(p.open) choose(p,a,b);
    p.lastX=a;p.lastY=b;
  });
  function end(e) {
    const p=pointers.get(e.pointerId);
    if(e.pointerType==='mouse')buttons&=e.buttons;
    if(!p)return;
    clearTimeout(p.timer);pointers.delete(p.id);
    if(p.role==='move'){x=z=0;stick.hidden=true;}
    if(p.role==='ink') {
      chooser.hidden=true;
      if(e.type==='pointerup') {
        if(!p.open)edges.match=true;
        else if(p.pick!=null)edges.ink=p.pick;
      }
    }
    if(e.type==='pointercancel') edges={};
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(root,name,end);
  const pair=(plus,minus)=>Number(keys.has(plus))-Number(keys.has(minus));
  function read() {
    const roles=[...pointers.values()].map(p=>p.role);
    const input={...edges,mode,aspect:root.clientWidth/root.clientHeight,
      x:x+pair('KeyD','KeyA'),z:z+pair('KeyW','KeyS'),
      lookX:rad*(dx*settings.sensitivity+2.5*pair('ArrowRight','ArrowLeft')),
      lookY:rad*(dy*settings.sensitivity+1.5*pair('ArrowUp','ArrowDown')),
      fire:edges.fire||!!(buttons&1)||keys.has('Space')||roles.includes('fire'),
      auto:roles.includes('look')&&settings.touchAutoFire,assist:settings.assist};
    edges={};dx=dy=0;
    return input;
  }
  return {read,focus,release,reset};
}
