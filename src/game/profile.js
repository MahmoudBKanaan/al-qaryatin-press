const key='qaryatain.finalRevision.v1';
const defaults={locale:'auto',muted:false,volume:.65,captions:true,reducedMotion:false,highContrast:false,
  leftHanded:false,assist:true,touchAutoFire:true,sensitivity:1,quality:'auto'};
let memory;
export function profile(reduced=false) {
  let saved,sessionOnly=false;
  try {saved=memory??JSON.parse(localStorage.getItem(key));} catch { sessionOnly=true; }
  const future=Number(saved?.version)>1;
  const p={version:1,bestScore:0,fastestWinTicks:null,tutorialDone:false,settings:{...defaults,reducedMotion:reduced}};
  if(saved?.version===1) {
    for(const k of ['bestScore','fastestWinTicks']) {
      if(Number.isSafeInteger(saved[k])&&saved[k]>0) p[k]=saved[k];
    }
    p.tutorialDone=saved.tutorialDone===true;
    for(const [k,base] of Object.entries(defaults)) {
      const v=saved.settings?.[k];
      if(typeof base==='boolean'&&typeof v==='boolean') p.settings[k]=v;
      if(k==='locale'&&['auto','ar','en'].includes(v)) p.settings[k]=v;
      if(k==='quality'&&['auto','low','high'].includes(v)) p.settings[k]=v;
      if(Number.isFinite(v)&&k==='sensitivity') p.settings[k]=Math.min(2,Math.max(.4,v));
      if(Number.isFinite(v)&&k==='volume') p.settings[k]=Math.min(1,Math.max(0,v));
    }
  }
  Object.defineProperty(p,'sessionOnly',{get:()=>future||sessionOnly});
  function save() {
    const data=JSON.stringify(p);
    if(!future) try {localStorage.setItem(key,data);return;} catch { sessionOnly=true; }
    if(!future) memory=JSON.parse(data);
  }
  function finish(s) {
    const record=s.score>p.bestScore;
    p.bestScore=Math.max(p.bestScore,s.score);
    if(s.phase==='won') p.fastestWinTicks=Math.min(p.fastestWinTicks??Infinity,s.tick);
    save();
    return record;
  }
  function reset() {
    if(future) return;
    memory=undefined;
    Object.assign(p,{tutorialDone:false,bestScore:0,fastestWinTicks:null});
    Object.assign(p.settings,defaults,{reducedMotion:reduced});
    try {localStorage.removeItem(key);}catch { /* Memory-only mode. */ }
  }
  return {p,save,finish,reset};
}
