(function(){
function go(){var secs=[].slice.call(document.querySelectorAll('#stage>.sw section.s'));if(!secs.length)return;
var L=secs[0];
if(!L.querySelector('.wbg')){var b=document.createElement('div');b.className='wbg';b.innerHTML='<i></i>';L.insertBefore(b,L.firstChild)}
var w=L.querySelector('.xlgw')||(L.querySelector('img.lgo:not(.meta img)'));var col=L.querySelector('.cbar')&&L.querySelector('.cbar').parentElement;
if(col&&!col.querySelector('.wtag')&&!document.documentElement.classList.contains('wn')){var t=document.createElement('div');t.className='wtag';t.innerHTML='We don\u2019t just do marketing.<b>We drive growth<i>.</i></b>';col.insertBefore(t,col.querySelector('.cbar'))}
if(!L.querySelector('.winfo')){var f=document.createElement('div');f.className='winfo';f.innerHTML='<div><b>Strategy</b>Brand &amp; go-to-market</div><div><b>Content</b>Creative that performs</div><div><b>Performance</b>Paid media &amp; analytics</div><div><b>Markets</b>Saudi Arabia, Egypt &amp; the GCC</div>';L.appendChild(f)}
secs.slice(1).forEach(function(s){if(!s.querySelector(':scope>.wsk')){var k=document.createElement('div');k.className='wsk';s.insertBefore(k,s.firstChild)}});
L.classList.add('win');
if(!('IntersectionObserver' in window)){secs.forEach(function(s){s.classList.add('win')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('win');io.unobserve(e.target)}})},{threshold:.18});
secs.slice(1).forEach(function(s){io.observe(s)})}
if(document.readyState==='complete')setTimeout(go,30);else addEventListener('load',function(){setTimeout(go,30)})})();
;(function(){
function go(){var secs=[].slice.call(document.querySelectorAll('#stage>.sw section.s'));if(!secs.length)return;var L=secs[0],C=secs[secs.length-1];
if(!L.querySelector('.nmoon')){var b=L.querySelector('.wbg');var h='<div class="nmoon"></div><div class="nglow p"></div><div class="nglow c"></div>';if(b)b.insertAdjacentHTML('afterend',h);else L.insertAdjacentHTML('afterbegin',h)}
if(C&&!C.querySelector('.nrope')){var d=document.createElement('div');d.className='nrope';d.innerHTML='<div class="sw2"><i class="r"></i><img src="img/n-santarope.webp" alt="" decoding="async"></div>';var c=C.querySelector('.cnt');c?C.insertBefore(d,c):C.appendChild(d)}}
if(document.readyState==='complete')setTimeout(go,60);else addEventListener('load',function(){setTimeout(go,60)})})();
;(function(){
var lite=matchMedia('(pointer:coarse),(max-width:1199px)').matches,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function cv(s){var c=document.createElement('canvas');c.width=c.height=s;return c}
function soft(s){var c=cv(s),g=c.getContext('2d'),r=s/2,q=g.createRadialGradient(r,r,0,r,r,r);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.85)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,s,s);return c}
/* six-armed snow crystals, three designs */
function crystal(k){var s=96,c=cv(s),g=c.getContext('2d');g.translate(s/2,s/2);g.strokeStyle='#fff';g.lineCap='round';g.shadowColor='rgba(200,225,255,.9)';g.shadowBlur=4;
for(var i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);g.lineWidth=3.4;g.beginPath();g.moveTo(0,0);g.lineTo(0,-40);g.stroke();g.lineWidth=2.6;
var b=k===0?[[16,9],[27,11]]:k===1?[[12,7],[21,11],[31,7]]:[[24,13]];
b.forEach(function(v){g.beginPath();g.moveTo(-v[1],-v[0]-v[1]*.75);g.lineTo(0,-v[0]);g.lineTo(v[1],-v[0]-v[1]*.75);g.stroke()});
if(k===2){g.beginPath();g.moveTo(0,-13);g.lineTo(11.3,-6.5);g.stroke()}g.restore()}return c}
function go(){if(document.getElementById('nsnow'))return;var c=cv(1);c.id='nsnow';document.body.appendChild(c);
var x=c.getContext('2d'),D=Math.min(devicePixelRatio||1,lite?1.5:2),W,H,F=[],S=soft(32),K=[crystal(0),crystal(1),crystal(2)];
function size(){var w=c.clientWidth,h=c.clientHeight;if(w===W&&h===H)return;W=w;H=h;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}size();
function R(a,b){return a+Math.random()*(b-a)}
/* t: 0 far dust, 1 soft flakes, 2 crystals */
function mk(t,y){var r=t===0?R(1.2,2):t===1?R(2.2,4.2):R(6,lite?11:15);return{t:t,r:r,x:R(0,W),y:y==null?R(0,H):y,v:t===0?R(.25,.45):t===1?R(.5,.95):R(.55,.95),a:t===0?R(.35,.6):t===1?R(.6,.95):R(.45,.85),p:R(0,6.28),q:R(.005,.014),w:t===2?R(.3,.6):R(.15,.45),o:R(0,6.28),s:R(-.008,.008),k:K[Math.floor(R(0,3))]}}
[lite?22:55,lite?26:64,lite?12:30].forEach(function(n,t){while(n--)F.push(mk(t))});
function draw(d){x.clearRect(0,0,W,H);for(var i=0;i<F.length;i++){var f=F[i];f.p+=f.q*d;f.y+=f.v*d;f.x+=(Math.sin(f.p)*f.w+.08)*d;f.o+=f.s*d;
if(f.y>H+16)f=F[i]=mk(f.t,-16);if(f.x>W+16)f.x=-16;else if(f.x<-16)f.x=W+16;x.globalAlpha=f.a;
if(f.t===2){x.save();x.translate(f.x,f.y);x.rotate(f.o);x.drawImage(f.k,-f.r,-f.r,f.r*2,f.r*2);x.restore()}else x.drawImage(S,f.x-f.r*1.3,f.y-f.r*1.3,f.r*2.6,f.r*2.6)}x.globalAlpha=1}
addEventListener('resize',function(){size();if(still)draw(0)});if(still){draw(0);return}
var on=true,last=0;function loop(t){if(!on)return;requestAnimationFrame(loop);if(lite&&t-last<30)return;var d=Math.min(50,t-last||16)/16;last=t;draw(d)}
requestAnimationFrame(loop);document.addEventListener('visibilitychange',function(){var v=!document.hidden;if(v&&!on){on=true;last=0;requestAnimationFrame(loop)}else on=v})}
function ride(){var L=document.querySelector('#stage>.sw:first-child section.s');if(!L||L.querySelector('.nride'))return;var d=document.createElement('div');d.className='nride';var h='<div class="rddr"><i class="rdsh"></i><div class="rdgl"><img src="img/n-ride.webp" alt="" decoding="async"></div>';
/* powder kicked up behind each hoof */
[[6,88],[13,95],[60,86],[95,76]].forEach(function(f,n){for(var i=0;i<(lite?4:7);i++){var z=(lite?5:8)+Math.random()*(lite?9:17);h+='<b class="rdpf" style="left:'+(f[0]+Math.random()*7).toFixed(1)+'%;top:'+(f[1]+Math.random()*4).toFixed(1)+'%;width:'+z.toFixed(0)+'px;height:'+z.toFixed(0)+'px;--px:'+(20+Math.random()*(lite?45:85)).toFixed(0)+'px;--py:-'+(8+Math.random()*(lite?28:55)).toFixed(0)+'px;animation-delay:-'+(n*.32+Math.random()*.9).toFixed(2)+'s"></b>'}});
d.innerHTML=h+'</div>';L.appendChild(d)}
if(document.readyState==='complete')setTimeout(ride,80);else addEventListener('load',function(){setTimeout(ride,80)});
if(document.readyState!=='loading')go();else addEventListener('DOMContentLoaded',go)})();
;