export const cover = [[-6,-3.5,2.3],[6,-3.5,2.3],[-6,3.5,1.9],[6,3.5,1.9]];
export const gates = [[0,-9],[10,-8],[-10,-8],[-12,0],[12,0],[-10,8],[10,8]];
export const bossPoint = { x:0, y:2.6, z:-6.8 };
export const rad = Math.PI / 180;
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi,n));
export const vec = (x=0,y=0,z=0) => ({x,y,z});
export const add = (a,b,k=1) => vec(a.x+b.x*k, a.y+b.y*k, a.z+b.z*k);
export const sub = (a,b) => add(a,b,-1);
export const dot = (a,b) => a.x*b.x + a.y*b.y + a.z*b.z;
export const mag = a => Math.hypot(a.x,a.y,a.z);
export const unit = a => add(vec(),a,1/(mag(a)||1));
export const flat = a => vec(a.x,0,a.z);
export const direction = (yaw,pitch=0) => vec(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
export const center = actor => actor.boss ? bossPoint : add(actor.pos,vec(0,actor.h/2,0));
const solids = cover.map(([x,z,h])=>[vec(x-1.5,0,z-1.25),vec(x+1.5,h,z+1.25)]);
solids.push([vec(-15,-2,-12),vec(-13,10,12)], [vec(13,-2,-12),vec(15,10,12)],
  [vec(-15,-2,-12),vec(15,10,-10)], [vec(-15,-2,10),vec(15,10,12)]);
const axes=['x','z','y'];

// Return the earliest contact as a fraction of the full displacement.
export function obstruction(origin, delta, radius=0, floor=true) {
  let hit=Infinity, normal;
  for (const [min,max] of solids) {
    let near = -Infinity, far = Infinity, axis;
    for (const key of axes) {
      const low=min[key]-radius-origin[key], high=max[key]+radius-origin[key];
      const speed=delta[key];
      if (Math.abs(speed)<1e-10) {
        if (low>0 || high<0) { far=-Infinity; break; }
        continue;
      }
      const a=low/speed, b=high/speed;
      if (Math.min(a,b)>near) { near=Math.min(a,b); axis=key; }
      far=Math.min(far, Math.max(a,b));
      if (far<near) break;
    }
    if (far<0 || near>far || near>1 || near>=hit) continue;
    if (near<0 && far<1e-7) continue;
    hit=Math.max(0,near);
    normal=vec();
    normal[axis]=-Math.sign(delta[axis]);
  }
  if (floor && delta.y<0) {
    const t=(radius-origin.y)/delta.y;
    if (t>=0 && t<=1 && t<hit) return {t, normal:vec(0,1,0)};
  }
  return {t:hit,normal};
}

export function sphereTime(start, delta, r) {
  const a=dot(delta,delta), b=dot(start,delta), c=dot(start,start)-r*r;
  if (c<=0) return 0;
  const d=b*b-a*c;
  if (a<1e-12 || b>=0 || d<0) return Infinity;
  const t=(-b-Math.sqrt(d))/a;
  return t<=1 ? t : Infinity;
}

export function capsuleTime(start, delta, actor, radius=0, moving=false) {
  if (actor.boss) return sphereTime(sub(start,bossPoint), delta, 1.55+radius);
  const base=moving ? actor.prev : actor.pos;
  const p=sub(start,base), d=moving ? sub(delta,sub(actor.pos,base)) : delta;
  const bottom=actor.r, top=actor.h-actor.r, r=radius+actor.r;
  const t=sphereTime(flat(p),flat(d),r);
  if (t<=1 && p.y+t*d.y>=bottom && p.y+t*d.y<=top) return t;
  return Math.min(sphereTime(sub(p,vec(0,bottom)),d,r),sphereTime(sub(p,vec(0,top)),d,r));
}

export function move(actor,delta,boss=false,stop=false) {
  let p=actor.pos;
  for(let i=0;i<3 && mag(delta)>1e-6;i++) {
    let {t,normal}=obstruction(p,delta,actor.r,false);
    if (boss) {
      const offset=flat(sub(p,bossPoint));
      const contact=sphereTime(offset,delta,1.55+actor.r);
      if (contact<t && dot(offset,delta)<0) {
        t=contact;
        normal=unit(add(offset,delta,t));
      }
    }
    if (t===Infinity) {p=add(p,delta); break;}
    p=add(p,delta,Math.max(0,t-.001/mag(delta)));
    if (stop) { actor.pos=p; return true; }
    delta=add(delta,normal,-dot(delta,normal));
    delta=add(vec(),delta,1-t);
  }
  actor.pos=p;
  return false;
}

export const clear = (a,b,r=0) => obstruction(a,sub(b,a),r,false).t===Infinity;

// The room never changes. Cache one half-metre walkability grid per radius.
const grids = new Map();
const cells = Array.from({length:53*41},(_,i)=>vec((i%53)/2-13,0,Math.floor(i/53)/2-10));
function walkGrid(radius) {
  if(!grids.has(radius)) grids.set(radius,cells.map(p=>clear(p,p,radius+.003)));
  return grids.get(radius);
}
function closest(point,grid) {
  const cell=Math.round((point.z+10)*2)*53+Math.round((point.x+13)*2);
  if(grid[cell]) return cell;
  let best=Infinity, result;
  for(let i=0;i<grid.length;i++) {
    if (!grid[i]) continue;
    const d=(point.x-cells[i].x)**2+(point.z-cells[i].z)**2;
    if(d<best) {best=d;result=i;}
  }
  return result;
}

function plan(a,b,r) {
  const grid=walkGrid(r), start=closest(a,grid), end=closest(b,grid);
  const open=new Set([start]), previous=new Map(), cost=new Map([[start,0]]), estimate=new Map([[start,0]]);
  while(open.size) {
    let current, best=Infinity;
    for(const id of open) if(estimate.get(id)<best){current=id;best=estimate.get(id);}
    if(current===end) {
      while(current!==start) {
        if(clear(a,cells[current],r)) return cells[current];
        current=previous.get(current);
      }
      break;
    }
    open.delete(current);
    for (const x of [-1,0,1]) for(const z of [-53,0,53]) {
      const next=current+x+z;
      if (!grid[next] || !grid[current+x] || !grid[current+z]) continue;
      const g=cost.get(current)+(x&&z ? Math.SQRT2 : 1);
      if(g>=(cost.get(next)??Infinity)) continue;
      cost.set(next,g);
      previous.set(next,current);
      estimate.set(next,g+2*mag(sub(cells[next],cells[end])));
      open.add(next);
    }
  }
  return cells[start];
}
export function waypoint(actor,goal,tick) {
  if(clear(actor.pos,goal,actor.r)) { actor.next=null; return goal; }
  if(!actor.next || tick>=actor.replan || mag(sub(actor.pos,actor.next))<.12) {
    actor.next=plan(actor.pos,goal,actor.r);
    actor.replan=tick+15;
  }
  return actor.next;
}

export function cameraRig(hero,portrait,previous=Infinity) {
  const forward=direction(hero.yaw,hero.pitch), right=direction(hero.yaw+Math.PI/2);
  const up=direction(hero.yaw,hero.pitch+Math.PI/2);
  const pivot=add(hero.pos,vec(0,1.48,0));
  const offset=add(add(vec(0,.46),forward,portrait?-3.6:-3.2),right,portrait?.3:.52);
  const max=mag(offset);
  const limit=Math.min(max,obstruction(pivot,offset,.17).t*max-.01);
  const distance=Math.min(limit,Number.isFinite(previous)?previous+(max-previous)*.0918:max);
  const pos=add(pivot,unit(offset),distance);
  const fov=portrait?74:60, reticle=portrait?.43:.48;
  const aim=unit(add(forward,up,(1-2*reticle)*Math.tan(fov*rad/2)));
  const hand=add(add(vec(0,.43),right,.49),forward,1.08);
  const chest=add(hero.pos,vec(0,.93,0));
  const muzzle=add(chest,hand,Math.min(1,Math.max(0,obstruction(chest,hand,.12).t-.02)));
  return {pos,forward,right,up,distance,aim,muzzle,fov,reticle};
}

export function target(camera, actors, mode, aspect, last, assist) {
  const {pos,aim,muzzle}=camera, ray=add(vec(),aim,32);
  let raw=Math.min(1,obstruction(pos,ray).t), direct=null, selected=null, rank=Infinity;
  const cone={touch:10,keyboard:12,mouse:3}[mode]??3;
  for(const actor of actors) {
    const point=center(actor), v=sub(point,pos), length=mag(sub(point,muzzle));
    const t=capsuleTime(pos,ray,actor);
    if(t<raw){raw=t;direct=actor;}
    const depth=dot(camera.forward,v), h=depth*Math.tan(camera.fov*rad/2);
    if(!assist || depth<=0 || length>22 || Math.abs(dot(camera.up,v))>h || Math.abs(dot(camera.right,v))>h*aspect) continue;
    const angle=Math.acos(clamp(dot(unit(v),aim),-1,1))/rad;
    const retain=last===actor.id;
    if(angle>cone+(retain?3:0) || !clear(pos,point) || !clear(muzzle,point,.11)) continue;
    const score=angle+.08*length-(retain?1.5:0);
    if(score<rank || (score===rank && actor.id<selected.id)) {selected=actor;rank=score;}
  }
  const point=selected?center(selected):add(pos,ray,raw);
  const blocked=!selected && !clear(muzzle,point,.11) && (direct || mag(sub(point,muzzle))<3);
  return {actor:blocked?null:selected??direct, assisted:!!selected, blocked:!!blocked, dir:unit(sub(point,muzzle))};
}
