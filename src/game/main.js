import {newRun,step} from './shift.js';
import {profile} from './profile.js';
import {controls} from './controls.js';
import {ui} from './interface.js';
import {display} from './display.js';
import {sound} from './sound.js';

async function logoImage() {
  const image=new Image();
  image.src=new URL('./media/brand-mark.webp',document.baseURI);
  return Promise.race([image.decode().then(()=>image).catch(()=>null),new Promise(r=>setTimeout(r,1400,null))]);
}

export async function mount(root,lang,signal,fail) {
  const logo=await logoImage();
  if(signal.aborted)return;
  const touch=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0;
  const {p,save,finish,reset}=profile(matchMedia('(prefers-reduced-motion: reduce)').matches);
  const settings=p.settings;
  const {canvas,hud,menu,show,update,notify,locale,ar,t,get}=ui(root,lang,p,touch);
  const view=display(canvas,hud,logo,touch),audio=sound(settings,signal);
  let s=newRun(!p.tutorialDone),screen='ready',back='ready',restored='ready';
  let now=0,previous,frame,acc=0,ending=0,record=false,skipping=false,closed=false;
  const playing=()=>screen==='play';
  const cinematic=()=>s.phase==='intro'||s.phase==='entrance';
  const keys=controls(root,canvas,settings,{playing,cinematic,pause,skip,touch,signal});
  function skip(){skipping=true;}
  function panel(page) {
    screen=page;keys.release();audio.pause();
    show(page,s,record);
  }
  function pause() {
    if(playing())panel('pause');
  }
  function start(action,mouse) {
    if(action!=='resume') {
      s=newRun(!p.tutorialDone);
      view.reset();ending=0;record=false;
      if(action==='retry')step(s,{skip:true});
    }
    skipping=false;previous=undefined;acc=0;screen='play';
    keys.reset();update(s,now,true);keys.focus(mouse);audio.resume();
    if(action==='play')audio.event({type:'printer'});
  }
  function tick() {
    now+=1/60;
    if(s.phase==='lost'||s.phase==='won') {
      ending+=1/60;
      if(ending>=(s.phase==='lost'?.75:1.8))panel('ticket');
      return;
    }
    if(s.phase==='intro'&&!skipping) {
      if(s.local===72)audio.speak();
      if(s.local===196)audio.event({type:'cock'});
    }
    step(s,{...keys.read(),skip:skipping});
    skipping=false;
    for(const event of s.events) {
      if(event.type==='phase') {
        keys.reset();audio.quiet();
        if(event.phase==='won'||event.phase==='lost')record=finish(s);
      }
      if(event.type==='taught'){p.tutorialDone=true;save();}
      audio.event(event);view.event(event,now);notify(event,s,now);
    }
  }
  function animation(ms) {
    if(closed||signal.aborted)return;
    try {
      const delta=previous==null?0:Math.max(0,ms-previous);
      previous=ms;
      if(playing()) {
        if(!document.hidden) {
          acc+=Math.min(.1,delta/1000);
          while(acc+1e-10>=1/60&&playing()){tick();acc-=1/60;}
          if(playing()) {
            update(s,now);
            view.draw(s,now,settings,false,ar(),ending);
            if(s.phase==='wave'||s.phase==='boss') view.sample(delta);
          }
        }
      } else if(screen==='ready') {
        now+=Math.min(.1,delta/1000);
        view.draw(s,now,settings,true,ar(),0);
      }
      frame=requestAnimationFrame(animation);
    } catch(error) {
      dispose();fail(error);
    }
  }
  const on=(node,type,fn)=>node.addEventListener(type,fn,{signal});
  on(root,'click',e=>{
    const action=e.target.closest('[data-fr]')?.dataset.fr;
    if(!action)return;
    if(['play','retry','resume'].includes(action))start(action,e.detail>0&&e.pointerType!=='touch'&&!touch);
    if(action==='pause')pause();
    if(action==='skip'){skip();canvas.focus();}
    if(action==='settings'||action==='help'){back=screen;panel(action);}
    if(action==='back')panel(back);
    if(action==='reset'&&confirm(t('مسح نتائج اللعبة وإعداداتها على هذا الجهاز؟','Clear this game’s records and settings on this device?'))) {
      reset();panel('settings');
    }
    if(action==='restart')location.reload();
  });
  on(menu,'keydown',e=>{
    if(e.code==='Escape'&&['settings','help'].includes(screen)){e.preventDefault();panel(back);}
  });
  on(menu,'input',e=>{
    const el=e.target,k=el.dataset.opt;
    if(!Object.hasOwn(settings,k))return;
    settings[k]=el.type==='checkbox'?el.checked:el.type==='range'?el.valueAsNumber:el.value;
    locale();save();audio.volume();
    if(k==='locale')panel('settings');
  });
  on(window,'blur',pause);
  on(document,'visibilitychange',()=>{if(document.hidden)pause();});
  on(window,'pagehide',pause);
  let landscape=root.clientWidth>=root.clientHeight;
  on(window,'resize',()=>{
    const next=root.clientWidth>=root.clientHeight;
    if(landscape!==next)pause();
    landscape=next;
  });
  on(canvas,'webglcontextlost',e=>{
    e.preventDefault();
    restored=playing()?'pause':screen;
    panel('lostContext');
  });
  on(canvas,'webglcontextrestored',()=>panel(restored));
  function dispose() {
    if(closed)return;
    closed=true;cancelAnimationFrame(frame);keys.release();audio.dispose();view.dispose();
  }
  on(signal,'abort',dispose);
  panel('ready');
  animation(performance.now());
  return dispose;
}
