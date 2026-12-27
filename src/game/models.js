import * as T from './three.js';
import { inks } from './shift.js';
import { cover, gates } from './space.js';

const navy=0x152347, blue=0x365887, dark=0x0b142c, paper=0xfff6df, red=0xf04d51;
const gold=0xffbc45, steel=0x99b5cb, cyan=0x20ddff, skin=0xb96742;
const sides=[-1,1];
const accents=[cyan,0xff358d,gold,0xf6f0e4];
export function modelKit() {
  const resources=new Set(), cache=new Map();
  function keep(resource) {resources.add(resource);return resource;}
  function asset(key,make) {
    if(!cache.has(key)) cache.set(key,keep(make()));
    return cache.get(key);
  }
  const material=(color,glow=false)=>asset('m'+color+glow,()=>glow?
    new T.MeshBasicMaterial({color,side:T.DoubleSide}):new T.MeshStandardMaterial({color,roughness:.66,metalness:.07,side:T.DoubleSide}));
  function put(parent,obj,x,y,z) {
    parent.add(obj);
    obj.position.set(x,y,z);
    return obj;
  }
  const group=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z);
  function mesh(p,geo,color,x,y,z,glow=false) {
    return put(p,new T.Mesh(geo,color.isMaterial?color:material(color,glow)),x,y,z);
  }
  function box(p,color,x,y,z,w,h,d,round=0,glow=false) {
    const geo=round?asset([w,h,d,round].join(','),()=>new T.RoundedBoxGeometry(w,h,d,1,round)):
      asset('box',()=>new T.BoxGeometry());
    const m=mesh(p,geo,color,x,y,z,glow);
    if(!round) m.scale.set(w,h,d);
    return m;
  }
  function ball(p,c,x,y,z,w,h=w,d=w,lit=false) {
    const obj=mesh(p,asset('ball',()=>new T.SphereGeometry(1,12,8)),c,x,y,z,lit);
    obj.scale.set(w,h,d);
    return obj;
  }
  function tube(p,c,x,y,z,r,h,across=false,lit=false,n=16) {
    const m=mesh(p,asset('cyl'+n,()=>new T.CylinderGeometry(1,1,1,n)),c,x,y,z,lit);
    m.scale.set(r,h,r);
    if(across) m.rotation.x=Math.PI/2;
    return m;
  }
  // Combine rigid parts in their parent's local space. Animated joints stay independent.
  function bake(root) {
    root.updateWorldMatrix(true,true);
    const inv=new T.Matrix4().copy(root.matrixWorld).invert();
    const sets=[[],[]],old=[];
    root.traverse(obj=>{
      if(!obj.isMesh || obj.material.map || obj.material.transparent) return;
      const geo=obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
      geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,obj.matrixWorld));
      geo.deleteAttribute('uv');
      const rgb=new Float32Array(geo.attributes.position.count*3);
      for(let i=0;i<rgb.length;i+=3) obj.material.color.toArray(rgb,i);
      geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      sets[obj.material.isMeshBasicMaterial?1:0].push(geo);
      old.push(obj);
    });
    old.forEach(obj=>obj.removeFromParent());
    for(const [kind,geos] of sets.entries()) {
      if(!geos.length) continue;
      const mat=asset('baked'+kind,()=>kind?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):
        new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62,metalness:.1}));
      mesh(root,keep(T.mergeGeometries(geos)),mat,0,0,0);
      geos.forEach(g=>g.dispose());
    }
    return root;
  }
  function panel(p,x,y,z,w,h,draw,res=512) {
    const canvas=document.createElement('canvas');
    canvas.width=res; canvas.height=Math.round(res*h/w);
    draw(canvas.getContext('2d'),canvas.width,canvas.height);
    const tex=keep(new T.CanvasTexture(canvas));
    tex.colorSpace=T.SRGBColorSpace;
    const mat=keep(new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
    const m=mesh(p,asset('plane',()=>new T.PlaneGeometry()),mat,x,y,z);
    m.scale.set(w,h,1);
    return m;
  }
  function decal(p,x,y,z,w,h,label,bg,fg,sz=.6) {
    return panel(p,x,y,z,w,h,(ctx,W,H)=>{
      if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);}
      ctx.fillStyle=fg;ctx.font='900 '+Math.floor(H*sz)+'px Arial';
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(label,W/2,H*.53,W*.94);
    });
  }
  function shadow(p,r=1) {
    const mat=asset('shadow',()=>{
      const c=document.createElement('canvas');
      c.width=c.height=96;
      const ctx=c.getContext('2d'), grad=ctx.createRadialGradient(48,48,2,48,48,47);
      grad.addColorStop(0,'#030620c0');grad.addColorStop(.6,'#05091b78');grad.addColorStop(1,'#05072000');
      ctx.fillStyle=grad;ctx.fillRect(0,0,96,96);
      return new T.MeshBasicMaterial({map:keep(new T.CanvasTexture(c)),transparent:true,depthWrite:false});
    });
    const m=mesh(p,asset('plane',()=>new T.PlaneGeometry()),mat,0,.012,0);
    m.rotation.x=-Math.PI/2;m.scale.set(2*r,1.45*r,1);
    return m;
  }
  function workshop(scene,logo) {
    const room=group(scene);
    const floor=panel(room,0,0,0,26,20,(ctx,w,h)=>{
      ctx.fillStyle='#384761';ctx.fillRect(0,0,w,h);
      for(const [x,z,color] of [[.19,.25,'#02bff064'],[.79,.24,'#ed16744d'],[.5,.42,'#b5d4cc50'],[.5,.9,'#050c279e']]) {
        const g=ctx.createRadialGradient(w*x,h*z,1,w*x,h*z,w*.45);
        g.addColorStop(0,color);g.addColorStop(1,'#00000000');
        ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      }
      ctx.fillStyle='#0b284544';
      for(let i=0;i<26;i++) ctx.fillRect(i*w/26,0,1,h);
      for(let i=0;i<20;i++) ctx.fillRect(0,i*h/20,w,1);
      ctx.strokeStyle='#f4d78996';ctx.lineWidth=2;
      for (const [x,z] of cover) {
        const X=w*(x+13)/26,Y=h*(z+10)/20;
        ctx.strokeRect(X-76,Y-66,152,132);
        for(let k=-60;k<=60;k+=14) {ctx.beginPath();ctx.moveTo(X+k,Y+60);ctx.lineTo(X+k+7,Y+51);ctx.stroke();}
      }
      ctx.strokeStyle='#ccedfa40';
      for(const r of [64,70]){ctx.beginPath();ctx.arc(w/2,h/2,r,0,2*Math.PI);ctx.stroke();}
      for (const x of [-1,1]) for(let i=0;i<20;i++) ctx.fillRect(w/2+x*114,i*h/20,3,20);
    },1024);
    floor.rotation.x=-Math.PI/2;floor.material.transparent=false;floor.material.depthWrite=true;
    box(room,dark,0,7,0,27,.2,21);
    for(const s of sides) {
      for(const [x,z,turn,width] of [[0,s*10,s===1?Math.PI:0,26],[s*13,0,-s*Math.PI/2,20]]) {
        const wall=group(room,x,0,z);wall.rotation.y=turn;
        box(wall,navy,0,3.5,-.12,width,7,.22);
        for(let i=1;i<width;i+=2) {
          box(wall,i%4===1?0x192c50:0x213458,i-width/2,2.8,0,1.96,5.45,.06);
          box(wall,blue,i-width/2,1,.06,1.92,1.8,.06);
        }
        for(const y of [.18,2,5.5]) box(wall,0x45607a,0,y,.09,width,.16,.16);
        box(wall,0x84cbec,0,.36,.1,width,.038,.1,0,true);
        for(let i=0;i<width-1;i+=4) box(wall,0xffde90,i-width/2+2,5.52,.19,3.65,.056,.06,0,true);
        for(let i=-1;i<=1;i+=2) {
          box(wall,dark,i*width*.29,3.55,.08,4.4,2.1,.12);
          for(let j=0;j<4;j++) {
            const cx=i*width*.29+(j-1.5)*1.03;
            box(wall,[0x18779e,0x31598a,0x43417f,0x243f76][j],cx,3.55,.16,.97,1.89,.06);
            box(wall,0x75a6c6,cx,4.32,.21,.95,.06,.035,0,true);
            box(wall,accents[j],cx,2.74,.21,.93,.13,.03,0,true);
          }
        }
      }
    }
    for(let i=-2;i<=2;i++) {
      box(room,blue,0,6.42,i*4,26,.18,.17);
      for(const s of sides) {
        box(room,dark,5*s,6.15,i*4,5,.28,.93,.1);
        box(room,0xffefd2,5*s,5.98,i*4,4.82,.08,.84,0,true);
      }
    }
    for (const [i,[x,z]] of gates.entries()) {
      const gate=group(room,x,0,z);
      gate.rotation.y=Math.atan2(-x,-z);
      box(gate,dark,0,1.23,-.54,2.55,2.46,.35,.14);
      for(let j=0;j<9;j++) box(gate,0x33496b,0,.23+j*.23,-.34,2.16,.19,.06);
      for(const side of sides) box(gate,steel,1.18*side,1.25,-.28,.085,2.3,.1);
      box(gate,accents[i%4],0,2.33,-.29,2.15,.07,.06,0,true);
      box(gate,dark,0,1.02,-.25,1.85,.31,.24,.06);
      box(gate,paper,0,.91,-.09,1.4,.035,.44).rotation.x=.3;
    }
    box(room,dark,0,3.98,-9.61,5.86,2.36,.34,.24);
    box(room,0xf6ddad,0,3.98,-9.4,5.65,2.18,.1,.1,true);
    panel(room,0,3.98,-9.32,5.42,2.04,(ctx,w,h)=>{
      if(logo) ctx.drawImage(logo,9,h*.13,h*.74,h*.74);
      ctx.fillStyle='#16203e';ctx.textAlign='center';
      ctx.font='bold 49px Fustat, Arial';ctx.fillText('مطابع القريتين',w*.665,h*.52,w*.59);
      ctx.font='bold 23px Arial';ctx.fillText('AL QARYATIN PRESS',w*.665,h*.73);
    });
    const clock=group(scene,3.66,4.3,-9.44);
    tube(clock,dark,0,0,0,.72,.18,true);
    tube(clock,paper,0,0,.11,.64,.09,true,true,40);
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6;
      box(clock,navy,Math.sin(a)*.54,Math.cos(a)*.54,.17,.032,.1,.02).rotation.z=-a;
    }
    bake(clock);
    const hour=group(clock);hour.rotation.z=Math.PI/6;
    box(hour,navy,0,.16,.19,.065,.38,.03);
    const minute=group(clock);minute.rotation.z=.105;
    box(minute,red,0,.22,.2,.045,.52,.03);
    for(const [i,[x,z,h]] of cover.entries()) {
      const p=group(room,x,0,z);
      const sh=shadow(p,2.95);sh.scale.y=5;
      if(i<2) {
        const paint=i?0x344160:0xb6cfdb, light=i?0xff318d:cyan;
        box(p,dark,0,.98,0,2.92,1.88,2.4,.08);
        box(p,paint,0,1.84,0,3,.9,2.5,.13);
        for(const side of sides) {
          box(p,paint,side*.72,.77,1.205,1.39,1.18,.07,.035);
          box(p,dark,side*.72,1.14,1.247,.61,.08,.04);
          box(p,blue,side*1.46,1.02,0,.06,1.64,1.98);
          for(let j=0;j<7;j++) box(p,steel,side*1.5,.45+j*.1,0,.025,.046,.91);
        }
        box(p,dark,0,1.76,1.2,2.72,.46,.14,.07);
        box(p,light,0,1.92,1.286,2.46,.058,.04,0,true);
        if(i) {
          const roller=tube(p,paper,0,1.58,1.2,.19,2.4);
          roller.rotation.z=Math.PI/2;
          box(p,paper,0,1.16,1.29,2.31,.99,.03).rotation.x=-.11;
          for(let j=0;j<4;j++) box(p,inks[j],(j-1.5)*.52,1.18,1.32,.49,.78,.018).rotation.x=-.11;
        } else {
          box(p,paper,-.08,1.48,1.33,1.53,.06,.48).rotation.x=.35;
          box(p,navy,.74,2.12,.98,1.17,.37,.55,.09);
          box(p,cyan,.62,2.14,1.269,.66,.16,.02,0,true);
          for(let k=0;k<4;k++) box(p,inks[k],-1.22+k*.24,2.15,1.25,.2,.16,.02);
        }
      } else if(i===2) {
        for(let j=0;j<9;j++) {
          box(p,paper,0,.1+j*.21,0,2.95,.2,2.38,.04).rotation.y=Math.sin(j)*.035;
          box(p,accents[j%4],0,.195+j*.21,0,3,.028,2.46);
        }
        box(p,navy,.51,.94,0,.54,1.91,2.5);
        decal(p,.51,1,1.259,.43,.4,'Q','#18284b','#ffc455',.83);
      } else {
        for(let j=0;j<2;j++) for(const s of sides) {
          const parcel=group(p,.745*s,.475+j*.95,0);
          box(parcel,j===0?0xb66c38:0xedac60,0,0,0,1.47,.93,2.45,.046);
          box(parcel,0xf6cc8f,0,0,0,.22,.94,2.46);
          for(const k of sides) box(parcel,paper,k*.38,.1,1.23,.38,.33,.02);
          if(logo) panel(parcel,-.38,.1,1.25,.29,.29,(ctx,w,h)=>ctx.drawImage(logo,0,0,w,h),96);
        }
      }
    }
    // Sample shelves stay above the playable floor and clear of every cover lane.
    for(const side of sides) {
      const shelf=group(room,side*12.7,3.05,-4.4);
      shelf.rotation.y=-side*Math.PI/2;
      box(shelf,steel,0,0,0,3.65,.095,.68);
      for(let i=0;i<4;i++) {
        const x=(i-1.5)*.75;
        tube(shelf,paper,x,.28,.03,.2,.47);
        tube(shelf,accents[i],x,.26,.03,.21,.24);
        tube(shelf,navy,x,.54,.03,.23,.065);
      }
    }
    // Oversize swatch catalogue on the rear wall.
    for(let i=0;i<4;i++) {
      const x=(i-1.5)*1.75;
      box(room,inks[i],x,3.32,9.74,1.69,2.96,.12);
      decal(room,x,3.5,9.66,1.55,1.5,'CMYK'[i],null,i<3?'#101932':'white',.84).rotation.y=Math.PI;
    }
    bake(room);
    return minute;
  }

  function designer(parent) {
    const root=group(parent), hips=group(root,0,.72), spine=group(hips),head=group(spine,0,.72);
    const torso=group(spine),legs=[],arms=[];
    shadow(root,.74);
    box(torso,0x26477c,0,.27,0,.57,.64,.39,.13);
    box(torso,0x101833,0,.01,0,.56,.13,.42,.045);
    box(torso,gold,0,.01,.22,.14,.09,.03,.015);
    tube(torso,skin,0,.59,0,.14,.17);
    for(const s of sides) {
      box(torso,0x0c2349,.176*s,.35,.181,.087,.45,.07,.02);
      ball(torso,gold,.176*s,.22,.22,.03);
      const leg=group(hips,s*.146,0,0);
      box(leg,navy,0,-.28,0,.24,.59,.29,.08);
      box(leg,0x3f6193,0,-.42,.113,.19,.16,.1,.03);
      box(leg,paper,0,-.6,.051,.26,.18,.43,.06);
      box(leg,cyan,0,-.679,.051,.27,.055,.44,.022);
      legs.push(bake(leg));
      const arm=group(spine,s*.31,.45,0);
      ball(arm,0x345791,0,-.072,.043,.129,.16,.145);
      box(arm,skin,0,-.174,.207,.17,.18,.35,.08).rotation.x=-.33;
      ball(arm,dark,0,-.132,.404,.125,.125,.144);
      tube(arm,gold,0,-.159,.324,.115,.075,true);
      arms.push(bake(arm));
    }
    box(torso,navy,0,.32,-.224,.43,.46,.19,.06);
    for(let i=0;i<4;i++) tube(torso,inks[i],-.14+i*.094,.32,-.318,.039,.33,false,true);
    bake(torso);
    box(head,skin,0,.04,0,.53,.51,.475,.17);
    box(head,0x321a24,0,.195,-.03,.565,.315,.53,.13);
    for(let j=0;j<6;j++) ball(head,0x351f2c,-.19+j*.076,.34+Math.sin(j*.84)*.045,.055,.106,.116,.19);
    box(head,0x452434,0,-.098,.112,.469,.215,.265,.1);
    box(head,dark,0,.087,0,.56,.13,.53,.035);
    box(head,paper,0,-.085,.255,.153,.045,.024,.014);
    ball(head,skin,0,-.015,.25,.066,.062,.063);
    for(const s of sides) {
      ball(head,skin,s*.271,-.01,0,.068,.08,.05);
      box(head,cyan,s*.129,.087,.242,.25,.189,.093,.057,true);
      box(head,0x083662,s*.129,.087,.284,.21,.135,.035,.036);
      box(head,0x76f5ff,s*.129-.039,.095,.304,.031,.102,.01,0,true).rotation.z=-.5;
      box(head,gold,s*.287,.06,0,.043,.13,.14,.02);
    }
    bake(head);
    const gun=group(arms[0],-.095,-.068,.28);
    const barrel=group(gun),drum=group(gun,0,0,.374);
    box(barrel,dark,0,-.104,.125,.128,.247,.117,.036);
    tube(barrel,steel,0,0,.341,.154,.655,true);
    tube(barrel,navy,0,0,.092,.206,.18,true);
    tube(barrel,gold,0,0,.584,.22,.08,true);
    tube(barrel,dark,0,0,.708,.16,.22,true);
    tube(barrel,steel,0,0,.832,.19,.08,true);
    tube(barrel,navy,0,0,.88,.12,.04,true);
    for(let i=0;i<4;i++) {
      const a=i*Math.PI/2,x=Math.sin(a)*.181,y=Math.cos(a)*.181;
      tube(drum,inks[i],x,y,0,.093,.3,true,true);
      for(const side of sides) tube(drum,steel,x,y,.15*side,.098,.039,true);
    }
    bake(barrel);bake(drum);
    const nozzle=tube(gun,cyan,0,0,.904,.08,.02,true,true);
    const marker=tube(gun,cyan,0,0,.0,.116,.03,true,true);
    root.name='Root';hips.name='Hips';spine.name='Spine';torso.name='Chest';head.name='Head';
    arms[0].name='Hand_R';arms[1].name='Hand_L';gun.name='Grip';nozzle.name='Muzzle';drum.name='Drum';
    return {root,hips,spine,head,legs,arms,gun,drum,nozzle,marker};
  }
  function symbol(p,ink,x,y,z,r) {
    if(ink===0) tube(p,cyan,x,y,z,r,.03,true,true,24);
    else if(ink===2) tube(p,gold,x,y,z,r*1.2,.03,true,true,3).rotation.y=Math.PI;
    else box(p,inks[ink],x,y,z,r*1.63,r*1.63,.04,.012,true).rotation.z=ink===1?Math.PI/4:0;
  }
  function monster(parent,ink,boss=false) {
    const root=group(parent),fold=group(root),body=group(fold);
    const arms=[],feet=[],dots=[],brows=[];
    let corner;
    const w=boss?3.37:[.91,1.0,1.13,1.48][ink],h=boss?2.45:[1.04,.79,1.29,1.52][ink];
    const depth=boss?.71:ink===3?.81:.145;
    const face=depth/2;
    if(boss) {
      box(body,0x1ac37f,0,0,0,w,h,depth,.37);
      box(body,0x1ac37f,-.89,-1.15,0,.63,.66,.51,.11).rotation.z=.4;
      for(let i=0;i<3;i++) dots.push(ball(fold,paper,(i-1)*.51,-.49,.377,.174,.174,.11,true));
    } else {
      if(ink===3) {
        for(let j=0;j<8;j++) box(body,j%2?paper:0xcbd2dc,0,0,(j-3.5)*.103,w,h,.093,.033);
        box(body,steel,-w*.33,.46,0,.2,.71,.91,.06);
      } else {
        box(body,paper,0,0,0,w,h,depth,.044);
        if(ink===1) {
          for (const s of sides) box(body,paper,s*.44,.06,-.16,.53,.59,.062,.03).rotation.y=s*.65;
        }
        if(ink===2) {
          box(body,0xe2d2bd,-.235,0,-.098,w*.76,h,.1,.035).rotation.y=.39;
          box(body,red,.31,.65,.02,.41,.15,.24,.04).rotation.z=.19;
          tube(body,navy,.32,.8,.02,.105,.2);
        }
      }
      for(const side of sides) box(body,inks[ink],0,-h*.408,side*(face+.007),w*.92,.082,.02);
      for(let j=0;j<3;j++) box(body,0x92a3b2,0,-h*(.265+j*.042),face+.01,w*(j===2?.44:.73),.02,.02);
      corner=group(fold,w*.5,h*.5,face+.012);
      const tip=asset('folded-corner',()=>{
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute([-.26,0,0,0,-.26,0,-.26,-.26,.085],3));
        g.computeVertexNormals();
        return g;
      });
      mesh(corner,tip,0xabc6da,0,0,0);
      symbol(body,ink,0,h*.335,face+.035,.105*w);
    }
    for(const s of sides) {
      const x=s*w*.183;
      ball(body,boss?paper:dark,x,h*.091,face+.029,w*.08,h*.11,.053);
      ball(body,boss?dark:paper,x-s*.013,h*.105,face+.078,w*.031,h*.04,.026);
      const brow=box(fold,boss?dark:0x29172a,x,h*.194,face+.087,w*.31,h*.07,.055,.02);
      brow.rotation.z=.36*s;
      brows.push(brow);
      const arm=group(fold,s*w*.516,.0,0);
      box(arm,boss?0x109366:navy,.06*s*w,-h*.08,0,w*.1,h*.31,.087,.03).rotation.z=s*.34;
      ball(arm,boss?0x7bf8b7:inks[ink],s*w*.112,-h*.22,.041,w*.121,w*.117,w*.127);
      arms.push(bake(arm));
      if(!boss){
        const foot=group(fold,s*w*.24,-h*.48,0);
        tube(foot,navy,0,-.105,0,.053,.25);
        box(foot,navy,0,-.228,.06,.235,.17,.34,.068);
        box(foot,inks[ink],0,-.3,.06,.241,.045,.347,.017,true);
        feet.push(bake(foot));
      }
    }
    if(!boss) {
      box(body,0x361b32,0,-.096*h,face+.038,w*.345,.111*h,.038,.028);
      box(body,paper,0,-.073*h,face+.065,w*.218,.038,.021);
    }
    bake(body);
    const plane=group(root);
    if(ink===1 && !boss) {
      const geo=keep(new T.BufferGeometry());
      geo.setAttribute('position',new T.Float32BufferAttribute([0,0,.83,-.84,.08,-.5,-.04,.23,-.42,0,0,.83,.04,.23,-.42,.84,.08,-.5,0,0,.83,0,-.32,-.45,-.04,.23,-.42,0,0,.83,.04,.23,-.42,0,-.32,-.45],3));
      geo.computeVertexNormals();
      mesh(plane,geo,paper,0,0,0);
      box(plane,inks[1],0,0,.1,.086,.09,1.35);
      for(const s of sides) ball(plane,dark,.16*s,.1,.205,.048,.07,.047);
    }
    root.name='Root';fold.name='Fold';
    if(corner)corner.name='Corner';
    return {root,fold,feet,arms,dots,brows,corner,plane,shadow:shadow(root,boss?2:w*.83),h};
  }
  function approval(scene,label) {
    const card=group(scene,3.66,4.28,-7.93);
    box(card,paper,0,0,0,1.12,.58,.038,.035);
    decal(card,0,0,.024,1.02,.46,label,'#fff9ec','#00976a',.38);
    for(const s of sides)box(card,0x018b67,0,s*.224,.03,.98,.015,.013);
    return card;
  }
  return {box,tube,ball,material,group,mesh,bake,asset,keep,workshop,designer,monster,shadow,approval,
    dispose(){for(const resource of resources) resource.dispose(); resources.clear();cache.clear();}};
}
