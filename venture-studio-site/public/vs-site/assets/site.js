(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))},still=matchMedia('(prefers-reduced-motion: reduce)').matches,IO='IntersectionObserver' in window;
var R=$('.reveal,.reveal-left,.reveal-right,.gc-in');
if(!IO||still){R.forEach(function(e){e.classList.add('visible')})}
else{var o=new IntersectionObserver(function(es){es.forEach(function(t){if(t.isIntersecting){t.target.classList.add('visible');o.unobserve(t.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
R.forEach(function(e){if(e.getBoundingClientRect().top>=innerHeight){e.classList.add('pre');o.observe(e)}else e.classList.add('visible')})}
var s=document.getElementById('statrow');
if(s){var run=function(){$('.counter',s).forEach(function(e){var n=+e.dataset.target||0,b=null;if(still){e.textContent=n;return}requestAnimationFrame(function f(t){b=b||t;var p=Math.min((t-b)/900,1);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(f)})})};
if(!IO)run();else{var c=new IntersectionObserver(function(es){es.forEach(function(t){if(t.isIntersecting){run();c.disconnect()}})},{threshold:.3});c.observe(s)}}
var B=$('section[data-bg]');
if(B.length){var tint=function(){var m=innerHeight*.5;for(var i=0;i<B.length;i++){var r=B[i].getBoundingClientRect();if(r.top<=m&&r.bottom>=m){document.body.style.backgroundColor=B[i].dataset.bg;return}}};tint();addEventListener('scroll',tint,{passive:true})}
var d=document.getElementById('star3d'),im=d&&d.querySelector('img');
if(im){for(var r=1;r<48;r++){var i=r/47,k=im.cloneNode();k.style.transform='translateZ('+(-44*i).toFixed(2)+'px)';k.style.filter='brightness(0) invert(1) brightness('+(.92-.5*i).toFixed(3)+')';d.appendChild(k)}im.style.transform='translateZ(0)';im.style.filter='brightness(0) invert(1)'}
var v=document.querySelector('.hero-bg-video');if(v){v.muted=true;var gone=false,roll0=function(){if(gone)return;gone=true;v.preload='auto';var pl=v.play();pl&&pl.catch&&pl.catch(function(){})};if(document.readyState==='complete')roll0();else{addEventListener('load',roll0);setTimeout(roll0,5000)}}
$('.faq-q').forEach(function(q){q.addEventListener('click',function(){var it=q.closest('.faq-item');if(it)q.setAttribute('aria-expanded',it.classList.toggle('open'))})});
$('.acc-q').forEach(function(q){q.addEventListener('click',function(){var it=q.closest('.acc-item');if(!it)return;var on=it.classList.contains('open'),y=q.getBoundingClientRect().top;$('.acc-item.open',it.closest('.acc')).forEach(function(x){x.classList.remove('open');var b=x.querySelector('.acc-q');b&&b.setAttribute('aria-expanded','false')});if(!on){it.classList.add('open');q.setAttribute('aria-expanded','true')}y=q.getBoundingClientRect().top-y;y&&scrollBy({top:y,behavior:'instant'})})});
$('.tm-toggle').forEach(function(q){q.addEventListener('click',function(){var c=q.closest('.tm-card');c&&c.classList.toggle('open')})});
var T=$('#investment-team .systems-team-card');
T.forEach(function(n){n.addEventListener('click',function(e){if(e.target.closest('a'))return;var on=!n.classList.contains('open');T.forEach(function(x){x.classList.remove('open');var b=x.querySelector('.stbio-toggle');b&&b.setAttribute('aria-expanded','false')});if(on){n.classList.add('open');var b=n.querySelector('.stbio-toggle');b&&b.setAttribute('aria-expanded','true')}})});
var Q=$('.qtab'),X=$('.qtext');
Q.forEach(function(q){q.addEventListener('click',function(){Q.forEach(function(e){e.classList.toggle('active',e===q)});X.forEach(function(e){e.classList.toggle('active',e.dataset.q===q.dataset.q)})})});
var w=document.getElementById('wcarousel');
if(w){w.innerHTML+=w.innerHTML;var C=$('.wcard',w),h=C.length/2,L=0,x=0,at=0,nud=0,hov=false,vis=false,raf=0,m=function(){L=C[h].offsetLeft-C[0].offsetLeft};C.slice(h).forEach(function(e){e.setAttribute('aria-hidden','true');e.tabIndex=-1});m();addEventListener('resize',m);
var st=function(){return C[0].getBoundingClientRect().width+22},N=document.getElementById('wNext'),P=document.getElementById('wPrev');N&&N.addEventListener('click',function(){nud+=st()});P&&P.addEventListener('click',function(){nud-=st()});
var z=document.querySelector('.wstrip');z.addEventListener('pointerenter',function(){hov=true});z.addEventListener('pointerleave',function(){hov=false});
var go=function(now){raf=0;if(!vis)return;now=now||0;var dt=Math.min(50,now-at);at=now;if(hov&&Math.abs(nud)<=.5){x=w.scrollLeft;raf=requestAnimationFrame(go);return}if(!hov&&!still)x+=.036*dt;if(Math.abs(nud)>.5){var g=nud*.12;x+=g;nud-=g}if(L){while(x>=L)x-=L;while(x<0)x+=L}w.scrollLeft=x;raf=requestAnimationFrame(go)};
if(IO)new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(go)}).observe(z);else{vis=true;go()}}
$('.dd-trigger').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',on);b.closest('.nav-dd').classList.toggle('open',on)})});
})();
(function(){
var g=document.querySelector('.holdco-grid');if(!g||matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
var H=[].slice.call(g.querySelectorAll('.hc:not(.hc-go)')),order=[1,3,5,0,6,2,4],k=0,t=0,seen=false,held=false,set=function(e){H.forEach(function(x){x.classList.toggle('wake',x===e)})};
var next=function(){clearTimeout(t);if(!seen||held)return;set(H[order[k++%7]]);t=setTimeout(function(){set(null);t=setTimeout(next,500)},2600)};
new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen){clearTimeout(t);t=setTimeout(next,700)}else{clearTimeout(t);set(null)}},{threshold:.25}).observe(g);
g.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){held=true;clearTimeout(t);set(null)}});g.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){held=false;clearTimeout(t);t=setTimeout(next,1200)}});
g.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;var c=e.target.closest('.hc:not(.hc-go)');if(c){clearTimeout(t);set(c);t=setTimeout(next,4200)}});
})();
(function(){
var side=document.querySelector('.star-side'),row=document.getElementById('statrow'),star=side&&side.querySelector('.star3d');if(!star||!row||!('IntersectionObserver' in window))return;
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(hover: none)').matches,W=560,H=500,cx=W/2,cy=H/2,TAU=Math.PI*2,d=Math.min(2,Math.max(1,devicePixelRatio||1)),i;
var mk=function(c){var e=document.createElement('canvas');e.className=c;e.width=W*d;e.height=H*d;return e},cv=mk('dots'),sl=mk('slots'),x=cv.getContext('2d');if(!x)return;
var fly=document.createElement('div'),NF=+(side.getAttribute('data-faces')||0),IN=8;fly.className='fly'+(still?' still':'');fly.setAttribute('aria-hidden','true');fly.setAttribute('data-f','0');
var ring=function(n,R,o,z,cls,q){if(n<1)return '';for(var s='<span class="orb '+cls+'">',j=0;j<n;j++)s+='<span class="it" style="--a:'+(o+j*360/n).toFixed(2)+'deg;--r:'+R+';--z:'+z+';--k:'+j+'"><span class="up"><i class="'+q(j)+'"></i></span></span>';return s+'</span>'};
var h='<span class="fs f1">'+ring(NF-IN,213,11,51,'cc',function(j){return 'pf" style="--n:'+(IN+j)})+ring(NF?IN:0,111,0,72,'cw',function(j){return 'pf" style="--n:'+j})+'</span><span class="fs f3">'+ring(9,208,0,72,'',function(j){return 'pl" style="--n:'+j})+'</span><span class="fs f4">';
var co=['dtd','nexus','ga','tradewing','ecard','focus'],P=[],A;
for(i=0;i<11;i++){A=(i+.5)/11*TAU-Math.PI/2;P.push([Math.cos(A)*238,Math.sin(A)*217,0]);h+='<span class="wn mut" style="--x:'+P[i][0].toFixed(1)+';--y:'+P[i][1].toFixed(1)+';--k:'+i+'"><i style="--n:'+i+'"></i></span>'}
for(i=0;i<6;i++){A=i/6*TAU-Math.PI/2;P.push([Math.cos(A)*141,Math.sin(A)*128,1]);h+='<span class="wn co" style="--x:'+P[11+i][0].toFixed(1)+';--y:'+P[11+i][1].toFixed(1)+';--k:'+i+'"><i class="wl wl-'+co[i]+'"></i></span>'}
fly.innerHTML=h+'</span><span class="hub"></span>';fly.insertBefore(cv,fly.firstChild);fly.insertBefore(sl,cv);side.insertBefore(fly,star);fly.lastChild.appendChild(star);
var an=star.getAnimations?star.getAnimations()[0]:null,ang=function(){return an?((an.currentTime||0)%26000)/26000*TAU:0};
var g8=sl.getContext('2d'),RG=25,CO=['#1D3B49','#1D3B49','#38596A','#38596A','#B5502D','#E8906B','#F5C0A6','#F7F4EE'],BD=null,r8=0,t8=0,p8=-9;
function board(){if(BD)return;BD=[];var st=151/RG,c=[],q,tot=0,j,m;for(q=0;q<RG;q++){c[q]=Math.round(8000*(94+st*(q+.5))/(RG*169.5)/8)*8;tot+=c[q]}for(q=RG-1;tot!==8000;q=q?q-1:RG-1){j=tot<8000?8:-8;c[q]+=j;tot+=j}
for(q=0;q<RG;q++){var r=94+st*(q+.5),w=Math.PI*r/c[q]*.76,l=(st-1.3)/2,L=[];for(m=0;m<c[q];m++){var t=(m+.5)/c[q]*TAU,sn=Math.sin(t),cs=-Math.cos(t),v=Math.abs((t*8/TAU)%1-.5)*2,X=r*sn,Y=r*cs;L.push([q/RG+(1-v)*.5,X+w*cs-l*sn,Y-w*sn-l*cs,X-w*cs-l*sn,Y+w*sn-l*cs,X-w*cs+l*sn,Y+w*sn+l*cs,X+w*cs+l*sn,Y-w*sn+l*cs])}BD.push(L)}}
function weave(t){r8=0;if(now!==2)return;var k=still?99:(t-t8)/1000,p=still?0:k<3?-1.15*Math.pow(1-k/3,3):(k-3)/18,pq=Math.floor(p*50)/50,q,n,i,c;if(!still)sl.style.rotate=(ang()*360/TAU).toFixed(2)+'deg';
if(k<1.75||pq!==p8){p8=pq;g8.setTransform(1,0,0,1,0,0);g8.clearRect(0,0,sl.width,sl.height);for(q=0;q<RG;q++){var e=(k-q*.032)/.85;if(e<=0)continue;e=e>1?1:1-Math.pow(1-e,4);g8.setTransform(d,0,0,d,W/2*d,H/2*d);g8.rotate((q%2?1:-1)*.55*(1-e));e=.42+.58*e;g8.scale(e,e);var by=[[],[],[],[],[],[],[],[]];for(n=0;n<BD[q].length;n++){i=BD[q][n];c=(i[0]-pq)%1;by[(c<0?c+1:c)*8|0].push(i)}
for(c=0;c<8;c++)if(by[c].length){g8.fillStyle=CO[c];g8.beginPath();for(n=0;n<by[c].length;n++){i=by[c][n];g8.moveTo(i[1],i[2]);g8.lineTo(i[3],i[4]);g8.lineTo(i[5],i[6]);g8.lineTo(i[7],i[8])}g8.fill()}}}
if(on&&!still)r8=requestAnimationFrame(weave)}
var io=function(e){e=e<0?0:e>1?1:e;return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},ou=function(e){e=e<0?0:e>1?1:e;return 1-Math.pow(1-e,3)};
var coin=document.createElement('canvas');coin.width=coin.height=Math.ceil(30*d);(function(g){g.scale(d*1.25,d*1.25);var c=function(a,b,r,f){g.fillStyle=f;g.beginPath();g.arc(a,b,r,0,TAU);g.fill()};c(12.6,13.2,10.4,'#7A3118');c(12,12,10.4,'#E8906B');g.save();g.beginPath();g.arc(12,12,10.4,0,TAU);g.clip();g.fillStyle='#D57850';g.beginPath();g.moveTo(15,0);g.lineTo(24,0);g.lineTo(24,24);g.lineTo(7,24);g.fill();g.restore();g.strokeStyle='#FFFDF8';g.lineWidth=1.8;g.beginPath();g.moveTo(9.6,18.4);g.lineTo(9.6,6.6);g.lineTo(12.6,6.6);g.arc(12.6,9.9,3.3,-Math.PI/2,Math.PI/2);g.lineTo(9.6,13.2);g.stroke();g.lineWidth=1.15;g.beginPath();g.moveTo(5.4,8.7);g.lineTo(19,8.7);g.moveTo(5.4,11.2);g.lineTo(19,11.2);g.stroke()})(coin.getContext('2d'));
var now=0,t0=0,old=0,tx=0,oldk=0,run=0,on=false,timer=0,held=false,cells=[].slice.call(row.children);
var draw={0:function(){return false},
1:function(k){var R=[[111,190,.2],[213,310,.36]],e,n,z=0;R.forEach(function(q){e=ou((k-q[2])/.8);if(e<=0)return;for(n=0;n<q[1];n++,z++){var t=n/q[1]*TAU,b=n%10===0,r=q[0]*e;x.fillStyle=b?'#E8906B':'#6E8D9A';x.beginPath();x.arc(cx+r*Math.cos(t),cy+r*Math.sin(t),b?1.9:.95,0,TAU);x.fill()}});return k<1.3},
2:function(){return false},
3:function(k){var e=io((k-.6)/.7),f=1-ou((k-1.35)/.5),n;if(e>0){x.lineCap='round';x.strokeStyle='#38596A';x.lineWidth=1.6;x.beginPath();x.arc(cx,cy,208,-Math.PI/2,-Math.PI/2+TAU*e);x.stroke();if(f>0){x.globalAlpha=f;x.strokeStyle='#B5502D';x.lineWidth=7;x.beginPath();x.arc(cx,cy,208,-Math.PI/2,-Math.PI/2+TAU*e);x.stroke();x.globalAlpha=1}}
var turn=k>3.4?(k-3.4)*TAU/26:0;for(n=0;n<100;n++){var o=((n*37)%100)/100,s=n/100*TAU-Math.PI/2,p=io((k-1.35-o*.35)/.7),q=io((k-2.4-o*.45)/.75);if(k<1.35+o*.1)continue;var m=(n*37)%100,r1=4.3*Math.sqrt(m),t1=m*2.4,ax=208*Math.cos(s+p*.9)*(1-p)+r1*Math.cos(t1)*p,ay=208*Math.sin(s+p*.9)*(1-p)+r1*Math.sin(t1)*p,inn=m<45,R=inn?119:145,t2=(inn?m/45:(m-45)/55)*TAU+turn,X=ax+(R*Math.cos(t2)-ax)*q,Y=ay+(R*Math.sin(t2)-ay)*q,z=19.5*Math.min(1,(k-1.35-o*.1)/.15);x.drawImage(coin,cx+X-z/2,cy+Y-z/2,z,z)}return true},
4:function(k){P.forEach(function(p,n){var c=p[2],e=ou((k-(c?.2+(n-11)*.05:.45+n*.045))/.7);if(e<=0)return;x.strokeStyle=c?'#E8906B':'#38596A';x.lineWidth=c?2:1.5;x.beginPath();var f=54/Math.hypot(p[0],p[1]);if(e<f)return;x.moveTo(cx+p[0]*f,cy+p[1]*f);x.lineTo(cx+p[0]*e,cy+p[1]*e);x.stroke()});return k<1.7}};
function frame(t){run=0;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);var g=(t-tx)/330,busy=false,k=still?99:(t-t0)/1000;
if(old&&g<1&&!still){var e=1-io(g);x.save();x.translate(cx,cy);x.scale(e,e);x.translate(-cx,-cy);x.globalAlpha=e;draw[old](oldk);x.restore();busy=true}
if(k>0){x.save();busy=draw[now](k)||busy;x.restore()}else busy=true;if(busy&&on&&!still)go()}
function go(){run||(run=requestAnimationFrame(frame))}
function show(n){var t=performance.now(),k=(t-t0)/1000;if(n===now&&t0)return;old=k>0?now:0;oldk=k;tx=t;now=n;t0=t+(old?240:0);if(n===2){board();t8=t+(old?160:0);p8=-9;r8||(r8=requestAnimationFrame(weave))}fly.setAttribute('data-f',n);fly.classList.toggle('late',!!old);cells.forEach(function(c,q){c.classList.toggle('now',q===n-1)});go()}
var left=4,first=true;function tour(w){clearTimeout(timer);if(still||!on||held||(!left&&!touch&&!now))return;timer=setTimeout(function(){var n=now===4||(!left&&!touch)?0:now+1;if(n)left=Math.max(0,left-1);show(n);tour()},w||(now?(now===2?5600:5000):2600))}
new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting;fly.classList.toggle('off',!on);if(on){if(first){first=false;fly.classList.add('live')}go();if(now===2)r8||(r8=requestAnimationFrame(weave));tour()}else clearTimeout(timer)},{threshold:.3}).observe(side);
var back=0,take=function(n){held=true;left=0;clearTimeout(timer);clearTimeout(back);show(n)},give=function(){held=false;clearTimeout(back);back=setTimeout(function(){if(!held)show(0)},450)};
var kb=false;addEventListener('keydown',function(e){kb=true;if(e.key==='Escape'&&row.contains(document.activeElement)){held=false;show(0)}});addEventListener('pointerdown',function(){kb=false});
cells.forEach(function(c,q){c.tabIndex=0;c.setAttribute('role','group');['num','lbl'].forEach(function(k){var p=c.querySelector('.'+k);p.id=p.id||'st-'+k+q});c.setAttribute('aria-labelledby','st-num'+q+' st-lbl'+q);c.addEventListener('focus',function(){if(kb)take(q+1)});c.addEventListener('blur',function(){if(held&&kb)give()});c.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&!first)take(q+1)});c.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')give()});c.addEventListener('click',function(){if(held)return;clearTimeout(timer);show(now===q+1?0:q+1);tour(8000)})});
})();
(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,L=[].slice.call(document.querySelectorAll('.lv,.coz'));
var rest=function(e,go){if(!e.getAnimations)return;e.getAnimations({subtree:true}).forEach(function(a){if(!a.effect||!a.animationName||a.effect.getComputedTiming().iterations!==Infinity)return;if(go){if(a.playState==='paused')a.play()}else a.pause()})};
var brisk=function(e){if(!e.getAnimations)return;var late=0,end=0,A=[];e.getAnimations({subtree:true}).forEach(function(a){if(!a.effect||!a.animationName||!a.effect.updateTiming)return;var c=a.effect.getComputedTiming(),x={a:a,d:c.delay,n:c.iterations,u:c.duration,s:c.iterations===Infinity};A.push(x);if(!x.s){late=Math.max(late,x.d);end=Math.max(end,x.d+x.u*x.n)}});
if(end<=1000&&!A.some(function(x){return x.s&&x.d>1000}))return;var k=late>450?450/late:1;
A.forEach(function(x){if(x.s){if(x.d>1000)x.a.effect.updateTiming({delay:900});return}var d=Math.max(0,x.d*k);x.a.effect.updateTiming({delay:d,duration:Math.min(x.u,(1000-d)/x.n)})})};
if(!still&&'IntersectionObserver' in window&&L.length){L.forEach(function(e){e.classList.add('arm')});var o=new IntersectionObserver(function(es){es.forEach(function(t){var e=t.target;e.classList.toggle('run',t.isIntersecting);if(e.classList.contains('on'))rest(e,t.isIntersecting);if(t.intersectionRatio>=.14||t.intersectionRect.height>innerHeight*.25){if(!e.classList.contains('on')){e.classList.add('on');brisk(e);setTimeout(function(){e.classList.add('ready')},1000)}}})},{threshold:[0,.14,.3]});L.forEach(function(e){o.observe(e)})}
var T=[].slice.call(document.querySelectorAll('main .tone'));
if(still||!T.length)return;
var col=function(e){var c=getComputedStyle(e).backgroundColor;return c==='rgba(0, 0, 0, 0)'||c==='transparent'?null:c},all=[].slice.call(document.querySelectorAll('main section'));
var C=all.map(function(e){return e.dataset.end||col(e)}),W=T.filter(function(e){var i=all.indexOf(e),a=i>0?C[i-1]:null;if(!a||a===C[i]||e.getBoundingClientRect().top<innerHeight)return false;e.style.setProperty('--from',a);e.classList.add('wipe');return true}),tick=0;
var f=function(){tick=0;W=W.filter(function(e){var r=e.getBoundingClientRect(),k=(innerHeight*.94-r.top)/(innerHeight*.52);if(k<=0)return true;if(k>=1){e.classList.remove('wipe');return false}var R=Math.hypot(r.width/2,Math.min(r.height,innerHeight));e.style.setProperty('--r',(R*k*k*(3-2*k)).toFixed(1));return true});if(!W.length)removeEventListener('scroll',q)},q=function(){tick||(tick=requestAnimationFrame(f))};
addEventListener('scroll',q,{passive:true});f()
})();
(function(){
var w=document.querySelector('[data-gap]');if(!w||matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
var T=[].slice.call(w.querySelectorAll('.t:not(.new)')),nw=w.querySelector('.new'),P=160,pos=T.map(function(_,i){return i}),gap=15,on=false,t=0,last=-1,busy=false;
var put=function(i){var c=pos[i]%4-i%4,r=(pos[i]>>2)-(i>>2);T[i].style.transform='translate('+c*P+'px,'+r*P+'px)'};
var near=function(){var c=gap%4,r=gap>>2,o=[];if(c)o.push(gap-1);if(c<3)o.push(gap+1);if(r)o.push(gap-4);if(r<3)o.push(gap+4);return o};
var slide=function(cell){var i=pos.indexOf(cell);if(i<0)return;last=gap;pos[i]=gap;gap=cell;put(i)};
var hide=function(){nw.classList.remove('drop');nw.classList.add('up')},drop=function(){var c=gap%4-3,r=(gap>>2)-3;nw.style.setProperty('transition','none');nw.classList.add('up');void nw.getBoundingClientRect();nw.style.removeProperty('transition');nw.classList.remove('up');nw.classList.add('drop');nw.style.transform='translate('+c*P+'px,'+r*P+'px)'};
var out=function(){nw.classList.add('drop');nw.style.transform='translate('+((gap%4-3)*P)+'px,'+((gap>>2)-3)*P+'px) scale(0)'};
var k=3,step=function(){clearTimeout(t);if(!on)return;var m=k%9;k++;if(m<5){var o=near().filter(function(x){return x!==last});slide(o[(k*7+gap)%o.length]);t=setTimeout(step,k<6?300:m===4?750:620)}else if(m===5){busy=true;drop();t=setTimeout(step,3600)}else if(m===6){out();t=setTimeout(step,900)}else{if(m===7){nw.style.transform='';hide();busy=false}t=setTimeout(step,200)}};
hide();new IntersectionObserver(function(e){on=e[0].isIntersecting;clearTimeout(t);if(on)t=setTimeout(step,k<6?120:500)},{threshold:.35}).observe(w);
T.forEach(function(e,i){e.addEventListener('click',function(){if(busy)return;if(near().indexOf(pos[i])>=0){clearTimeout(t);slide(pos[i]);k=0;t=setTimeout(step,3200)}})});
})();
(function(){
if(!('IntersectionObserver' in window))return;
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('[data-steps]'),function(h){
var R=[].slice.call(h.querySelectorAll(h.dataset.steps)),n=R.length,mode=h.dataset.lead,tap=mode==='tap',auto=still||tap?0:+h.dataset.auto||0;
var cur=-1,left=0,held=false,seen=false,t=0,tick=0;
if(!n)return;
h.style.setProperty('--auto',auto+'ms');
var set=function(i){if(i===cur)return;cur=i;h.dataset.s=i+1;R.forEach(function(r,k){r.classList.toggle('is-lit',k===i);r.classList.toggle('is-past',k<i)})};
var near=function(){tick=0;if(!seen||held||auto||tap)return;
  var m=innerHeight*.5,b=0,best=1e9;
  R.forEach(function(r,k){var q=r.getBoundingClientRect(),d=q.top>m?q.top-m:q.bottom<m?m-q.bottom:0;if(d<best){best=d;b=k}});set(b)};
var ask=function(){tick||(tick=requestAnimationFrame(near))};
var play=function(){clearTimeout(t);var on=!!(auto&&seen&&!held&&left>0);h.classList.toggle('is-play',on);
  if(on)t=setTimeout(function(){left--;set((cur+1)%n);play()},auto)};
var free=function(){held=false;
  if(tap){var o=R.filter(function(r){return r.matches('.open,[open]')})[0];if(o)set(R.indexOf(o))}ask();play()};
var lead=function(k,ms){held=true;play();set(k);if(ms)t=setTimeout(free,ms)};
if(mode!=='scroll')R.forEach(function(r,k){
  r.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')lead(k)});
  r.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')free()});
  r.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')lead(k,6000)});
  r.addEventListener('focusin',function(){lead(k)});
  r.addEventListener('focusout',function(){free()})});
new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;
  if(seen){left=n*2;if(cur<0)set(0);addEventListener('scroll',ask,{passive:true});ask()}else removeEventListener('scroll',ask);
  play()},{rootMargin:'-10% 0px'}).observe(h)})
})();
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
var roll=function(e){var keep=e.innerHTML,k=0;
  [].slice.call(e.childNodes).forEach(function(n){if(n.nodeType!==3||!/\d/.test(n.nodeValue))return;
    var f=document.createDocumentFragment();
    n.nodeValue.split('').forEach(function(c){if(!/\d/.test(c)){f.appendChild(document.createTextNode(c));return}
      var x=document.createElement('x-d');x.textContent=c;x.style.cssText='--n:'+c+';--i:'+(k++);f.appendChild(x)});
    e.replaceChild(f,n)});
  setTimeout(function(){e.innerHTML=keep},1050)};
var o=new IntersectionObserver(function(es){es.forEach(function(t){if(t.isIntersecting){o.unobserve(t.target);roll(t.target)}})},{rootMargin:'0px 0px -6% 0px'});
[].forEach.call(document.querySelectorAll('[data-roll]'),function(e){o.observe(e)})
})();
(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches,all=function(s,f){[].forEach.call(document.querySelectorAll(s),f)};
if(!still&&matchMedia('(hover: hover) and (pointer: fine)').matches)all('[data-depth]',function(h){
  var D=[].slice.call(h.querySelectorAll('.dp')),x=0,y=0,tick=0;
  var put=function(){tick=0;D.forEach(function(d){d.style.setProperty('--mx',x);d.style.setProperty('--my',y)})},ask=function(){tick||(tick=requestAnimationFrame(put))};
  h.addEventListener('pointermove',function(e){var b=h.getBoundingClientRect();x=((e.clientX-b.left)/b.width*2-1).toFixed(2);y=((e.clientY-b.top)/b.height*2-1).toFixed(2);ask()});
  h.addEventListener('pointerleave',function(){x=y=0;ask()})});
all('.versus',function(v){var i=v.querySelector('input'),go=function(n){v.style.setProperty('--cut',n)};
  i.addEventListener('input',function(){go(i.value)});
  i.addEventListener('pointerdown',function(){v.classList.add('drag')});
  ['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){v.classList.remove('drag')})});
  if(still||!('IntersectionObserver' in window))return;
  go(88);var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){go(i.value);o.disconnect()}},{threshold:.5});o.observe(v)});
all('.shelf',function(s){var x=0,far=0,on=false;
  s.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&!e.button){on=true;x=e.clientX;far=0}});
  addEventListener('pointermove',function(e){if(!on)return;var d=e.clientX-x;x=e.clientX;far+=Math.abs(d);if(far>4)s.classList.add('drag');s.scrollLeft-=d});
  addEventListener('pointerup',function(){on=false;s.classList.remove('drag')});
  s.addEventListener('click',function(e){if(far>6){e.preventDefault();e.stopPropagation()}far=0},true);
  s.addEventListener('dragstart',function(e){e.preventDefault()})})
})();
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
[].forEach.call(document.querySelectorAll('.belt'),function(m){m.classList.add('rolls');
var b=m.querySelector('.belt-in'),set=[].slice.call(b.children),n=set.length,k=Math.max(1,Math.ceil(innerWidth/Math.max(b.offsetWidth,1)));
if(!n)return;k=Math.min(k,6);
while(k--)set.forEach(function(c){c=c.cloneNode(true);c.setAttribute('aria-hidden','true');c.inert=true;b.appendChild(c)});
var size=function(){var w=b.children[n].offsetLeft-b.children[0].offsetLeft;b.style.setProperty('--run',w);b.style.setProperty('--lap',(w/(+m.dataset.speed||32)).toFixed(1)+'s')};
size();addEventListener('load',size);addEventListener('resize',size);
new IntersectionObserver(function(e){m.classList.toggle('run',e[e.length-1].isIntersecting)}).observe(m)})
})();
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
var o=new IntersectionObserver(function(es){es.forEach(function(t){if(!t.isIntersecting)return;var e=t.target;o.unobserve(e);e.classList.add('inks');setTimeout(function(){e.classList.remove('inks')},1100)})},{rootMargin:'0px 0px -12% 0px'});
[].forEach.call(document.querySelectorAll('.ink'),function(e){o.observe(e)})
})();
(function(){var c=document.querySelector('.crew');if(!c||!window.HTMLDialogElement||!c.querySelector('template'))return;
var d=document.createElement('dialog'),from=null,H=document.documentElement;d.className='pf';d.setAttribute('aria-labelledby','pf-name');c.parentNode.appendChild(d);c.classList.add('pf-on');
function open(w,s){var q=function(x){return w.querySelector(x)},im=q('.who-cut img'),tg=q('.who-tag'),i=0;from=s;
d.className='pf';d.style.cssText=q('template').dataset.v;
d.innerHTML='<button class="pf-x" type="button" aria-label="Close"></button><div class="pf-pic"><img alt=""></div><div class="pf-tx"><h3 id="pf-name"></h3><div class="pf-lg"></div></div>';
var p=d.querySelector('.pf-pic img'),t=d.querySelector('.pf-tx'),h=t.querySelector('h3'),l=t.querySelector('.pf-lg');p.src=im.currentSrc||im.src;p.alt=im.alt;h.innerHTML=q('h4').innerHTML;
t.insertBefore(tg.cloneNode(true),h);t.insertBefore(q('.who-role').cloneNode(true),l);t.insertBefore(q('.who-bio').cloneNode(true),l);
[].forEach.call(q('template').content.querySelectorAll('img'),function(g){var b=document.createElement('span');b.style.setProperty('--i',i++);b.className=(g.classList.contains('pf-s')?'is-s ':'');b.appendChild(document.importNode(g,true));l.appendChild(b)});var k=q('template').content.querySelector('.pf-in');if(k){k=document.importNode(k,true);k.style.setProperty('--i',i);l.appendChild(k)}
var gap=innerWidth-H.clientWidth;H.style.overflow='hidden';if(gap>0)document.body.style.paddingRight=gap+'px';d.showModal();d.scrollTop=0}
c.addEventListener('click',function(e){var w=e.target.closest('.who');if(!w||!e.target.closest('summary,.who-pic'))return;e.preventDefault();open(w,w.querySelector('summary'))});
[].forEach.call(c.querySelectorAll('summary'),function(s){s.setAttribute('aria-haspopup','dialog')});
d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.pf-x'))d.close()});
d.addEventListener('close',function(){H.style.overflow='';document.body.style.paddingRight='';if(from)from.focus({preventScroll:true})})})();
(function(){
var off=function(e){if(e.hasAttribute&&e.hasAttribute('data-lq')){e.style.background='';e.removeAttribute('data-lq')}};
var again=function(e){var n=+e.getAttribute('data-again')||0,k=e.tagName==='IMG'?'src':'href',u=e.getAttribute(k);if(n>2||!u||u.slice(0,5)==='data:')return;e.setAttribute('data-again',n+1);setTimeout(function(){e.setAttribute(k,u.replace(/&r=\d$/,'')+'&r='+(n+1))},500*(n+1))};
document.addEventListener('error',function(e){var x=e.target;if(x&&x.tagName&&/^(img|image)$/i.test(x.tagName))again(x)},true);[].forEach.call(document.querySelectorAll('img[src*="?v="]'),function(e){if(e.complete&&!e.naturalWidth)again(e)});
document.addEventListener('load',function(e){off(e.target)},true);[].forEach.call(document.querySelectorAll('img[data-lq]'),function(e){if(e.complete&&e.naturalWidth)off(e)});
var ahead=function(){if(navigator.connection&&navigator.connection.saveData)return;[].forEach.call(document.querySelectorAll('img[loading="lazy"]'),function(e){e.loading='eager'})};
document.readyState==='complete'?ahead():addEventListener('load',ahead);
if(!('serviceWorker' in navigator)||!document.querySelector('script[src^="/vs-site/"]'))return;
var go=function(){setTimeout(function(){navigator.serviceWorker.register('/vs-sw.js').then(function(){return navigator.serviceWorker.ready}).then(function(r){if(navigator.connection&&navigator.connection.saveData)return;r.active&&r.active.postMessage(performance.getEntriesByType('resource').map(function(x){return x.name}).filter(function(x){return x.indexOf('/vs-site/')>0&&x.indexOf('?v=')>0}))}).catch(function(){})},1500)};
document.readyState==='complete'?go():addEventListener('load',go)
})();
