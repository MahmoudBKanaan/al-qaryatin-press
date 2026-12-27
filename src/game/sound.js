// Short mechanical cues, generated locally. Only the spoken line needs an asset.
export function sound(settings,signal) {
  let ac,master,effects,ui,speech,buffer,line,closed=false,paused=true;
  const active=new Set();
  const bytes=fetch(new URL('./media/final-revision-voice.wav',document.baseURI),{signal})
    .then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
  const volume=()=>{if(master) master.gain.value=paused||settings.muted?0:settings.volume;};
  function resume() {
    if(closed) return;
    try {
      if(!ac) {
        ac=new AudioContext();
        master=ac.createGain();master.connect(ac.destination);
        [effects,ui,speech]=[1,2,3].map(()=>{const gain=ac.createGain();gain.connect(master);return gain;});
        bytes.then(b=>b&&!closed?ac.decodeAudioData(b):null).then(b=>buffer=b).catch(()=>{});
      }
      paused=false;volume();ac.resume().catch(()=>{});
    } catch { /* No audio device or browser rejected Web Audio. */ }
  }
  const pause=()=>{paused=true;volume();ac?.suspend().catch(()=>{});};
  function register(node) {
    active.add(node);node.onended=()=>active.delete(node);
  }
  function cue(from,to,time=.12,gain=.08,delay=0,bus=effects,wave='sine') {
    if(!ac||paused||settings.muted||active.size>=12)return;
    const osc=ac.createOscillator(), env=ac.createGain(), t=ac.currentTime+delay;
    osc.type=wave;osc.frequency.setValueAtTime(from,t);osc.frequency.exponentialRampToValueAtTime(to,t+time);
    env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(gain,t+.005);
    env.gain.exponentialRampToValueAtTime(.0001,t+time);
    osc.connect(env);env.connect(bus);
    register(osc);osc.start(t);osc.stop(t+time+.005);
  }
  function speak() {
    if(!ac||!buffer||paused||settings.muted) return;
    line=ac.createBufferSource();line.buffer=buffer;line.playbackRate.value=1.11;
    speech.gain.value=2;line.connect(speech);register(line);line.start();
  }
  let last=-1;
  function event({type,ink,kind,match,phase}) {
    if(paused||!ac)return;
    if(type==='shot') cue(327,63,.099,.115);
    if(type==='ink'||type==='cock') cue(780,215,.093,.09,0,ui,'triangle');
    if(type==='splash'&&ac.currentTime-last>.055) {
      last=ac.currentTime;
      cue(481,924,.058,.093);
      if(match) cue(709,1541,.05,.098,.055);
    }
    if(type==='gate'||type==='printer') cue(138,485,.41,.046,0,effects,'triangle');
    if(type==='warn') {
      const f=[571,1307,877,97][ink]||390;
      cue(f,kind==='voice'?147:f*.41,.33,.145,0,effects,'triangle');
    }
    if(type==='dash'||type==='burst') cue(98,950,.27,.13);
    if(type==='kill') cue(510,89,.19,.088,0,effects,'triangle');
    if(type==='hurt') cue(159,31,.39,.19,0,effects,'triangle');
    if(type==='seal'||phase==='entrance') cue(981,392,.35,.104);
    if(phase==='won'||phase==='lost') {
      cue(216,486,.58,.074,0,ui,'triangle');cue(148,52,.3,.19,.46,ui);
    }
  }
  return {resume,pause,volume,speak,event,quiet(){line?.stop();line=null;},
    dispose(){closed=true;for(const n of active)n.stop();active.clear();ac?.close().catch(()=>{});}};
}
