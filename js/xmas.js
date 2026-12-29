/* 본사 직영 CIS 크리스마스판 장식 (그림 파일 없이 코드로 그림) */
/* 빛 번짐: 흐림(blur) 효과는 매번 다시 계산해 버벅이므로, 가벼운 색 번짐(그라데이션)으로 그림 */
function xGlow(id,c){return '<radialGradient id="'+id+'"><stop offset="0" stop-color="'+c+'" stop-opacity=".95"/><stop offset=".45" stop-color="'+c+'" stop-opacity=".45"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>';}
/* 첫 화면 연출(눈보라)이 끝날 때까지 장식 움직임을 잠시 멈춰 연출이 매끄럽게 */
function xHold(){return !!document.getElementById('intro');}
(function(){var h=document.documentElement;if(!xHold())return;h.classList.add('x-hold');
  var t=setInterval(function(){if(!xHold()){h.classList.remove('x-hold');clearInterval(t);}},200);})();
/* 크리스마스판 샘플: 눈, 오너먼트, 리스, 호랑가시를 그림 파일 없이 그립니다 */
(function(){
  function snow(host, n, alpha, k){
    k = k || 1; /* k=0.5 이면 절반 해상도로 그려 가볍게 (화면에선 똑같이 보임) */
    var c = document.createElement('canvas'); c.className = 'x-snow'; host.prepend(c);
    var g = c.getContext('2d'), F = [], first = true;
    function size(){ c.width = Math.ceil(host.clientWidth * k); c.height = Math.ceil(host.clientHeight * k); }
    size(); addEventListener('resize', size);
    for (var i = 0; i < n; i++) F.push({x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, s: .2 + Math.random() * .6, w: Math.random() * 6});
    var vis=true;
    if(window.IntersectionObserver)new IntersectionObserver(function(e){var w=vis;vis=e[0].isIntersecting;if(vis&&!w)draw();}).observe(host);
    function draw(){
      if(!vis)return;
      if(!first && xHold()){ requestAnimationFrame(draw); return; } first = false;
      g.clearRect(0, 0, c.width, c.height);
      F.forEach(function(f){
        f.y += f.s / c.height * 2.2; f.w += .01; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
        var x = (f.x + Math.sin(f.w) * .004) * c.width, y = f.y * c.height;
        g.beginPath(); g.arc(x, y, f.r * k, 0, 7); g.fillStyle = 'rgba(255,255,255,' + (alpha * (.5 + f.r / 5)) + ')'; g.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }
  function orn(color, len, size){
    var id = 'g' + Math.random().toString(36).slice(2, 7), H = len + size + 14;
    return '<svg width="' + (size + 8) + '" height="' + H + '" viewBox="0 0 ' + (size + 8) + ' ' + H + '"><defs><radialGradient id="' + id + '" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".25" stop-color="' + color + '"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>' +
      '<line x1="' + (size / 2 + 4) + '" y1="0" x2="' + (size / 2 + 4) + '" y2="' + len + '" stroke="#E6C068" stroke-width="1.2" opacity=".8"/>' +
      '<rect x="' + (size / 2 - 1) + '" y="' + (len) + '" width="10" height="8" rx="2" fill="#E6C068"/>' +
      '<circle cx="' + (size / 2 + 4) + '" cy="' + (len + 8 + size / 2) + '" r="' + (size / 2) + '" fill="' + color + '"/>' +
      '<circle cx="' + (size / 2 + 4) + '" cy="' + (len + 8 + size / 2) + '" r="' + (size / 2) + '" fill="url(#' + id + ')"/></svg>';
  }
  function wreath(){
    var s = '<svg viewBox="0 0 300 300">', i, a, x, y;
    for (i = 0; i < 46; i++) { a = i / 46 * Math.PI * 2; x = 150 + Math.cos(a) * 105; y = 150 + Math.sin(a) * 105;
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="12" fill="' + (i % 3 ? '#1D5A43' : '#2F7A5C') + '" transform="rotate(' + (a * 57.3 + 60) + ' ' + x + ' ' + y + ')"/>'; }
    for (i = 0; i < 46; i++) { a = (i + .5) / 46 * Math.PI * 2; x = 150 + Math.cos(a) * 92; y = 150 + Math.sin(a) * 92;
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="22" ry="8" fill="#143F30" transform="rotate(' + (a * 57.3 - 40) + ' ' + x + ' ' + y + ')"/>'; }
    for (i = 0; i < 14; i++) { a = i / 14 * Math.PI * 2 + .2; s += '<circle cx="' + (150 + Math.cos(a) * 108) + '" cy="' + (150 + Math.sin(a) * 108) + '" r="7" fill="' + (i % 2 ? '#D9534F' : '#E6C068') + '"/>'; }
    s += '<path d="M150 236 l-46 -26 6 34z M150 236 l46 -26 -6 34z" fill="#A8202A"/><path d="M150 236 l-22 50 14 -6 8 12z M150 236 l22 50 -14 -6 -8 12z" fill="#8E1A22"/><circle cx="150" cy="236" r="11" fill="#C22B35"/></svg>';
    return s;
  }
  function holly(){
    return '<svg viewBox="0 0 150 90"><path d="M20 50 q18 -30 50 -18 q-6 8 2 14 q-10 4 -6 14 q-10 -6 -18 2 q-2 -10 -14 -8 q4 -8 -14 -4z" fill="#1D5A43"/>' +
      '<path d="M130 46 q-18 -30 -50 -16 q6 8 -2 14 q10 4 6 14 q10 -6 18 2 q2 -10 14 -8 q-4 -8 14 -6z" fill="#2F7A5C"/>' +
      '<circle cx="72" cy="52" r="9" fill="#C22B35"/><circle cx="86" cy="58" r="8" fill="#A8202A"/><circle cx="78" cy="66" r="7" fill="#D9534F"/></svg>';
  }
  function go(){
    var cis = document.querySelector('.cis');
    if (cis) {
      snow(cis, 170, .9);
      var o = document.createElement('div'); o.className = 'x-orns';
      [[3,'#A8202A',70,40],[8,'#E6C068',150,30],[13,'#1D5A43',40,34],[18,'#A8202A',210,26],[80,'#E6C068',60,36],[85,'#A8202A',180,40],[90,'#1D5A43',110,28],[95,'#E6C068',30,32]]
        .forEach(function(p, i){ var d = document.createElement('div'); d.className = 'x-orn'; d.style.left = p[0] + '%'; d.style.animationDelay = (i * -.7) + 's'; d.innerHTML = orn(p[1], p[2], p[3]); o.appendChild(d); });
      cis.appendChild(o);
      var ch = cis.querySelector('.cis-ch'); if (ch) ch.insertAdjacentHTML('beforebegin', '<p class="x-badge"><i>✦</i> CHRISTMAS EDITION 2026 <i>✦</i></p>');
      var k = cis.querySelector('.cis-k'); if (k) k.insertAdjacentHTML('afterend', '<p class="x-merry">Merry Christmas &amp; Happy New Year</p>');
    }
    document.querySelectorAll('section.dark').forEach(function(s){ snow(s, 70, .45, .5); });
    var cu = document.querySelector('.culture'); if (cu) cu.insertAdjacentHTML('afterbegin', '<div class="x-holly">' + holly() + '</div>');
    var ap = document.querySelector('.apply');
    if (ap) {
      ap.insertAdjacentHTML('afterbegin', '<div class="x-wreath">' + wreath() + '</div>');
      var lead = ap.querySelector('.ct-hq'); if (lead) lead.insertAdjacentHTML('afterend', '<div class="x-thanks"><b>Season\'s Greetings</b><span>한 해 동안 고객 곁을 지켜 온 FC님, 수고 많으셨습니다. 새해의 길을 본사 직영이 함께 밝히겠습니다.</span></div>');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* 2차 장식: 반짝이는 전구 줄, 트리, 선물, 별 */
(function(){
  var C=['#FF4D4D','#FFD34D','#4DFF88','#4DB8FF','#FF8AE0','#FFA54D'];
  function lights(w,h,swags,sag){
    var s='<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none"><defs>'+C.map(function(c,i){return xGlow('xlg'+i,c)}).join('')+'</defs>',
        seg=w/swags,n=0;
    for(var k=0;k<swags;k++){
      var x0=k*seg,x1=x0+seg;
      s+='<path d="M'+x0+' 4 Q'+(x0+seg/2)+' '+(sag*2)+' '+x1+' 4" stroke="#1d2a22" stroke-width="2" fill="none"/>';
      for(var i=1;i<10;i++){
        var t=i/10,x=x0+seg*t,y=4+2*(1-t)*t*(sag*2-4)+4,c=C[(n++)%C.length],d=(Math.random()*1.4).toFixed(2);
        s+='<g class="tw" style="animation-delay:-'+d+'s"><circle cx="'+x+'" cy="'+(y+8)+'" r="14" fill="url(#xlg'+C.indexOf(c)+')"/>'+
           '<rect x="'+(x-2.5)+'" y="'+(y-2)+'" width="5" height="5" fill="#2b3a30"/><ellipse cx="'+x+'" cy="'+(y+8)+'" rx="4" ry="6" fill="'+c+'"/><ellipse cx="'+(x-1.2)+'" cy="'+(y+6)+'" rx="1.2" ry="2" fill="#fff" opacity=".8"/></g>';
      }
    }
    return s+'</svg>';
  }
  function addLights(host,swags,sag,cls){
    var d=document.createElement('div');d.className='x-lights'+(cls?' '+cls:'');
    d.innerHTML=lights(1920,sag*2+30,swags,sag);host.appendChild(d);
  }
  function tree(){
    var s='<svg viewBox="0 0 300 420"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#0F4A33"/><stop offset=".5" stop-color="#1F7A52"/><stop offset="1" stop-color="#0C3B29"/></linearGradient></defs>';
    s+='<rect x="135" y="370" width="30" height="40" fill="#5A3A22"/>';
    var tiers=[[150,60,70,170],[150,120,100,240],[150,190,125,310],[150,260,145,385]];
    tiers.forEach(function(t){s+='<path d="M'+t[0]+' '+t[1]+' L'+(t[0]-t[2])+' '+t[3]+' Q'+t[0]+' '+(t[3]+18)+' '+(t[0]+t[2])+' '+t[3]+'Z" fill="url(#tg)"/>';});
    // 금색 갈랜드
    [[95,175,205,150],[70,250,230,215],[55,325,245,290]].forEach(function(g){s+='<path d="M'+g[0]+' '+g[1]+' Q150 '+(g[1]+22)+' '+g[2]+' '+g[3]+'" stroke="#E6C068" stroke-width="3" fill="none" opacity=".85"/>';});
    // 오너먼트 공
    [[120,150,'#C22B35'],[180,200,'#E6C068'],[105,230,'#3A7BD5'],[200,265,'#C22B35'],[90,300,'#E6C068'],[160,330,'#C22B35'],[215,345,'#3A7BD5'],[130,370,'#E6C068'],[150,105,'#C22B35']]
      .forEach(function(o){s+='<circle cx="'+o[0]+'" cy="'+o[1]+'" r="9" fill="'+o[2]+'"/><circle cx="'+(o[0]-3)+'" cy="'+(o[1]-3)+'" r="3" fill="#fff" opacity=".6"/>';});
    // 반짝이는 꼬마전구
    for(var i=0;i<40;i++){var y=80+Math.random()*290,half=(y-60)*0.39,x=150+(Math.random()*2-1)*half*0.9;
      s+='<circle class="tw" style="animation-delay:-'+(Math.random()*1.4).toFixed(2)+'s" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3" fill="'+['#FFF3B0','#FFD34D','#FF8A8A','#9AE6FF'][i%4]+'"/>';}
    s+='<path class="star" d="M150 22 l9 20 22 2 -17 14 6 21 -20 -12 -20 12 6 -21 -17 -14 22 -2z" fill="#FFD34D" stroke="#FFF3B0" stroke-width="1.5"/>';
    return s+'</svg>';
  }
  function gifts(){
    function box(x,w,h,c,r){var y=150-h;return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+c+'"/><rect x="'+(x-3)+'" y="'+y+'" width="'+(w+6)+'" height="12" rx="2" fill="'+c+'" stroke="rgba(0,0,0,.15)"/>'+
      '<rect x="'+(x+w/2-5)+'" y="'+y+'" width="10" height="'+h+'" fill="'+r+'"/><path d="M'+(x+w/2)+' '+y+' q-22 -24 -26 -4 q4 10 26 4 q22 6 26 -4 q-4 -20 -26 4z" fill="'+r+'"/>';}
    return '<svg viewBox="0 0 240 150">'+box(10,70,62,'#B3262E','#E6C068')+box(90,58,86,'#1E5A44','#D9534F')+box(160,66,52,'#E6C068','#B3262E')+'</svg>';
  }
  function ground(){return '<svg viewBox="0 0 1920 70" preserveAspectRatio="none" width="100%" height="100%"><path d="M0 40 Q240 10 480 34 T960 30 T1440 36 T1920 26 V70 H0Z" fill="#E9EEF6"/><path d="M0 52 Q300 34 640 50 T1300 48 T1920 44 V70 H0Z" fill="#fff"/></svg>';}
  function go(){
    var hd=document.getElementById('hd'); if(hd) addLights(hd,6,14);
    var cis=document.querySelector('.cis');
    if(cis){
      addLights(cis,4,40);
      cis.querySelectorAll('.x-orn').forEach(function(o){o.style.top='40px';});
      ['l','r'].forEach(function(side){
        var t=document.createElement('div');t.className='x-tree '+side;t.innerHTML=tree();cis.appendChild(t);
        var g=document.createElement('div');g.className='x-gifts '+side;g.innerHTML=gifts();cis.appendChild(g);
      });
      var gr=document.createElement('div');gr.className='x-ground';gr.innerHTML=ground();cis.appendChild(gr);
      for(var i=0;i<22;i++){var sp=document.createElement('span');sp.className='x-spark';sp.textContent=i%3?'✦':'✧';
        sp.style.left=(18+Math.random()*64)+'%';sp.style.top=(12+Math.random()*70)+'%';sp.style.fontSize=(8+Math.random()*16)+'px';sp.style.animationDelay='-'+Math.random()*1.4+'s';cis.appendChild(sp);}
    }
    document.querySelectorAll('section.dark').forEach(function(s){addLights(s,5,22);});
    ['.culture','.faq'].forEach(function(q){var s=document.querySelector(q);if(!s)return;
      var m=document.createElement('div');m.className='x-mini';m.innerHTML=tree();s.appendChild(m);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

/* 3차 샘플: 풍성한 트리 + 흰 구간 솔잎 갈랜드 + 색 있는 눈 + 리본 */
(function(){
  var seed=7;function R(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
  var uid=0;
  function richTree(){
    seed=11;var id='rt'+(uid++),s='<svg viewBox="0 0 320 470"><defs>'+
      '<radialGradient id="'+id+'h" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#FFD98A" stop-opacity=".35"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>'+
      '<linearGradient id="'+id+'g" x1="0" x2="1"><stop offset="0" stop-color="#0B3A27"/><stop offset=".45" stop-color="#1E7A4F"/><stop offset=".6" stop-color="#196A44"/><stop offset="1" stop-color="#082C1E"/></linearGradient>'+
      '<radialGradient id="'+id+'b" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>'+
      '<linearGradient id="'+id+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF2B0"/><stop offset="1" stop-color="#E0A928"/></linearGradient></defs>';
    s+='<ellipse cx="160" cy="250" rx="160" ry="210" fill="url(#'+id+'h)"/>';
    s+='<ellipse cx="160" cy="448" rx="118" ry="16" fill="#8E1A22"/><ellipse cx="160" cy="444" rx="110" ry="12" fill="#B3262E"/>';
    s+='<rect x="146" y="405" width="28" height="40" fill="#5A3A22"/>';
    var tiers=[[60,118,52],[95,170,74],[135,228,96],[178,288,116],[222,348,134],[268,410,150]],tips=[];
    tiers.forEach(function(t,k){
      var top=t[0],bot=t[1],w=t[2],n=9+k*2,pts=['M160 '+top];
      for(var i=0;i<=n;i++){var x=160+w-(2*w)*i/n,y=bot-(i%2?14:0)+(i===0||i===n?-6:0);pts.push('L'+x.toFixed(1)+' '+y.toFixed(1));if(!(i%2))tips.push([x,y]);}
      s+='<path d="'+pts.join(' ')+'Z" fill="url(#'+id+'g)"/>';
      // 솔잎 결
      for(var j=0;j<40+k*18;j++){var yy=top+18+R()*(bot-top-22),half=(yy-top)/(bot-top)*w*.92,xx=160+(R()*2-1)*half,a=(xx<160?-1:1)*(0.5+R()*.6),L=7+R()*7;
        s+='<line x1="'+xx.toFixed(1)+'" y1="'+yy.toFixed(1)+'" x2="'+(xx+Math.sin(a)*L).toFixed(1)+'" y2="'+(yy+Math.cos(a)*L*.6).toFixed(1)+'" stroke="'+(R()<.5?'#2E8F5E':'#0E4A31')+'" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>';}
    });
    // 가지 끝 눈
    tips.forEach(function(p){s+='<ellipse cx="'+p[0].toFixed(1)+'" cy="'+(p[1]-3).toFixed(1)+'" rx="'+(5+R()*4).toFixed(1)+'" ry="2.6" fill="#fff" opacity=".92"/>';});
    // 구슬 갈랜드
    [[110,150,212,128],[86,212,236,186],[70,272,252,244],[58,334,264,302],[66,392,256,364]].forEach(function(g){
      for(var t=0;t<=1;t+=.035){var x=g[0]+(g[2]-g[0])*t,y=(1-t)*(1-t)*g[1]+2*(1-t)*t*(Math.max(g[1],g[3])+24)+t*t*g[3];s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="2.2" fill="#F2D27A"/>';}});
    // 꼬마전구(따뜻한 빛)
    var LC=['#FFF1B8','#FFD36B','#FFB2A0','#BDEBFF'],lt='<svg class="x-lay" viewBox="0 0 320 470"><defs>'+LC.map(function(c,k){return xGlow(id+'l'+k,c)}).join('')+'</defs>';
    for(var i=0;i<70;i++){var y=80+R()*325,half=(y-60)/350*150*.88,x=160+(R()*2-1)*half,c=['#FFF1B8','#FFD36B','#FFB2A0','#BDEBFF'][i%4],d=(R()*1.6).toFixed(2);
      lt+='<g class="tw" style="animation-delay:-'+d+'s"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="8" fill="url(#'+id+'l'+(i%4)+')"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="1.8" fill="#fff"/></g>';}
    // 장식 공
    var cols=['#C22B35','#E6C068','#C9CED6','#2F62B8','#C22B35','#E6C068'];
    for(var i=0;i<22;i++){var y=110+R()*290,half=(y-60)/350*150*.8,x=160+(R()*2-1)*half,r=6+R()*6,c=cols[i%cols.length];
      s+='<line x1="'+x.toFixed(1)+'" y1="'+(y-r-6).toFixed(1)+'" x2="'+x.toFixed(1)+'" y2="'+(y-r).toFixed(1)+'" stroke="#E6C068" stroke-width="1"/>'+
         '<rect x="'+(x-2.5).toFixed(1)+'" y="'+(y-r-3).toFixed(1)+'" width="5" height="4" fill="#D8B054"/>'+
         '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+c+'"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="url(#'+id+'b)"/>';}
    // 리본 장식
    [[118,196],[206,262],[96,330],[226,380]].forEach(function(b){s+='<path d="M'+b[0]+' '+b[1]+' l-11 -7 v14z M'+b[0]+' '+b[1]+' l11 -7 v14z" fill="#B3262E"/><path d="M'+b[0]+' '+b[1]+' l-5 13 M'+b[0]+' '+b[1]+' l5 13" stroke="#B3262E" stroke-width="3"/><circle cx="'+b[0]+'" cy="'+b[1]+'" r="3" fill="#8E1A22"/>';});
    // 별 + 빛줄기
    lt+='<g class="star"><g class="tw" opacity=".55">';for(var i=0;i<12;i++){lt+='<line x1="160" y1="44" x2="'+(160+Math.cos(i*Math.PI/6)*(i%2?20:34)).toFixed(1)+'" y2="'+(44+Math.sin(i*Math.PI/6)*(i%2?20:34)).toFixed(1)+'" stroke="#FFE9A0" stroke-width="1.5"/>';}
    lt+='</g><path d="M160 18 l8.5 17.5 19.5 2.8 -14 13.6 3.3 19.3 -17.3 -9.1 -17.3 9.1 3.3 -19.3 -14 -13.6 19.5 -2.8z" fill="url(#'+id+'s)" stroke="#FFF6CF" stroke-width="1.2"/></g></svg>';
    return s+'</svg>'+lt;
  }
  function garland(W,H,swags){
    seed=3;var s='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><defs><radialGradient id="gb" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs>',seg=W/swags,sag=58,GC=['#FFE08A','#FF8A7A','#FFF3C4','#9FE3FF'],lt='<svg class="x-lay" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><defs>'+GC.map(function(c,i){return xGlow('xgg'+i,c)}).join('')+'</defs>';
    function P(x0,t){var x1=x0+seg;return [x0+(x1-x0)*t,8+2*(1-t)*t*(sag*2)];}
    for(var k=0;k<swags;k++){var x0=k*seg,d='M'+x0+' 8 Q'+(x0+seg/2)+' '+(8+sag*2)+' '+(x0+seg)+' 8';
      s+='<path d="'+d+'" stroke="#0C3A28" stroke-width="20" fill="none" stroke-linecap="round"/>';
      for(var t=0;t<=1;t+=1/110){var p=P(x0,t);for(var j=0;j<4;j++){var a=R()*Math.PI*2,L=9+R()*10;
        s+='<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+(p[0]+Math.cos(a)*L).toFixed(1)+'" y2="'+(p[1]+Math.sin(a)*L*.7).toFixed(1)+'" stroke="'+['#1E6B47','#2E8F5E','#0F4A31','#3DA06B'][j]+'" stroke-width="2" stroke-linecap="round"/>';}}
      for(var t=.05;t<1;t+=.075){var p=P(x0,t),c=['#FFE08A','#FF8A7A','#FFF3C4','#9FE3FF'][Math.floor(t*40)%4];
        lt+='<g class="tw" style="animation-delay:-'+(R()*1.5).toFixed(2)+'s"><circle cx="'+p[0].toFixed(1)+'" cy="'+(p[1]+6).toFixed(1)+'" r="11" fill="url(#xgg'+(Math.floor(t*40)%4)+')"/><circle cx="'+p[0].toFixed(1)+'" cy="'+(p[1]+6).toFixed(1)+'" r="2.5" fill="#fff"/></g>';}
      [.3,.5,.7].forEach(function(t,i){var p=P(x0,t),r=i===1?13:10,c=['#C22B35','#E6C068','#C22B35'][i];
        s+='<line x1="'+p[0].toFixed(1)+'" y1="'+p[1].toFixed(1)+'" x2="'+p[0].toFixed(1)+'" y2="'+(p[1]+18).toFixed(1)+'" stroke="#C9A24A" stroke-width="1.2"/><circle cx="'+p[0].toFixed(1)+'" cy="'+(p[1]+18+r).toFixed(1)+'" r="'+r+'" fill="'+c+'"/><circle cx="'+p[0].toFixed(1)+'" cy="'+(p[1]+18+r).toFixed(1)+'" r="'+r+'" fill="url(#gb)"/>';});
    }
    for(var k=0;k<=swags;k++){var x=k*seg;s+='<g transform="translate('+x+' 14)"><path d="M0 0 q-30 -22 -34 0 q4 18 34 0z M0 0 q30 -22 34 0 q-4 18 -34 0z" fill="#B3262E"/><path d="M0 0 l-14 40 8 -4 4 9z M0 0 l14 40 -8 -4 -4 9z" fill="#8E1A22"/><circle r="7" fill="#D0313C"/></g>';}
    return s+'</svg>'+lt+'</svg>';
  }
  function bow(c1,c2){return '<svg viewBox="0 0 80 60"><path d="M40 30 q-36 -34 -38 -6 q2 18 38 6z M40 30 q36 -34 38 -6 q-2 18 -38 6z" fill="'+c1+'"/><path d="M40 30 q-26 -20 -28 -4 q8 8 28 4z M40 30 q26 -20 28 -4 q-8 8 -28 4z" fill="'+c2+'" opacity=".5"/><path d="M40 30 l-12 28 8 -3 4 6z M40 30 l12 28 -8 -3 -4 6z" fill="'+c1+'"/><circle cx="40" cy="30" r="8" fill="'+c2+'"/></svg>';}
  function lightSnow(host){
    var c=document.createElement('canvas');c.className='x-snow';host.prepend(c);var g=c.getContext('2d'),F=[],vis=true,k=.5;
    function size(){c.width=Math.ceil(host.clientWidth*k);c.height=Math.ceil(host.clientHeight*k);}size();addEventListener('resize',size);
    for(var i=0;i<60;i++)F.push({x:Math.random(),y:Math.random(),r:1.5+Math.random()*3,s:.2+Math.random()*.5,w:Math.random()*6,gold:Math.random()<.35});
    if(window.IntersectionObserver)new IntersectionObserver(function(e){var w=vis;vis=e[0].isIntersecting;if(vis&&!w)draw();}).observe(host);
    function draw(){if(!vis)return;if(xHold()){requestAnimationFrame(draw);return;}g.clearRect(0,0,c.width,c.height);F.forEach(function(f){f.y+=f.s/c.height*2.2;f.w+=.01;if(f.y>1.02){f.y=-.02;f.x=Math.random();}
      g.beginPath();g.arc((f.x+Math.sin(f.w)*.004)*c.width,f.y*c.height,f.r*k,0,7);g.fillStyle=f.gold?'rgba(205,155,52,.45)':'rgba(150,170,200,.5)';g.fill();});requestAnimationFrame(draw);}draw();
  }
  function go(){
    document.querySelectorAll('.x-tree,.x-mini').forEach(function(t){t.innerHTML=richTree();});
    document.querySelectorAll('section:not(.dark):not(.cis)').forEach(function(s){
      var d=document.createElement('div');d.className='x-garland';d.innerHTML=garland(1920,150,3);s.appendChild(d);lightSnow(s);});
    document.querySelectorAll('.path').forEach(function(p){var b=document.createElement('div');b.className='x-bow';
      b.innerHTML=p.classList.contains('gold')?bow('#D9B050','#FFF0B8'):bow('#B3262E','#E24B55');p.appendChild(b);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else setTimeout(go,0);
})();
