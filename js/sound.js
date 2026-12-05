/* 신채널 홈페이지 소리: 첫 연출의 눈폭풍 소리(1탄·CIS용) + 첫 화면부터 잔잔하고 밝은 배경음악(BGM)
   - 음원 파일 없이 브라우저가 그 자리에서 직접 만들어 내는 소리입니다(저작권 걱정 없음).
   - 브라우저는 사용자가 한 번 누르기 전에는 소리를 막을 수 있어, 그때는 「소리 켜기」 버튼을 보여 줍니다.
   - 왼쪽 아래 ♪ 버튼으로 켜고 끌 수 있고, 끈 상태는 다음 방문에도 기억합니다.
   쓰는 법: SND.blizzard() 눈폭풍 시작(소리가 아직 안 열렸으면 열리는 즉시) · SND.gust(세기 0~1) 돌풍 · SND.calm() 잦아들며 맑은 종소리 · SND.startBgm(늦춤ms)
   (예전 천둥 SND.rumble · SND.thunder도 남겨 둠) */
(function(){
  var AC=window.AudioContext||window.webkitAudioContext;
  var KEY='sc_sound_off';
  function rd(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
  function wr(v){try{v?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch(e){}}
  var off=rd(), ctx=null, master=null, fxBus=null, musBus=null, verb=null, bgmOn=false, bgmWanted=false, schedT=0, timer=0, step=0, btn=null;

  if(!AC){var nf=function(){};window.SND={rumble:nf,thunder:nf,blizzard:nf,gust:nf,calm:nf,startBgm:nf,unlocked:function(){return false}};return;}

  /* ── 기본 준비 ── */
  function init(){
    if(ctx)return ctx;
    try{ if(navigator.audioSession)navigator.audioSession.type='ambient'; }catch(e){} /* 아이폰: 화면을 나가면 함께 멈추는 방식 */
    ctx=new AC();
    master=ctx.createGain();master.gain.value=off?0:1;
    var lim=ctx.createWaveShaper(),cv=new Float32Array(2048);for(var i=0;i<2048;i++){var x=i/1023.5-1;cv[i]=Math.tanh(x*1.6)/Math.tanh(1.6);}
    lim.curve=cv;master.gain.value=off?0:1;var pre=ctx.createGain();pre.gain.value=.6;master.connect(pre);pre.connect(lim);lim.connect(ctx.destination); /* 큰 소리도 찢어지지 않게 부드럽게 눌러 줌 */
    verb=ctx.createConvolver();verb.buffer=impulse(3.2,2.2);
    var vg=ctx.createGain();vg.gain.value=.55;verb.connect(vg);vg.connect(master);
    fxBus=ctx.createGain();fxBus.gain.value=1;fxBus.connect(master);
    musBus=ctx.createGain();musBus.gain.value=0;musBus.connect(master);
    return ctx;
  }
  function impulse(sec,decay){
    var n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate);
    for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,decay);}
    return b;
  }
  var noiseCache={};
  function noise(sec,kind){ /* kind: white / brown */
    var k=kind+sec;if(noiseCache[k])return noiseCache[k];
    var n=Math.floor(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate);
    for(var c=0;c<2;c++){var d=b.getChannelData(c),last=0;
      for(var i=0;i<n;i++){var w=Math.random()*2-1;
        if(kind==='brown'){last=(last+.02*w)/1.02;d[i]=last*3.5;}else d[i]=w;}}
    return noiseCache[k]=b;
  }
  function running(){return ctx&&ctx.state==='running';}
  function unlock(){
    init();
    if(ctx.state!=='running'){var p=ctx.resume();if(p&&p.then)p.then(after);} else after();
  }
  var warmed=false;
  function after(){ if(running()){ if(!warmed){warmed=true;noise(6,'brown');noise(6,'white');noise(1,'white');} /* 바람·천둥 재료를 미리 만들어 연출과 동시에 울리게 */
    if(bzWanted)blizzardGo(); /* 눌렀을 때 못 울린 눈폭풍 소리를 지금 바로 */
    if(bgmWanted&&!bgmOn&&!off)bgmGo(600); paint(); } }

  /* ── 천둥 ── */
  function src(buf,t,gainEnv,filt){
    var s=ctx.createBufferSource();s.buffer=buf;
    var g=ctx.createGain();g.gain.setValueAtTime(0,t);
    var node=s;(filt||[]).forEach(function(f){node.connect(f);node=f;});
    node.connect(g);gainEnv(g.gain,t);return {s:s,g:g};
  }
  function bq(type,f,q){var b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;return b;}
  function toFx(g,wet){g.connect(fxBus);var w=ctx.createGain();w.gain.value=wet;g.connect(w);w.connect(verb);}

  /* 멀리서 우르릉 (번쩍일 때) */
  function rumble(power){
    if(!running()||off)return;power=power||.5;
    var t=ctx.currentTime+.15,len=3.2;
    var lp=bq('lowpass',260,.7),r=src(noise(6,'brown'),t,function(p,t){p.linearRampToValueAtTime(.55*power,t+.5);p.setTargetAtTime(0,t+.9,.8);},[lp]);
    lp.frequency.setValueAtTime(320,t);lp.frequency.exponentialRampToValueAtTime(110,t+len);
    toFx(r.g,.7);r.s.start(t,Math.random()*2);r.s.stop(t+len+1);
  }

  /* 큰 번개: 찢어지는 소리 + 땅이 울리는 굉음 + 길게 끄는 여운 */
  function thunder(){
    if(!running()||off)return;
    var t=ctx.currentTime+.02;
    /* ① 쩌억 — 날카로운 균열음 여러 번 */
    [0,.035,.07,.12,.19].forEach(function(d,k){
      var hp=bq('highpass',1800-k*250),bp=bq('peaking',3200,1);bp.gain.value=6;
      var c=src(noise(1,'white'),t+d,function(p,tt){p.linearRampToValueAtTime(.55-k*.07,tt+.004);p.exponentialRampToValueAtTime(.001,tt+.09+k*.03);},[hp,bp]);
      toFx(c.g,.6);c.s.start(t+d,Math.random()*.5);c.s.stop(t+d+.4);
    });
    /* ② 콰광 — 낮고 묵직한 폭발음 */
    var lp=bq('lowpass',900,.8);
    var b=src(noise(6,'brown'),t+.03,function(p,tt){p.linearRampToValueAtTime(1.2,tt+.06);p.exponentialRampToValueAtTime(.5,tt+1.1);p.setTargetAtTime(0,tt+1.6,1.4);},[lp]);
    lp.frequency.setValueAtTime(1100,t);lp.frequency.exponentialRampToValueAtTime(90,t+5);
    toFx(b.g,.8);b.s.start(t+.03,Math.random());b.s.stop(t+7);
    /* ③ 쿠웅 — 가슴을 울리는 아주 낮은 소리 */
    var o=ctx.createOscillator(),og=ctx.createGain();o.type='sine';
    o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(30,t+2.5);
    og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(.7,t+.05);og.gain.setTargetAtTime(0,t+.4,.7);
    o.connect(og);og.connect(fxBus);o.start(t);o.stop(t+4);
    /* ④ 우르르릉 — 하늘을 굴러가는 여운(불규칙하게 커졌다 작아짐) */
    var lp2=bq('lowpass',300,.6);
    var rr=src(noise(6,'brown'),t+.5,function(p,tt){
      var v=[.9,.5,1,.45,.75,.3,.5,.18,.25,0];v.forEach(function(x,i){p.linearRampToValueAtTime(x*.9,tt+.25+i*.55+Math.random()*.15);});
    },[lp2]);
    lp2.frequency.setValueAtTime(380,t+.5);lp2.frequency.exponentialRampToValueAtTime(80,t+6);
    toFx(rr.g,1);rr.s.start(t+.5,Math.random()*2);rr.s.stop(t+7);
  }

  /* ── 눈폭풍: 처음부터 거세게 몰아치는 바람(우우웅·쏴아아·휘이잉) + 눈 알갱이 소리, 잦아들면 환한 종소리 ──
     화면을 누르는 순간에는 브라우저가 아직 소리를 여는 중일 수 있어, 그때는 기다렸다가 열리자마자 바로 울립니다. */
  var bz=null,bzWanted=false;
  function hold(p,n){if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(n);else{var v=p.value;p.cancelScheduledValues(n);p.setValueAtTime(v,n);}}
  function blizzard(){bzWanted=true;if(off)return;if(!running()){unlock();return;}blizzardGo();}
  function blizzardGo(){
    if(bz||off||!bzWanted||!running())return;
    var t=ctx.currentTime+.03;bz={src:[],h:[],k:1};
    var out=ctx.createGain();out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(1.1,t+.35);out.gain.linearRampToValueAtTime(1.15,t+5);
    out.connect(fxBus);var w=ctx.createGain();w.gain.value=.2;out.connect(w);w.connect(verb);bz.out=out;
    function loop(buf,filt,gain){var s=ctx.createBufferSource();s.buffer=buf;s.loop=true;var node=s;
      filt.forEach(function(f){node.connect(f);node=f;});var g=ctx.createGain();g.gain.value=gain;node.connect(g);g.connect(out);
      s.start(t,Math.random()*5);bz.src.push(s);return g;}
    /* 우우웅: 낮게 몰아치는 바람의 몸통 */
    bz.lp=bq('lowpass',800,.5);bz.body=loop(noise(6,'brown'),[bz.lp],.9);
    /* 쏴아아: 귀를 스치는 거센 바람 (휴대폰 스피커에서도 들리는 음역) */
    bz.rb=bq('bandpass',650,.7);bz.roar=loop(noise(6,'white'),[bz.rb],.4);
    /* 휘이잉: 틈새로 새는 바람 소리 네 겹 (높낮이가 계속 오르내림) */
    [[340,9,1.1],[560,10,1.1],[880,12,1],[1400,14,.8]].forEach(function(a){var b=bq('bandpass',a[0],a[1]);bz.h.push({b:b,g:loop(noise(6,'white'),[b],a[2]*.5),f:a[0],v:a[2]});});
    /* 삐이이: 가끔 날카롭게 우는 높은 바람 */
    bz.wb=bq('bandpass',2400,22);bz.wh=loop(noise(6,'white'),[bz.wb],0);
    /* 사아아: 얼굴을 때리는 눈 알갱이 */
    bz.hp=bq('highpass',3800,.7);bz.hiss=loop(noise(6,'white'),[bz.hp],.12);
    /* 두두두: 바람이 귓전을 때리며 펄럭이는 낮은 떨림 */
    bz.buf=loop(noise(6,'brown'),[bq('lowpass',150,.7)],.6);
    [6.3,9.7].forEach(function(f){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.value=.26;o.connect(g);g.connect(bz.buf.gain);o.start(t);bz.src.push(o);});
    function wobble(){if(!bz||bz.end)return;var n=ctx.currentTime,k=bz.k,R=Math.random;
      bz.h.forEach(function(h){h.b.frequency.setTargetAtTime(h.f*(.7+R()*.7)*(.8+k*.3),n,.35+R()*.4);h.g.gain.setTargetAtTime(h.v*(.2+R()*.9)*k,n,.3);});
      bz.body.gain.setTargetAtTime((.7+R()*.45)*k,n,.35);bz.lp.frequency.setTargetAtTime(500+R()*500+k*300,n,.35);
      bz.roar.gain.setTargetAtTime((.28+R()*.3)*k,n,.3);bz.rb.frequency.setTargetAtTime(450+R()*500+k*250,n,.4);
      bz.wh.gain.setTargetAtTime(R()<.35?(.7+R()*1.4)*k:0,n,.25);bz.wb.frequency.setTargetAtTime(1900+R()*1300,n,.5);
      bz.hiss.gain.setTargetAtTime((.09+R()*.09)*k,n,.2);}
    bz.wob=wobble;wobble();bz.timer=setInterval(wobble,300);
  }
  /* 돌풍: 바람이 확 몰아치는 소리 (power 1이면 가장 거셈) */
  function gust(power){
    if(!bz||bz.end||!running())return;power=power||.6;var n=ctx.currentTime;
    bz.k=1+power*.9;bz.wob();setTimeout(function(){if(bz&&!bz.end)bz.k=1+power*.4;},1200);
    hold(bz.out.gain,n);bz.out.gain.linearRampToValueAtTime(1.1+power*.25,n+.3);bz.out.gain.setTargetAtTime(1.05+power*.1,n+1,.7);
    var bp=bq('bandpass',300,1.1),r=src(noise(6,'white'),n,function(p,tt){p.linearRampToValueAtTime(.8*power,tt+.3);p.setTargetAtTime(0,tt+.8,.45);},[bp]);
    bp.frequency.setValueAtTime(300,n);bp.frequency.exponentialRampToValueAtTime(2600+power*800,n+.5);bp.frequency.exponentialRampToValueAtTime(600,n+1.8);
    r.s.loop=true;toFx(r.g,.4);r.s.start(n,Math.random()*4);r.s.stop(n+2.8);
  }
  /* 잦아듦: 바람이 멎고 하늘이 환하게 개며 맑은 종소리와 따뜻한 화음 */
  function calm(){
    bzWanted=false;
    if(!bz||bz.end)return;bz.end=true;clearInterval(bz.timer);var n=ctx.currentTime,b=bz;
    hold(b.out.gain,n);b.out.gain.setTargetAtTime(0,n+.1,.8);
    b.h.forEach(function(h){h.b.frequency.setTargetAtTime(h.f*.55,n,.8);});b.lp.frequency.setTargetAtTime(220,n,.9);b.rb.frequency.setTargetAtTime(300,n,.8);b.wh.gain.setTargetAtTime(0,n,.2);
    setTimeout(function(){b.src.forEach(function(s){try{s.stop()}catch(e){}});if(bz===b)bz=null;},6500);
    if(off)return;
    [72,76,79,84].forEach(function(m){var tt=n+.5,o=ctx.createOscillator(),g=ctx.createGain(),f=bq('lowpass',1800,.3);o.type='triangle';o.frequency.value=hz(m);
      g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.03,tt+1.6);g.gain.setTargetAtTime(0,tt+2.6,1.1);o.connect(f);f.connect(g);toFx(g,.9);o.start(tt);o.stop(tt+8);});
    [88,91,95,100,103].forEach(function(m,i){var tt=n+.9+i*.26,o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();
      o.type='sine';o.frequency.value=hz(m);o2.type='sine';o2.frequency.value=hz(m)*2.01;g2.gain.value=.15;
      g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(.09-i*.009,tt+.01);g.gain.exponentialRampToValueAtTime(.0004,tt+2.8);
      o2.connect(g2);g2.connect(g);o.connect(g);toFx(g,.9);o.start(tt);o2.start(tt);o.stop(tt+3);o2.stop(tt+3);});
  }

  /* ── 배경음악: 잔잔하고 밝은 피아노·현악 느낌 (72 BPM, C–G–Am–F 계열) ── */
  var BPM=72, E=60/BPM/2; /* 8분음표 길이 */
  var CH=[ /* 화음(미디 번호): 베이스, 화음 3음 */
    {b:48,c:[60,64,67]},{b:43,c:[59,62,67]},{b:45,c:[60,64,69]},{b:41,c:[60,65,69]},
    {b:48,c:[60,64,67]},{b:40,c:[59,64,67]},{b:41,c:[60,65,69]},{b:43,c:[59,62,65]}
  ];
  var PENTA=[72,74,76,79,81,84];
  function hz(m){return 440*Math.pow(2,(m-69)/12);}
  function pad(m,t,dur){
    [-6,6].forEach(function(dt){
      var o=ctx.createOscillator(),g=ctx.createGain(),f=bq('lowpass',1400,.3);
      o.type='triangle';o.frequency.value=hz(m);o.detune.value=dt;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.022,t+1.2);g.gain.setValueAtTime(.022,t+dur-1);g.gain.linearRampToValueAtTime(0,t+dur+.6);
      o.connect(f);f.connect(g);g.connect(musBus);var w=ctx.createGain();w.gain.value=.6;g.connect(w);w.connect(verb);
      o.start(t);o.stop(t+dur+.8);
    });
  }
  function bell(m,t,vol,len){ /* 맑은 피아노·종소리 */
    var o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();
    o.type='sine';o.frequency.value=hz(m);o2.type='sine';o2.frequency.value=hz(m)*2.005;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+len);
    g2.gain.value=.18;o2.connect(g2);g2.connect(g);o.connect(g);
    g.connect(musBus);var w=ctx.createGain();w.gain.value=.9;g.connect(w);w.connect(verb);
    o.start(t);o2.start(t);o.stop(t+len+.1);o2.stop(t+len+.1);
  }
  function bass(m,t,dur){
    var o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=hz(m);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.connect(g);g.connect(musBus);o.start(t);o.stop(t+dur+.1);
  }

  /* ── 크리스마스판 배경음: 징글벨 (1857년 곡, 저작권 만료 · 음원 파일 없이 직접 연주) ──
     페이지에서 sound.js 보다 먼저 window.SND_SONG='jingle' 을 적으면 이 곡이 나옵니다. */
  var JB_E=60/112/2; /* 8분음표 (1분에 112박) */
  var JB_M=[[76,2],[76,2],[76,4],[76,2],[76,2],[76,4],[76,2],[79,2],[72,3],[74,1],[76,8],
            [77,2],[77,2],[77,3],[77,1],[77,2],[76,2],[76,2],[76,1],[76,1],[76,2],[74,2],[74,2],[76,2],[74,4],[79,4],
            [76,2],[76,2],[76,4],[76,2],[76,2],[76,4],[76,2],[79,2],[72,3],[74,1],[76,8],
            [77,2],[77,2],[77,3],[77,1],[77,2],[76,2],[76,2],[76,1],[76,1],[79,2],[79,2],[77,2],[74,2],[72,8]];
  var JB_C=[ /* 마디별 화음 */
    {b:48,c:[60,64,67]},{b:48,c:[60,64,67]},{b:48,c:[60,64,67]},{b:48,c:[60,64,67]},
    {b:41,c:[60,65,69]},{b:48,c:[60,64,67]},{b:50,c:[62,66,69]},{b:43,c:[59,62,67]},
    {b:48,c:[60,64,67]},{b:48,c:[60,64,67]},{b:48,c:[60,64,67]},{b:48,c:[60,64,67]},
    {b:41,c:[60,65,69]},{b:48,c:[60,64,67]},{b:43,c:[59,62,65]},{b:48,c:[60,64,67]}];
  var JB_AT={};(function(){var k=0;JB_M.forEach(function(n){JB_AT[k]=n;k+=n[1];});})();
  function sleigh(t,v){ /* 썰매 방울 */
    var hp=bq('highpass',7000,.7);
    var r=src(noise(1,'white'),t,function(p,tt){p.linearRampToValueAtTime(v,tt+.004);p.exponentialRampToValueAtTime(.0005,tt+.12);},[hp]);
    r.g.connect(musBus);r.s.start(t,Math.random()*.8);r.s.stop(t+.2);
  }
  function schedJingle(){
    while(schedT<ctx.currentTime+1.2){
      var i=step%128,bar=Math.floor(i/8),k=i%8,ch=JB_C[bar],t=schedT,lap=Math.floor(step/128);
      if(k===0){pad(ch.c[0],t,JB_E*8);pad(ch.c[1],t,JB_E*8);pad(ch.c[2],t,JB_E*8);bass(ch.b,t,JB_E*3);}
      if(k===4)bass(ch.b+7,t,JB_E*3);
      if(k===2||k===6){bell(ch.c[1]+12,t,.022,.5);bell(ch.c[2]+12,t,.018,.5);} /* 쿵-짝 반주 */
      if(k%2===0)sleigh(t,k%4===0?.05:.03);
      var n=JB_AT[i];
      if(n){bell(n[0],t,.075,Math.max(.6,JB_E*n[1]*1.4));if(lap%2===1)bell(n[0]+12,t,.025,1.2);} /* 두 번째 바퀴엔 위 옥타브가 겹쳐 반짝임 */
      schedT+=JB_E;step++;
      if(i===127)schedT+=JB_E*8; /* 한 바퀴 끝나면 한 마디 쉼 */
    }
  }
  var ARP=[0,1,2,1,3,2,1,2];
  function sched(){
    if(!bgmOn)return;
    if(window.SND_SONG==='jingle')return schedJingle();
    while(schedT<ctx.currentTime+1.2){
      var bar=Math.floor(step/8)%CH.length,i=step%8,ch=CH[bar],t=schedT;
      if(i===0){pad(ch.c[0],t,E*8);pad(ch.c[1],t,E*8);pad(ch.c[2],t,E*8);bass(ch.b,t,E*7);}
      if(i===4)bass(ch.b+12,t,E*3);
      var n=ARP[i],note=n<3?ch.c[n]+12:ch.c[0]+24;
      bell(note,t,.05+(i===0?.02:0),1.6);
      /* 가끔 위에서 반짝이는 선율 */
      if((i===2||i===6)&&Math.random()<.35){var m=PENTA[Math.floor(Math.random()*PENTA.length)];
        if(ch.c.some(function(c){return (c%12)===(m%12)})||Math.random()<.5)bell(m+12,t+E*.5,.03,2.2);}
      schedT+=E*(i%2?0.94:1.06);step++; /* 살짝 흔들리는 박자 */
    }
  }
  function bgmGo(delay){
    if(bgmOn||off||!running())return;
    bgmOn=true;schedT=ctx.currentTime+(delay||0)/1000;step=0;
    musBus.gain.cancelScheduledValues(ctx.currentTime);
    musBus.gain.setValueAtTime(0,ctx.currentTime);musBus.gain.setValueAtTime(0,schedT);
    musBus.gain.linearRampToValueAtTime(1.3,schedT+4);
    clearInterval(timer);timer=setInterval(sched,250);sched();
    paint();
  }
  function startBgm(delay){bgmWanted=true;if(running())bgmGo(delay);else paint();}

  /* 켜기/끄기 */
  function setOff(v){
    off=v;wr(v);init();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(v?0:1,ctx.currentTime,.25);
    if(v){ /* 끄기: 음악을 완전히 멈춤 */
      bgmOn=false;clearInterval(timer);
      setTimeout(function(){if(off&&ctx.state==='running')ctx.suspend();},900);
    } else {unlock();bgmWanted=true;if(running()&&!bgmOn)bgmGo(300);}
    paint();
  }

  /* ── 왼쪽 아래 ♪ 버튼 ── */
  function css(){
    var s=document.createElement('style');
    s.textContent='.snd-btn{position:fixed;left:20px;bottom:20px;z-index:65;display:flex;align-items:center;gap:8px;height:44px;min-width:44px;padding:0 12px;border-radius:999px;border:1px solid rgba(205,155,52,.75);background:rgba(15,35,64,.86);color:#fff;font:700 13px/1 "IBM Plex Sans KR","Noto Sans KR",sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(15,35,64,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);transition:background .3s}'+
      '.snd-btn:hover{background:rgba(205,155,52,.9);color:#0F2340}'+
      '.snd-btn svg{width:18px;height:18px;flex:none}.snd-btn *{pointer-events:none}'+
      '.snd-btn .eq{display:flex;align-items:flex-end;gap:2px;height:14px}.snd-btn .eq i{width:3px;background:#E6C77F;border-radius:1px;height:4px}'+
      '.snd-btn.play .eq i{animation:sndEq 1s ease-in-out infinite}.snd-btn.play .eq i:nth-child(2){animation-delay:.25s}.snd-btn.play .eq i:nth-child(3){animation-delay:.5s}'+
      '@keyframes sndEq{0%,100%{height:4px}50%{height:14px}}'+
      '.snd-btn.ask{animation:sndAsk 2s ease-in-out infinite}@keyframes sndAsk{0%,100%{box-shadow:0 0 0 0 rgba(205,155,52,.55)}50%{box-shadow:0 0 0 8px rgba(205,155,52,0)}}'+
      '.snd-intro{position:absolute;left:24px;bottom:24px;z-index:3;border:1px solid rgba(230,199,127,.7);background:rgba(10,24,48,.55);color:#fff;font:600 13px "IBM Plex Sans KR","Noto Sans KR",sans-serif;padding:8px 16px;border-radius:999px;cursor:pointer;animation:sndAsk 2s ease-in-out infinite}'+
      '.snd-intro:hover{background:rgba(205,155,52,.45)}'+
      '@media (max-width:760px){.snd-btn{left:14px;bottom:14px;height:40px;min-width:40px}.snd-intro{left:16px;bottom:20px}}'+
      '@media print{.snd-btn{display:none}}';
    document.head.appendChild(s);
  }
  var IC_ON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var IC_OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>';
  function paint(){
    if(!btn)return;
    var playing=!off&&running()&&bgmOn, ask=!off&&!running();
    btn.className='snd-btn'+(playing?' play':'')+(ask?' ask':'');
    var html=off?IC_OFF+'<span>소리 꺼짐</span>':ask?IC_ON+'<span>소리 켜기</span>':IC_ON+'<span class="eq"><i></i><i></i><i></i></span><span>BGM 끄기</span>';
    if(btn.__h!==html){btn.innerHTML=html;btn.__h=html;} /* 같은 모양이면 다시 그리지 않음(누르는 도중 바뀌면 클릭이 사라짐) */
    btn.setAttribute('aria-label',off?'소리 켜기':'소리 끄기');
    btn.title=off?'눌러서 배경음악 켜기':ask?'눌러서 소리 듣기':'눌러서 소리 끄기';
    var ib=document.querySelector('.snd-intro');if(ib&&(off||running()))ib.remove();
  }
  function mount(){
    css();
    btn=document.createElement('button');btn.type='button';
    btn.addEventListener('click',function(e){e.stopPropagation();
      if(off)setOff(false); else if(!running())unlock(); else setOff(true);});
    document.body.appendChild(btn);
    /* 첫 연출 화면 위 「소리 켜고 보기」 (소리가 막혀 있을 때만) */
    var it=document.getElementById('intro');
    if(!it)startBgm(0); /* 첫 연출이 없는 화면은 바로 BGM */
    if(it&&!off){
      init();
      if(!running()){
        var ib=document.createElement('button');ib.type='button';ib.className='snd-intro';ib.innerHTML='🔊 소리 켜고 보기';
        ib.addEventListener('click',function(e){e.stopPropagation();unlock();ib.remove();});
        it.appendChild(ib);
      }
    }
    paint();
  }
  /* 화면 어디든 처음 누르면 소리 잠금 풀기 */
  ['pointerdown','keydown','touchend'].forEach(function(ev){
    document.addEventListener(ev,function h(){if(!off)unlock();},{capture:true,passive:true});
  });
  /* 다른 탭·다른 앱으로 가거나 화면을 끄면 바로 소리를 멈춤 */
  function hush(){if(!ctx||ctx.state==='closed')return;try{master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(0,ctx.currentTime);}catch(e){}ctx.suspend();}
  function wake(){if(!ctx||ctx.state==='closed'||off||document.hidden)return;master.gain.setTargetAtTime(1,ctx.currentTime,.3);var p=ctx.resume();if(p&&p.then)p.then(paint);}
  addEventListener('pagehide',function(){hush();}); /* 페이지를 떠나면 끔 */
  addEventListener('pageshow',function(e){if(e.persisted)wake();});
  addEventListener('blur',function(){if(document.hidden)hush();});
  document.addEventListener('visibilitychange',function(){
    if(!ctx)return;if(document.hidden)hush();else wake();
  });

  /* 소리 잠금 상태를 미리 확인 (재방문 등으로 바로 켜지는 브라우저도 있음) */
  try{init();if(ctx.state!=='running')ctx.resume();}catch(e){}

  window.SND={rumble:rumble,thunder:thunder,blizzard:blizzard,gust:gust,calm:calm,startBgm:startBgm,unlocked:running,setOff:setOff};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
