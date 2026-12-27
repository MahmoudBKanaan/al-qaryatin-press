export const style=`
#game-root{--day:#fff8e9;--gold:#ffcd45;--night:#091532;--ice:#82eaff;--gap:clamp(14px,3vmin,32px);--top:max(10px,env(safe-area-inset-top));--left:max(10px,env(safe-area-inset-left));--right:max(10px,env(safe-area-inset-right));--bot:max(10px,env(safe-area-inset-bottom));font:600 16px/1.35 'DM Sans',Arial,sans-serif;letter-spacing:0;color:var(--day);isolation:isolate;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#game-root[lang=ar]{font-family:Fustat,Arial,sans-serif;line-height:1.55}
#game-root *{box-sizing:border-box}
#game-root :is(h1,h2,p){margin:0;font:inherit;color:inherit;letter-spacing:normal}
#game-root [hidden]{display:none!important}
#game-root :is(a,button){border:none;font:inherit;line-height:1.2;letter-spacing:normal;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:10px;text-decoration:none;min-height:46px;padding:10px 18px;border-radius:14px;color:white;background:#20385d;box-shadow:inset 0 0 0 1px #ffffff34;touch-action:manipulation}
#game-root :is(a,button):hover{filter:brightness(1.15)}
#game-root :is(a,button):active{transform:translateY(2px)}
#game-root :is(a,button,select,input):focus-visible{outline:3px solid #4fe2ff;outline-offset:4px}
#game-root :is(a,button).fr-primary{color:#0a1734;background:var(--gold);border:1px solid #ffe38b;box-shadow:0 5px 0 #c47713,0 13px 32px #020d2475;min-height:56px;font-size:1.17em;font-weight:800;padding-inline:26px}
#game-root .fr-screen,#game-root canvas,.fr-pad,.fr-hud,.fr-menu{position:absolute;inset:0;width:100%;height:100%;touch-action:none;outline:none}
.fr-hud,.fr-pad,.fr-screen,#game-root canvas+canvas,.fr-event{pointer-events:none}
.fr-menu{display:flex;align-items:center;justify-content:center;padding:var(--top) var(--right) var(--bot) var(--left);background:#050e26c9;overflow:auto;touch-action:pan-y}
.fr-menu[data-view=ready]{background:linear-gradient(90deg,#06102afc 0%,#081631e8 26%,#08143180 45%,#08143100 68%),linear-gradient(0deg,#050c20c9,transparent 24%)}
[dir=rtl] .fr-menu[data-view=ready]{background:linear-gradient(270deg,#06102afc,#081631e8 26%,#08143180 45%,#08143100 68%),linear-gradient(0deg,#050c20c9,transparent 24%)}
.fr-tools{position:absolute;top:var(--top);left:var(--left);right:var(--right);display:flex;align-items:center;gap:10px;z-index:2}
#game-root .fr-tools>*{background:#081733cf;border-radius:25px;min-height:46px;font-size:14px}
.fr-tools>:first-child{margin-inline-end:auto}
#game-root .fr-icon{width:48px;height:48px;padding:0;pointer-events:auto}
.fr-icon svg,.fr-tools svg,.fr-actions svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.fr-poster{width:100%;padding-inline-start:6vw;align-self:center;text-align:start}
.fr-kicker{display:flex;gap:12px;align-items:center;font:800 13px/1.3 'DM Sans',Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:var(--ice)}
[dir=rtl] .fr-kicker{font-family:Fustat,sans-serif;letter-spacing:0;font-size:16px}
.fr-dots{height:13px;width:58px;background:linear-gradient(90deg,#00ccff 23%,transparent 23% 26%,#ff288e 26% 49%,transparent 49% 52%,#ffcf26 52% 75%,transparent 75% 78%,#e9edf3 78%);transform:skew(-13deg)}
#game-root .fr-poster h1{font-size:min(6.95vw,13.4vh);line-height:.94;letter-spacing:-.065em;font-weight:900;margin:.24em 0;text-shadow:0 .048em 0 #16294d,0 .085em 0 #030a1d}
.fr-poster h1 span{display:block;color:var(--gold)}
#game-root[lang=ar] .fr-poster h1{font-size:min(8.65vw,15vh);letter-spacing:0;line-height:1.05}
#game-root .fr-poster p{font-size:clamp(17px,1.65vw,27px);font-weight:600;color:#e1e9fb}
.fr-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:clamp(16px,4vh,34px)}
.fr-foot{display:flex;position:absolute;bottom:calc(var(--bot) + 1.2vh);inset-inline:calc(6vw + var(--left));align-items:center;justify-content:space-between;gap:1em;font-size:14px;color:#e2edff}
.fr-foot b{color:var(--gold);font:850 19px monospace}
.fr-panel{border:1px solid #ffffff32;border-radius:25px;background:#101f3cf7;box-shadow:0 24px 60px #0007;padding:clamp(18px,3.8vmin,32px);width:min(100%,530px);max-height:100%;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
#game-root .fr-panel h2{font-size:1.7em;line-height:1.4;font-weight:800}
.fr-panel .fr-actions{margin-top:18px;justify-content:center}
.fr-panel .fr-actions>*{flex:auto}
.fr-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #ffffff20}
.fr-row input{accent-color:var(--gold);width:23px;height:23px;cursor:pointer}
.fr-row input[type=range]{width:42%}
.fr-row select{background:#263957;color:white;padding:6px 10px;font:inherit;border-radius:10px;max-width:48%}
.fr-help{font-size:15px;color:#dfeafa;line-height:1.6}
.fr-help .fr-row b{font-weight:800;color:var(--ice);text-align:end}
.fr-files{display:grid;gap:4px;text-align:start;background:#0003;border-radius:14px;margin-top:16px;padding:14px;font:600 clamp(11px,3.1vw,14px) monospace;overflow-wrap:anywhere}
.fr-file{display:flex;gap:10px;align-items:center}
.fr-file strong{border-radius:5px;color:var(--night);padding:2px 5px;white-space:nowrap}
#game-root .fr-receipt{background:var(--day);color:var(--night);border-radius:2px;padding:24px;width:min(430px,100%);border-block:6px dotted #99a0b3;animation:fr-print .45s ease-out;font-size:15px}
.fr-receipt .fr-row{border-color:#9da3ae;border-bottom-style:dashed;padding:6px 0}
.fr-receipt b{font:800 18px monospace}
#game-root h2.fr-stamp,.fr-end{border:4px double currentColor;width:fit-content;transform:rotate(-4deg);margin:8px auto 22px;padding:4px 18px;text-align:center;text-transform:uppercase;color:#067456;font-weight:900;font-size:2em;line-height:1.23}
#game-root h2.fr-bad{color:#bd263f}
.fr-receipt .fr-tip{padding-block:12px;text-align:center}
.fr-receipt center{overflow-wrap:anywhere}
#game-root .fr-receipt .fr-actions{gap:9px;margin-top:6px}
#game-root .fr-receipt .fr-actions>*{font-size:14px;padding:8px 11px;min-height:44px}
#game-root .fr-receipt .fr-primary{flex-basis:100%;margin-bottom:4px;font-size:17px}
@media(max-height:680px){
#game-root .fr-receipt{padding:14px 18px;font-size:14px}
#game-root h2.fr-stamp{margin:4px auto 10px;font-size:1.58em}
.fr-receipt .fr-row{padding:4px 0}
.fr-receipt b{font-size:16px}
.fr-receipt .fr-tip,.fr-record{padding-block:5px;margin:0}
}
@media(max-height:500px) and (min-width:560px){
#game-root .fr-receipt{display:grid;align-items:center;grid-template-columns:1fr 1fr;column-gap:24px;width:min(96%,720px);font-size:13px;padding:10px 16px}
.fr-receipt .fr-row{grid-column:1;grid-row:span 1;padding:2px 0}
#game-root h2.fr-stamp{grid-column:2;grid-row:1/3;font-size:1.5em;margin-block:0}
.fr-receipt center{grid-column:2;grid-row:3/4}
.fr-receipt .fr-record{grid-column:2;grid-row:4/5}
.fr-receipt .fr-tip{grid-column:2;grid-row:5/7}
#game-root .fr-receipt .fr-actions{grid-column:1/-1;flex-wrap:nowrap}
#game-root .fr-receipt .fr-actions>*{flex:1 1 auto;font-size:14px;margin:0}
}
#game-root .fr-menu[data-view=settings] .fr-actions{position:sticky;bottom:0;padding:10px;background:#101f3c;border-radius:16px}
.fr-record{color:#ae4d09;text-align:center;margin:8px}
.fr-right,.fr-left,.fr-middle,.fr-ink,.fr-pad button,.fr-caption,.fr-event,.fr-stick,.fr-wheel,.fr-end,#game-root .fr-skip{position:absolute}
.fr-hud{direction:ltr;font-weight:800;font-variant-numeric:tabular-nums;filter:drop-shadow(0 2px 5px #0005)}
.fr-left,.fr-middle,.fr-right,.fr-ink,.fr-caption,.fr-event{display:flex;align-items:center;gap:10px;background:#081633df;border:1px solid #ffffff45;border-radius:15px;padding:10px 15px}
.fr-left,.fr-middle,.fr-right{top:var(--top);height:48px;white-space:nowrap}
.fr-left{left:var(--left);color:#fd7284}
.fr-left i{width:10vw;max-width:135px;height:10px;border-radius:8px;background:#243456;overflow:hidden}
.fr-left i b,.fr-seals i b{display:block;height:100%;background:currentColor}
.fr-left span{color:white}
.fr-middle,.fr-caption,.fr-ink,.fr-event,.fr-end{left:50%;transform:translateX(-50%)}
.fr-middle{justify-content:center;color:white;flex-wrap:wrap;gap:3px 12px}
.fr-middle b{color:var(--gold)}
.fr-seals{display:flex;gap:3px;width:min(31vw,320px)}
.fr-seals i{width:25%;height:9px;background:#495472}
.fr-seals b{border:1px solid white}
.fr-right{right:var(--right);padding:0 0 0 16px}
.fr-ink{bottom:var(--bot);background:#09142ee8;font-size:14px}
.fr-ink i,.fr-wheel i{background:var(--ink);color:#08122b;display:flex;gap:6px;align-items:center;justify-content:center;min-width:48px;min-height:36px;border-radius:9px;font:900 16px Arial;border:1px solid #fff9}
.fr-ink i:nth-child(4),.fr-wheel i:nth-child(4){color:white}
.fr-ink i.active,.fr-wheel .picked{outline:3px solid white;outline-offset:2px;transform:translateY(-4px)}
.fr-caption,.fr-event{width:max-content;max-width:80vw;bottom:calc(var(--bot) + 76px);text-align:center;justify-content:center;flex-direction:column;gap:3px;font-size:clamp(13px,2.2vh,20px)}
.fr-event{bottom:auto;top:calc(var(--top) + 64px);background:#07142ceb;color:var(--ice);text-align:center}
.fr-end{background:var(--day);top:31%;transform:translateX(-50%) rotate(-5deg);font-size:clamp(22px,4vw,52px)}
#game-root .fr-skip{right:var(--right);bottom:var(--bot);pointer-events:auto}
#game-root .fr-pad button{height:56px;width:56px;min-height:0;padding:0;border:2px solid #fffd;background:#071734c9;border-radius:50%;font:bold 19px Arial;pointer-events:auto;touch-action:none;box-shadow:0 3px 14px #0004}
#game-root .fr-pad [data-pad=fire]{width:68px;height:68px;bottom:calc(20px + var(--bot));right:calc(14px + var(--right));background:#f7f9ff47}
#game-root .fr-pad [data-pad=dash]{bottom:calc(26px + var(--bot));right:calc(98px + var(--right));background:conic-gradient(#152441f2 var(--wait),#067b9cda 0)}
#game-root .fr-pad [data-pad=ink]{bottom:calc(106px + var(--bot));right:calc(20px + var(--right));color:var(--ink);font-size:18px}
#game-root.fr-mirror .fr-pad{transform:scaleX(-1)}
#game-root.fr-mirror .fr-pad button{transform:scaleX(-1)}
#game-root .fr-pad svg{width:30px;height:30px;stroke:white;fill:none;stroke-width:2}
.fr-stick,.fr-wheel{width:108px;height:108px;transform:translate(-50%,-50%);border-radius:50%;background:#0917368c;box-shadow:inset 0 0 0 2px #fff9;display:grid;place-items:center;pointer-events:none}
.fr-stick i{border-radius:50%;width:40px;height:40px;background:#fff9}
.fr-wheel{width:156px;height:156px;background:#091736ed}
.fr-wheel i{position:absolute}
.fr-wheel i:nth-child(1){top:9px}.fr-wheel i:nth-child(2){right:5px}.fr-wheel i:nth-child(3){bottom:7px}.fr-wheel i:nth-child(4){left:5px}
.fr-danger{box-shadow:inset 0 0 0 4px #ff4158,inset 0 0 48px #ff30484d}
.fr-hurt{animation:fr-hit .32s ease-out}
.fr-pulse{animation:fr-light .65s infinite alternate}
#game-root.fr-contrast .fr-hud>*{border:2px solid white;background:#03071a}
#game-root.fr-calm *{animation:none}
#game-root.fr-locked .fr-fallback{display:none}
@keyframes fr-print{from{opacity:0;transform:translateY(-40px)}}
@keyframes fr-light{to{outline:4px solid #ffcf26;outline-offset:3px}}
@keyframes fr-hit{from{box-shadow:inset 0 0 0 6px #ff4058,inset 0 0 120px #ff4058}}
@media(max-width:710px),(max-height:520px){
.fr-left,.fr-middle{font-size:13px;gap:4px;padding:5px 9px}
.fr-right{padding:0}.fr-right>span,.fr-left i,.fr-fallback{display:none}
.fr-caption{max-width:68vw;padding:6px 10px}
.fr-pad:not([hidden])~.fr-caption{bottom:calc(112px + var(--bot));max-width:52vw}
.fr-event{font-size:13px;top:calc(var(--top) + 54px);padding:6px 9px}
.fr-panel{font-size:14px}
.fr-ink{padding:6px;font-size:12px}
}
@media(max-aspect-ratio:1/1){
#game-root .fr-menu[data-view=ready]{background:linear-gradient(0deg,#081431 9%,#081431ec 36%,transparent 64%)}
.fr-poster{text-align:center;align-self:flex-end;padding-inline:0;padding-bottom:8vh}
.fr-kicker,.fr-actions,.fr-foot{justify-content:center}
#game-root .fr-poster h1,#game-root[lang=ar] .fr-poster h1{font-size:min(11vw,7.75vh);line-height:1.1;margin:1.3vh 0}
.fr-poster h1 span{display:inline}
.fr-actions{margin-top:2.4vh;gap:10px}
.fr-foot{font-size:13px}.fr-foot span:last-child{display:none}
.fr-kicker{font-size:11px}
.fr-caption{bottom:calc(28vh + var(--bot))}
.fr-middle{max-width:47vw}
}
@media(max-height:480px) and (min-aspect-ratio:1/1){
.fr-poster{padding-top:6vh;padding-inline-start:4vw}
#game-root .fr-poster h1,#game-root[lang=ar] .fr-poster h1{font-size:12.5vh;margin:.15em 0}
.fr-kicker,.fr-foot{display:none}
#game-root .fr-poster p{font-size:15px}
.fr-actions{margin-top:14px;font-size:14px}
#game-root :is(a,button).fr-primary{min-height:45px;padding-inline:18px}
.fr-pad:not([hidden])~.fr-caption{bottom:var(--bot);max-width:46vw}
}
`;
