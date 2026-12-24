/* Soft Christmas music: starts on the first touch (browsers block sound before that), with a mute button */
(function(){
var A,want=true,started=false,B,fade,holdVid=false;try{want=localStorage.getItem('ltdm-music')!=='off'}catch(e){}
var css=document.createElement('style');css.textContent='.mus{position:fixed;z-index:60;top:18px;right:40px;width:42px;height:42px;border-radius:13px;border:1px solid rgba(150,200,255,.4);background:rgba(12,40,100,.72);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent;transition:background .3s,border-color .3s}.mus:hover{background:#D1001F;border-color:#D1001F}.mus:focus-visible{outline:2px solid #fff;outline-offset:3px}.mus span{display:flex;align-items:center;gap:3px;height:16px}.mus i{width:3px;height:100%;border-radius:2px;background:currentColor;transform:scaleY(.25);transform-origin:50% 50%}.mus.on i{animation:mus 1.1s ease-in-out infinite alternate}.mus.on i:nth-child(2){animation-delay:-.7s}.mus.on i:nth-child(3){animation-delay:-.35s}.mus.on i:nth-child(4){animation-delay:-.9s}.mus:not(.on)::after{content:"";position:absolute;width:24px;height:2px;border-radius:2px;background:#fff;transform:rotate(-45deg);box-shadow:0 0 0 1.5px rgba(12,40,100,.9)}@keyframes mus{from{transform:scaleY(.25)}to{transform:scaleY(1)}}@media (max-width:1199px),(max-height:500px){.mus{top:11px;right:76px}}@media (max-width:359px){.mus{top:74px;right:16px}}@media (prefers-reduced-motion:reduce){.mus.on i{animation:none;transform:scaleY(.7)}}';
document.head.appendChild(css);
function ui(){if(!B)return;B.classList.toggle('on',want);var t=want?'Turn music off':'Turn music on';B.setAttribute('aria-label',t);B.title=t;B.setAttribute('aria-pressed',want)}
function audio(){if(!A){A=new Audio('audio/jingle.mp3');A.loop=true;A.preload='auto';A.volume=0}return A}
function to(v,done){clearInterval(fade);fade=setInterval(function(){var d=v-A.volume;if(Math.abs(d)<.03){A.volume=v;clearInterval(fade);done&&done()}else A.volume=Math.max(0,Math.min(1,A.volume+(d>0?.025:-.06)))},50)}
function play(){if(!want||holdVid||document.hidden)return;var p=audio().play();if(p)p.then(function(){started=true;off();to(.6)}).catch(function(){})}
function stop(){if(A&&!A.paused)to(0,function(){A.pause()})}
var ev=['pointerup','touchend','click','keydown'];function first(e){if(e.target&&e.target.closest&&e.target.closest('.mus'))return;play()}
function off(){ev.forEach(function(n){removeEventListener(n,first,true)})}
ev.forEach(function(n){addEventListener(n,first,true)});
/* step aside while a video with sound is playing */
function vids(){var h=[].some.call(document.querySelectorAll('video'),function(v){return !v.paused&&!v.ended&&!v.muted&&v.volume>0});if(h===holdVid)return;holdVid=h;if(h)stop();else if(started)play()}
['play','pause','ended','volumechange','emptied'].forEach(function(n){document.addEventListener(n,function(e){if(e.target&&e.target.tagName==='VIDEO')setTimeout(vids,60)},true)});
document.addEventListener('visibilitychange',function(){if(document.hidden){if(A&&!A.paused){clearInterval(fade);A.pause()}}else if(started)play()});
window.ltdmMusic=play;
function go(){B=document.createElement('button');B.type='button';B.className='mus';B.innerHTML='<span><i></i><i></i><i></i><i></i></span>';B.onclick=function(){if(want&&!started){play();return}want=!want;try{localStorage.setItem('ltdm-music',want?'on':'off')}catch(e){}ui();want?play():stop()};document.body.appendChild(B);ui();play()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
