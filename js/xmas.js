/* 신채널 CIS 크리스마스판 장식 (그림 파일 없이 코드로 그림) */
/* 크리스마스판 샘플: 눈, 오너먼트, 리스, 호랑가시를 그림 파일 없이 그립니다 */
(function(){
  function snow(host, n, alpha){
    var c = document.createElement('canvas'); c.className = 'x-snow'; host.prepend(c);
    var g = c.getContext('2d'), F = [];
    function size(){ c.width = host.clientWidth; c.height = host.clientHeight; }
    size(); addEventListener('resize', size);
    for (var i = 0; i < n; i++) F.push({x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, s: .2 + Math.random() * .6, w: Math.random() * 6});
    var vis=true;
    if(window.IntersectionObserver)new IntersectionObserver(function(e){var w=vis;vis=e[0].isIntersecting;if(vis&&!w)draw();}).observe(host);
    function draw(){
      if(!vis)return;
      g.clearRect(0, 0, c.width, c.height);
      F.forEach(function(f){
        f.y += f.s / c.height * 2.2; f.w += .01; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
        var x = (f.x + Math.sin(f.w) * .004) * c.width, y = f.y * c.height;
        g.beginPath(); g.arc(x, y, f.r, 0, 7); g.fillStyle = 'rgba(255,255,255,' + (alpha * (.5 + f.r / 5)) + ')'; g.fill();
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
    document.querySelectorAll('section.dark').forEach(function(s){ snow(s, 70, .45); });
    var cu = document.querySelector('.culture'); if (cu) cu.insertAdjacentHTML('afterbegin', '<div class="x-holly">' + holly() + '</div>');
    var ap = document.querySelector('.apply');
    if (ap) {
      ap.insertAdjacentHTML('afterbegin', '<div class="x-wreath">' + wreath() + '</div>');
      var lead = ap.querySelector('.ct-hq'); if (lead) lead.insertAdjacentHTML('afterend', '<div class="x-thanks"><b>Season\'s Greetings</b><span>한 해 동안 고객 곁을 지켜 온 FC님, 수고 많으셨습니다. 새해의 길을 신채널이 함께 밝히겠습니다.</span></div>');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* 2차 장식: 반짝이는 전구 줄, 트리, 선물, 별 */
(function(){
  var C=['#FF4D4D','#FFD34D','#4DFF88','#4DB8FF','#FF8AE0','#FFA54D'];
  function lights(w,h,swags,sag){
    var s='<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none"><defs><filter id="lb" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="3"/></filter></defs>',
        seg=w/swags,n=0;
    for(var k=0;k<swags;k++){
      var x0=k*seg,x1=x0+seg;
      s+='<path d="M'+x0+' 4 Q'+(x0+seg/2)+' '+(sag*2)+' '+x1+' 4" stroke="#1d2a22" stroke-width="2" fill="none"/>';
      for(var i=1;i<10;i++){
        var t=i/10,x=x0+seg*t,y=4+2*(1-t)*t*(sag*2-4)+4,c=C[(n++)%C.length],d=(Math.random()*1.4).toFixed(2);
        s+='<g class="tw" style="animation-delay:-'+d+'s"><circle cx="'+x+'" cy="'+(y+8)+'" r="9" fill="'+c+'" filter="url(#lb)" opacity=".9"/>'+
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
