import {inks,shapes,names,seals,ticket} from './shift.js';
import {route} from '../routes.js';
import {style} from './style.js';

const paths={
  play:'M6 4L20 12 6 20Z',pause:'M8 5v14M16 5v14',close:'M6 6l12 12M18 6L6 18',
  settings:'M3 6h8m4 0h6M3 18h2m4 0h12M3 12h12m4 0h2 M15 6a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M9 18a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M19 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0',
  fire:'M12 2v6m0 8v6M2 12h6m8 0h6M12 4a8 8 0 1 0 .01 0',dash:'M4 6l6 6-6 6M13 6l6 6-6 6'
};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const mark=i=>'CMYK'[i]+' '+shapes[i];
const swatches=inks.map((c,i)=>`<i style="--ink:${c}">${mark(i)}</i>`).join('');
const files=`<div class="fr-files" dir="ltr">${names.map((n,i)=>`<div class="fr-file"><strong style="background:${i===3?'#bcc8e0':inks[i]}">${mark(i)}</strong><bdi dir="ltr">${n}</bdi></div>`).join('')}</div>`;
const button=(id,label,cls='')=>`<button type="button" data-fr="${id}" class="${cls}">${label}</button>`;
const text=(node,value)=>{if(node.textContent!==value)node.textContent=value;};

export function ui(root,host,p,touch) {
  const settings=p.settings;
  const ar=()=>settings.locale==='ar'||(settings.locale==='auto'&&host==='ar');
  const t=(a,b)=>ar()?a:b;
  const close=()=>`<a data-fr="close" href="${route('',undefined,host)}">${icon('close')}${t('إغلاق','Close')}</a>`;
  const primary=(id,label)=>button(id,icon('play')+label,'fr-primary');
  root.innerHTML=`<style>${style}</style>
    <canvas tabindex="0"></canvas><canvas aria-hidden="true"></canvas>
    <div class="fr-screen"></div>
    <div class="fr-hud" hidden>
      <div class="fr-left"><strong>♥</strong><i><b></b></i><span></span></div>
      <div class="fr-middle"></div>
      <div class="fr-right"><span></span>${button('pause',icon('pause'),'fr-icon')}</div>
      <div class="fr-ink">${swatches}<span></span><span class="fr-fallback"></span></div>
      <div class="fr-pad" hidden>
        <button data-pad="dash">${icon('dash')}</button><button data-pad="ink"></button><button data-pad="fire">${icon('fire')}</button>
      </div>
      <div class="fr-caption" dir="auto"></div><div class="fr-event" dir="auto"></div>
      <div class="fr-stick" hidden><i></i></div><div class="fr-wheel" hidden>${swatches}</div>
      <div class="fr-end" hidden></div>${button('skip','','fr-skip')}
    </div>
    <div class="sr-only" aria-live="polite"></div>
    <div class="fr-menu"></div>`;
  const get=sel=>root.querySelector(sel);
  const [canvas,hud]=root.querySelectorAll('canvas');
  const screen=get('.fr-screen'),menu=get('.fr-menu'),bar=get('.fr-hud'),pad=get('.fr-pad');
  const caption=get('.fr-caption'),event=get('.fr-event'),live=get('.sr-only');
  const hp=get('.fr-left span'),life=get('.fr-left b'),score=get('.fr-right span'),middle=get('.fr-middle');
  const desktop=get('.fr-ink'),dash=get('[data-pad=dash]'),ink=get('[data-pad=ink]'),skip=get('.fr-skip'),stamp=get('.fr-end');
  let note='',until=0,middleKey='',lastInk=-1;
  pad.hidden=!touch;
  function locale() {
    root.lang=ar()?'ar':'en';root.dir=ar()?'rtl':'ltr';
    root.classList.toggle('fr-contrast',settings.highContrast);
    root.classList.toggle('fr-calm',settings.reducedMotion);
    root.classList.toggle('fr-mirror',settings.leftHanded);
    canvas.setAttribute('aria-label',t('آخر تعديل','The Final Revision'));
    get('[data-fr=pause]').setAttribute('aria-label',t('إيقاف مؤقت','Pause'));
    ink.setAttribute('aria-label',t('طابق الحبر','Match ink'));
    dash.setAttribute('aria-label',t('اندفع','Dash'));
    get('[data-pad=fire]').setAttribute('aria-label',t('أطلق','Fire'));
    text(skip,t('تخطّ','Skip'));
    text(get('.fr-fallback'),t('اسحب بالزر الأيمن للتصويب','Right-drag to aim'));
    middleKey='';
  }
  function options() {
    const row=(key,label,field)=>`<label class="fr-row"><span>${label}</span>${field.replace('<input','<input data-opt="'+key+'"').replace('<select','<select data-opt="'+key+'"')}</label>`;
    const check=(k,label)=>row(k,label,`<input type="checkbox" ${settings[k]?'checked':''}>`);
    const range=(k,label,lo,hi)=>row(k,label,`<input dir="ltr" type="range" min="${lo}" max="${hi}" step="0.05" value="${settings[k]}">`);
    const pick=(k,label,choices)=>row(k,label,`<select>${Object.entries(choices).map(([v,n])=>`<option value="${v}" ${v===settings[k]?'selected':''}>${n}</option>`).join('')}</select>`);
    return [
      pick('locale',t('لغة اللعبة','Game language'),{auto:t('لغة الموقع','Store language'),ar:'العربية',en:'English'}),
      pick('quality',t('جودة الرسوم','Graphics'),{auto:t('تلقائي','Auto'),high:t('عالية','High'),low:t('منخفضة','Low')}),
      range('sensitivity',t('حساسية التصويب','Aim sensitivity'),.4,2),
      range('volume',t('مستوى الصوت','Volume'),0,1),
      check('muted',t('كتم الصوت','Mute')),
      check('captions',t('النصوص المصاحبة','Captions')),
      check('assist',t('مساعدة التصويب','Aim assist')),
      check('touchAutoFire',t('إطلاق تلقائي باللمس','Touch auto-fire')),
      check('leftHanded',t('التحكّم باليد اليسرى','Left-handed controls')),
      check('reducedMotion',t('تقليل الحركة','Reduced motion')),
      check('highContrast',t('تباين عالٍ','High contrast'))
    ].join('');
  }
  function help() {
    const rows=touch?[
      [t('الحركة','Move'),settings.leftHanded?t('اسحب يمين الشاشة','Drag on right'):t('اسحب يسار الشاشة','Drag on left')],
      [t('التصويب والإطلاق','Aim and fire'),t('اسحب من زر الإطلاق','Drag from Fire')],
      [t('مطابقة الحبر','Match ink'),t('اضغط رمز الحبر','Tap ink')],
      [t('اختيار لون','Select ink'),t('اضغط مطولًا ثم اسحب','Hold ink and slide')],
      [t('الاندفاع','Dash'),'»']
    ]:[
      [t('الحركة','Move'),'W A S D'],[t('التصويب','Aim'),t('الفأرة أو الأسهم','Mouse or arrows')],
      [t('الإطلاق','Fire'),t('زر الفأرة الأيسر أو المسافة','Left click or Space')],
      [t('مطابقة الحبر','Match ink'),t('زر الفأرة الأيمن أو E','Right click or E')],
      [t('تغيير الحبر','Change ink'),t('1–4 أو Q أو عجلة الفأرة','1–4, Q or wheel')],
      [t('الاندفاع','Dash'),'Shift'],[t('إيقاف مؤقت','Pause'),'Esc / P']
    ];
    return `<div class="fr-help">${rows.map(([a,b])=>`<div class="fr-row">${a}<b>${b}</b></div>`).join('')}
    ${files}<br>${t('طابق رمز الحبر لتضاعف الضرر. كل 8 إصابات مطابقة تطلق موجة تصعق الملفات القريبة. اندفع بعيدًا عن العلامات الحمراء.','Match the symbol for double damage. Eight matching hits stun nearby files. Dash out of red markings.')}</div>`;
  }
  function receipt(s,record) {
    const result=ticket(s),won=result.won;
    const row=(label,value)=>`<div class="fr-row">${label}<b dir="ltr">${value}</b></div>`;
    const heading=won?t('تمت الطباعة!','Printed!'):t('يحتاج تعديل','Needs revision');
    text(live,heading+' '+result.points);
    return `<section class="fr-panel fr-receipt"><h2 class="fr-stamp ${won?'':'fr-bad'}">${heading}</h2>
      ${won?`<center>${t('انتهى الدوام','Shift cleared')} ${result.perfect?t(' • تدقيق مثالي',' • Perfect proof'):''}</center>`:
        `<center>${t('أوقفك','Stopped by')} <bdi dir="ltr">${names[s.attacker]||t('الرسالة الأخيرة','Final message')}</bdi></center>`}
      ${row(t('الملفات','Files'),s.kills+' / 25')}${row(t('الدقة','Accuracy'),result.accuracy+'%')}
      ${row(t('تطابق الحبر','Matched hits'),result.rate+'%')}${row(t('وقت اللعب بالثواني','Combat seconds'),result.time.toFixed(2))}
      ${row(t('مجموع النقاط','Total points'),result.points)}${row(t('أفضل نتيجة','Best score'),p.bestScore)}
      ${p.fastestWinTicks?row(t('أسرع فوز بالثواني','Fastest win in seconds'),(p.fastestWinTicks/60).toFixed(2)):''}
      ${record?`<div class="fr-record">${t('رقم قياسي جديد!','New personal best!')}</div>`:''}
      <div class="fr-tip">${won?t('خلاص، اعتمدوا النسخة الأولى.','Actually, let’s use the first version.'):t('اندفع جانبًا عندما ترى خط المعيّنات.','Dash sideways when the diamonds appear.')}</div>
      <div class="fr-actions">${primary('retry',t('جولة ثانية','Play again'))}
      <a href="${route('catalogue',undefined,host)}">${t('تصفّح الكتالوج','Browse catalogue')}</a>${close()}</div></section>`;
  }
  function show(view,s,record) {
    locale();menu.dataset.view=view;
    const title=t('آخر تعديل','The Final Revision'), settingsLabel=t('الإعدادات','Settings'),how=t('طريقة اللعب','How to play');
    const prefs=button('settings',icon('settings')+settingsLabel);
    const back=button('back',t('رجوع','Back'));
    let content,focus;
    if(view==='ready') {
      content=`<div class="fr-tools">${close()}${prefs}</div>
        <div class="fr-poster">
        <div class="fr-kicker"><i class="fr-dots"></i>${t('مطابع القريتين  /  10:59 م','Al Qaryatin Press  /  10:59 PM')}</div>
        <h1>${t('آخر <span>تعديل</span>','The Final <span>Revision</span>')}</h1>
        <p>${t('اهزم الملفات وأنهِ الدوام','Beat the files. Clock out.')}</p>
        <div class="fr-actions">${primary('play',t('ابدأ اللعب','Play'))}${button('help',how)}</div></div>
        <div class="fr-foot"><span>${t('أفضل نتيجة','Best score')} <b>${p.bestScore}</b> ${p.sessionOnly?t('لهذه الجلسة فقط','This session only'):''}</span>
        <span>${t('25 ملفًا  ·  4 أحبار  ·  تعديل أخير','25 files  ·  4 inks  ·  1 last revision')}</span></div>`;
      focus='play';
    } else if(view==='ticket') {content=receipt(s,record);focus='retry';}
    else if(view==='pause') {
      content=`<div class="fr-panel"><h2>${t('استراحة قصيرة','Shift paused')}</h2>${files}
      <div class="fr-actions">${primary('resume',t('متابعة','Resume'))}${button('help',how)}${prefs}${close()}</div></div>`;
      focus='resume';
    } else if(view==='lostContext') {
      content=`<div class="fr-panel"><h2>${t('بانتظار استعادة الرسوم…','Waiting for graphics to recover…')}</h2>
        <div class="fr-actions">${button('restart',t('إعادة التحميل','Reload'))}${close()}</div></div>`;
    } else {
      content=`<div class="fr-panel"><h2>${view==='help'?how:settingsLabel}</h2>
      ${view==='help'?help():options()}<div class="fr-actions">${back}${view==='settings'?button('reset',t('مسح بيانات اللعبة','Reset game data')):''}${close()}</div></div>`;
    }
    bar.hidden=true;menu.hidden=false;canvas.tabIndex=-1;
    menu.innerHTML=content;
    (focus?get('[data-fr='+focus+']'):menu.querySelector('select,button'))?.focus({preventScroll:true});
  }
  function update(s,now,fresh=false) {
    if(fresh){bar.hidden=false;menu.hidden=true;menu.replaceChildren();canvas.tabIndex=0;}
    const combat=s.phase==='wave'||s.phase==='boss',cine=s.phase==='intro'||s.phase==='entrance';
    const h=s.hero,wait=Math.max(0,h.ready-s.tick);
    screen.classList.toggle('fr-danger',h.hp<=25);
    text(hp,String(h.hp));life.style.width=h.hp+'%';
    text(score,String(s.score));
    skip.hidden=!cine;
    desktop.hidden=!combat||!pad.hidden;
    pad.style.display=combat?'':'none';
    if(lastInk!==h.ink) {
      text(ink,mark(h.ink));ink.style.setProperty('--ink',h.ink===3?'white':inks[h.ink]);
      [...desktop.querySelectorAll('i')].forEach((node,i)=>node.classList.toggle('active',i===h.ink));
      lastInk=h.ink;
    }
    text(desktop.querySelector('span'),wait?(wait/60).toFixed(1):'⇧ Shift');
    dash.style.setProperty('--wait',wait/1.2+'%');
    const key=[s.phase,s.wave,s.kills,s.boss?.hp,s.seal].join('/');
    if(key!==middleKey) {
      middleKey=key;
      middle.hidden=!combat;
      if(s.phase==='boss') {
        middle.innerHTML=`<div class="fr-seals">${seals.map((j,i)=>`<i><b style="background:${inks[j]};width:${i<s.seal?0:i===s.seal?s.boss.hp/2:100}%"></b></i>`).join('')}</div><b>${mark(s.boss.ink)}</b>`;
      } else middle.innerHTML=`<span dir="auto">${t('الموجة','Wave')} ${s.wave+1}</span><b>${s.kills} / 25</b>`;
    }
    stamp.hidden=!['lost','won'].includes(s.phase);
    if(!stamp.hidden)text(stamp,s.phase==='won'?t('تمت الطباعة!','Printed!'):t('يحتاج تعديل','Needs revision'));
    let line='';
    const dart=s.tutorial&&s.files.some(f=>f.ink===1&&f.state==='windup');
    ink.classList.toggle('fr-pulse',dart);
    if(s.phase==='intro'&&s.local>=72&&s.local<178)line=t('أنا النسخة الأخيرة!','I’m the final version!');
    if(s.phase==='entrance')line=t('عندي تعديل بسيط ما ياخذ دقيقة.','Just a tiny change. It’ll take less than a minute.');
    if(s.phase==='boss'&&(s.seal===0?s.local<90:s.tick-s.shield<65)) line=[
      t('بس نغيّر اللون.','Just change the color.'),t('ونكبّر الخط شوي.','Make the type a little bigger.'),
      t('جرّب الأسود.','Try black.'),t('رجّعه مثل أول!','Put it back the way it was!')][s.seal];
    if(s.phase==='wave'&&s.wave===0&&s.local<300&&s.tutorial) {
      const hints=[];
      if(!s.moved)hints.push(touch?t('اسحب للتحرك','Drag to move'):t('تحرّك باستخدام WASD','WASD to move'));
      if(!s.fired)hints.push(touch?t('اسحب زر الإطلاق','Drag Fire to shoot'):t('أطلق بزر المسافة','Space to fire'));
      line=hints.join(' · ');
    }
    if(s.phase==='wave'&&s.aim.actor&&s.aim.actor.ink!==h.ink) line=(!pad.hidden?t('اضغط رمز الحبر','Tap ink'):t('اضغط E','Press E'))+' · '+t('طابق رمز الحبر مع الملف','Match ink to the file');
    if(dart)line=t('اندفع بعيدًا عن الخط','Dash out of the line')+(pad.hidden?' · Shift':' »');
    if(s.phase==='break')line=t('استراحة','Breather')+'  '+Math.ceil((180-s.local)/60)+'  ·  +15 ♥';
    if(s.phase==='won')line=t('خلاص، اعتمدوا النسخة الأولى.','Actually, let’s use the first version.');
    caption.hidden=!line||(!settings.captions&&s.phase!=='break');
    text(caption,line);
    event.hidden=now>=until||!combat;
    if(!event.hidden)text(event,note);
  }
  function notify(e,s,now) {
    if(e.type==='phase') {
      until=0;
      if(s.phase==='wave')text(live,t('الموجة ','Wave ')+(s.wave+1));
      if(s.phase==='entrance')text(live,t('تعديل جديد!','Incoming revision!'));
    }
    if(e.type==='introFile'||e.type==='burst'||e.type==='seal') {
      note=e.type==='introFile'?names[e.ink]:e.type==='seal'?t('تعديل جديد!','Incoming revision!'):t('دفعة الحبر!','Proof burst!');
      until=now+1.3;
    }
    if(e.type==='hurt'){screen.classList.remove('fr-hurt');void screen.offsetWidth;screen.classList.add('fr-hurt');}
  }
  return {get,show,update,notify,locale,t,ar,menu,canvas,hud};
}
