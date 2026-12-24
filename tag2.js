/* 냉장고 슬라이딩 */
function slideInit(){ return [
  {id:'apple',l:'🍎 나',r:1,c:0,n:2,d:'h',bg:'#ffcfd2',me:1},{id:'milk',l:'🥛',r:0,c:2,n:2,d:'v',bg:'#fff3b0'},{id:'kimchi',l:'🫙',r:1,c:3,n:2,d:'v',bg:'#d7e3ff'},
  {id:'banchan',l:'🍱 반찬통',r:0,c:3,n:2,d:'h',bg:'#cdeccf'},{id:'ketchup',l:'🥫 케첩',r:2,c:0,n:2,d:'h',bg:'#fde2c4'},{id:'butter',l:'🧈 버터',r:3,c:1,n:2,d:'h',bg:'#e8dcff'}]; }
PZ.slide = { html:function(){ return '<div class="fridge" id="fr"><span class="door">문 →</span></div><div class="arrows" id="arw"></div><div class="center muted" style="font-size:13px" id="mvs">칸을 눌러 고르세요</div>'; },
  bind:function(st,c,api){ var B=c.L.slide=c.L.slide||slideInit(), sel=null, moves=0, CW=56, P=5;
    function occ(skip){ var o={}; B.forEach(function(b){ if(b===skip) return; for(var k=0;k<b.n;k++){ var r=b.r+(b.d==='v'?k:0), cc=b.c+(b.d==='h'?k:0); o[r+','+cc]=1; } }); return o; }
    function can(b,dr,dc){ var o=occ(b); for(var k=0;k<b.n;k++){ var r=b.r+(b.d==='v'?k:0)+dr, cc=b.c+(b.d==='h'?k:0)+dc; if(r<0||r>3||cc<0||cc>4||o[r+','+cc]) return false; } return true; }
    function draw(){ var fr=q('#fr'); qa('.blk',fr).forEach(function(x){x.remove();});
      B.forEach(function(b){ var d=document.createElement('div'); d.className='blk'+(sel===b?' selb':''); d.style.left=(P+b.c*CW)+'px'; d.style.top=(P+b.r*CW)+'px';
        d.style.width=((b.d==='h'?b.n:1)*CW-6)+'px'; d.style.height=((b.d==='v'?b.n:1)*CW-6)+'px'; d.style.background=b.bg; d.innerHTML=b.l; d.onclick=function(){ sel=b; draw(); }; fr.appendChild(d); });
      var a=q('#arw'); if(!sel){ a.innerHTML=''; return; }
      var dirs = sel.d==='h' ? [['◀',0,-1],['▶',0,1]] : [['▲',-1,0],['▼',1,0]];
      a.innerHTML=dirs.map(function(x,i){ return '<button class="alt" data-k="'+i+'">'+x[0]+'</button>'; }).join('');
      qa('#arw button').forEach(function(btn){ btn.onclick=function(){ if(api.locked()) return; var x=dirs[+btn.dataset.k];
        if(!can(sel,x[1],x[2])){ btn.classList.add('shake'); setTimeout(function(){ btn.classList.remove('shake'); },400); return; }
        sel.r+=x[1]; sel.c+=x[2]; moves++; tone([420],.03); q('#mvs').textContent='이동 '+moves+'회'; draw();
        var ap=B[0]; if(ap.r===1 && ap.c+ap.n-1===4){ api.ok(st.fb); } }; }); }
    draw(); var drain=setInterval(function(){ if(api.locked()||q('.modal')||q('.ending')) return; api.hurt(1,'drain'); },3000); api.timer(drain);
    c.L.cheat=function(){ api.ok(st.fb); }; } };

/* 문지르기 */
PZ.scratch = { html:function(st){ var under = st.kind==='label'
      ? '<div class="under"><div style="text-align:center">'+objArt('pet','happy',96)+'<div class="ju" style="font-size:15px">라벨이 벗겨졌다! 투명한 몸</div></div></div>'
      : '<div class="under" style="background:linear-gradient(#a57a4f,#7b5634)">'+[['S',22,14],['O',62,36],['I',30,58],['L',70,80]].map(function(x){ return '<span style="position:absolute;left:'+x[1]+'%;top:'+x[2]+'%;font-family:Black Han Sans;font-size:34px;color:#fff;-webkit-text-stroke:2px #2b1d12">'+x[0]+'</span>'; }).join('')+'</div>';
    return '<div class="scr" id="scr"><span class="pct" id="pct">0%</span>'+under+'<canvas id="cv"></canvas></div>'; },
  bind:function(st,c,api){ var box=q('#scr'), cv=q('#cv'), W=box.clientWidth, H=box.clientHeight; cv.width=W; cv.height=H; var g=cv.getContext('2d');
    var need = st.need + (st.kind==='label' && c.team.label==='glue' ? .2 : 0);
    if(st.kind==='label'){ g.fillStyle='#ffe07a'; g.fillRect(0,0,W,H); g.fillStyle='#f2c94c'; for(var x=-H;x<W;x+=28){ g.beginPath(); g.moveTo(x,0); g.lineTo(x+14,0); g.lineTo(x+14+H,H); g.lineTo(x+H,H); g.fill(); }
      g.fillStyle='#2b1d12'; g.font='28px Black Han Sans, sans-serif'; g.textAlign='center'; g.fillText('LABEL',W/2,H/2); g.font='14px Jua, sans-serif'; g.fillText(c.team.label==='glue'?'통째 접착 — 잘 안 벗겨짐':'절취선 ✂ - - - - -',W/2,H/2+26); }
    else { var gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#6b4a2e'); gr.addColorStop(.5,'#5a3d25'); gr.addColorStop(1,'#4a311d'); g.fillStyle=gr; g.fillRect(0,0,W,H);
      for(var i=0;i<140;i++){ g.fillStyle=['#8a6440','#3e2a19','#9b7a55'][i%3]; g.beginPath(); g.arc(Math.random()*W,Math.random()*H,2+Math.random()*4,0,7); g.fill(); }
      g.fillStyle='#fff'; g.font='16px Jua, sans-serif'; g.textAlign='center'; g.fillText('문질러서 파 보기 ⛏',W/2,H/2); }
    g.globalCompositeOperation='destination-out'; var down=false, cnt=0, done=false, br = st.kind==='label'&&c.team.label==='glue' ? 16 : 24;
    function at(e){ var r=cv.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; }
    function rub(e){ if(!down||done||api.locked()) return; var p=at(e); g.beginPath(); g.arc(p[0],p[1],br,0,7); g.fill(); if(++cnt%8===0) check(); }
    function check(){ var d=g.getImageData(0,0,W,H).data, clear=0, tot=0; for(var i=3;i<d.length;i+=4*37){ tot++; if(d[i]<40) clear++; } var pct=clear/tot; q('#pct').textContent=Math.round(pct*100)+'%';
      if(pct>=need && !done){ done=true; g.clearRect(0,0,W,H); api.ok(st.fb); } }
    cv.addEventListener('pointerdown',function(e){ down=true; cv.setPointerCapture&&cv.setPointerCapture(e.pointerId); rub(e); });
    cv.addEventListener('pointermove',rub); cv.addEventListener('pointerup',function(){ down=false; check(); });
    c.L.cheat=function(){ if(!done){ done=true; g.clearRect(0,0,W,H); api.ok(st.fb); } }; } };

/* 조각 맞추기 */
PZ.pieces = { html:function(st){ return '<div class="bag" id="bag">'+st.slots.map(function(s){ return '<div class="slot" data-id="'+s.id+'" style="left:'+s.x+'%;top:'+s.y+'%;width:'+s.w+'%;height:'+s.h+'%;'+(s.id==='body'?'border-radius:8px 8px 40px 40px':'')+(s.id==='handle'?';border-radius:40px 40px 0 0;border-bottom:none':'')+'">'+s.l+'</div>'; }).join('')+'</div>'
    +'<div class="tray">'+shuffleIdx(st.pieces.length,st.id).map(function(i){ var p=st.pieces[i]; return '<div class="piece" data-i="'+i+'"><span style="font-size:22px">'+p.e+'</span>'+p.l+'</div>'; }).join('')+'</div>'; },
  bind:function(st,c,api){ var sel=null, placed=0;
    qa('.piece').forEach(function(d){ d.onclick=function(){ if(d.classList.contains('used')) return; qa('.piece').forEach(function(x){x.classList.remove('selp');}); d.classList.add('selp'); sel=+d.dataset.i; qa('.slot').forEach(function(s){ if(!s.classList.contains('full')) s.classList.add('hot'); }); }; });
    qa('.slot').forEach(function(s){ s.onclick=function(e){ e.stopPropagation(); if(api.locked()||sel==null||s.classList.contains('full')) return; var p=st.pieces[sel];
      if(p.s===s.dataset.id){ s.classList.add('full'); s.classList.remove('hot'); s.innerHTML=p.e+'<br>'+p.l; var pd=q('.piece[data-i="'+sel+'"]'); pd.classList.add('used'); pd.classList.remove('selp'); sel=null; qa('.slot').forEach(function(x){x.classList.remove('hot');}); placed++; tone([520,780],.05);
        if(placed===st.slots.length) api.ok(st.fb); }
      else api.bad(p.l+'은(는) 여기엔 안 맞아! 모양과 쓰임을 생각해 봐.', s); }; }); } };

/* 분해 */
PZ.disasm = { html:function(st){ return '<div class="parts">'+st.parts.map(function(p,i){ var sc=''; for(var k=0;k<p.s;k++) sc+='<button class="screw" data-p="'+i+'">🔩</button>';
      return '<div class="part" data-i="'+i+'"><span style="font-size:22px">'+p.e+'</span>'+p.n+'<span class="screws">'+sc+'</span><div class="bins" style="display:none">'+['나무','금속','플라스틱'].map(function(m){ return '<button class="alt" data-m="'+m+'">'+({'나무':'🪵','금속':'🔩','플라스틱':'🧴'}[m])+' '+m+'</button>'; }).join('')+'</div></div>'; }).join('')+'</div>'; },
  bind:function(st,c,api){ var left=st.parts.map(function(p){return p.s;}), done=0;
    qa('.part').forEach(function(el){ var i=+el.dataset.i; if(!left[i]) q('.bins',el).style.display='flex';
      qa('.screw',el).forEach(function(b){ b.onclick=function(){ if(b.classList.contains('out')) return; b.classList.add('out'); left[i]--; tone([260,200],.04); if(!left[i]) q('.bins',el).style.display='flex'; }; });
      qa('.bins button',el).forEach(function(b){ b.onclick=function(){ if(api.locked()||el.classList.contains('done')) return;
        if(b.dataset.m===st.parts[i].m){ el.classList.add('done'); q('.bins',el).innerHTML='<span class="ju">✓ '+b.dataset.m+' 통으로</span>'; done++; tone([520,780],.05); if(done===st.parts.length) api.ok(st.fb); }
        else api.bad(st.parts[i].n+'은(는) '+b.dataset.m+'이(가) 아니야!', el); }; }); }); } };

/* ============================== 저장소 (Firebase / 로컬) ============================== */
function clone(o){ return o==null?o:JSON.parse(JSON.stringify(o)); }
var LocalStore = {
  key:'tag_local_db_v2', subs:[], ch:null, mode:'local',
  init:function(){ var self=this;
    try{ this.ch=new BroadcastChannel('tag_bus2'); this.ch.onmessage=function(){ self.fire(); }; }catch(e){}
    window.addEventListener('storage', function(e){ if(e.key===self.key) self.fire(); });
    return Promise.resolve(); },
  read:function(){ try{ return JSON.parse(localStorage.getItem(this.key)) || {rooms:{}}; }catch(e){ return {rooms:{}}; } },
  write:function(db){ try{ localStorage.setItem(this.key, JSON.stringify(db)); }catch(e){} if(this.ch) try{ this.ch.postMessage(1); }catch(e){} this.fire(); },
  fire:function(){ this.subs.slice().forEach(function(f){ try{ f(); }catch(e){ console.error(e); } }); },
  room:function(db,cls){ db.rooms[cls]=db.rooms[cls]||{teams:{},events:[]}; return db.rooms[cls]; },
  updateTeam:function(cls,id,fn){ var db=this.read(), r=this.room(db,cls); var nt=fn(clone(r.teams[id]||null));
    if(nt===undefined) return Promise.resolve(r.teams[id]||null);
    if(nt===null) delete r.teams[id]; else r.teams[id]=storeDoc(nt); this.write(db); return Promise.resolve(nt); },
  pushEvent:function(cls,text,kind){ var db=this.read(), r=this.room(db,cls); r.events.push({ts:Date.now(),text:text,kind:kind||''}); r.events=r.events.slice(-40); this.write(db); return Promise.resolve(); },
  watchTeam:function(cls,id,cb){ var self=this; var f=function(){ var r=self.read().rooms[cls]; cb(r&&r.teams[id]?r.teams[id]:null); };
    this.subs.push(f); f(); return function(){ self.subs=self.subs.filter(function(x){return x!==f;}); }; },
  watchRoom:function(cls,cb){ var self=this; var f=function(){ cb(clone(self.read().rooms[cls]||{teams:{},events:[]})); };
    this.subs.push(f); f(); return function(){ self.subs=self.subs.filter(function(x){return x!==f;}); }; },
  clearRoom:function(cls){ var db=this.read(); delete db.rooms[cls]; this.write(db); return Promise.resolve(); },
  getTeams:function(cls){ var r=(this.read().rooms||{})[cls]; return Promise.resolve(clone((r&&r.teams)||{})); },
  watchAll:function(cb){ var self=this; var f=function(){ cb(clone(self.read().rooms||{})); }; this.subs.push(f); f(); return function(){ self.subs=self.subs.filter(function(x){return x!==f;}); }; }
};
/* 저장용 사본: 일회성 이벤트(_ev)는 빼고, undefined 값은 지워서 Firestore가 거부하지 않게 */
function storeDoc(nt){ var c=JSON.parse(JSON.stringify(nt)); delete c._ev; return c; }
var FireStore = {
  mode:'firebase', db:null,
  init:function(){ var v='10.12.2', self=this;
    function load(s){ return new Promise(function(res,rej){ var e=document.createElement('script'); e.src=s; e.onload=res; e.onerror=rej; document.head.appendChild(e); }); }
    return load('https://www.gstatic.com/firebasejs/'+v+'/firebase-app-compat.js')
      .then(function(){ return load('https://www.gstatic.com/firebasejs/'+v+'/firebase-firestore-compat.js'); })
      .then(function(){ firebase.initializeApp(CONFIG.firebase); self.db=firebase.firestore(); }); },
  roomRef:function(cls){ return this.db.collection(CONFIG.collection).doc(cls); },
  teamRef:function(cls,id){ return this.roomRef(cls).collection('teams').doc(String(id)); },
  updateTeam:function(cls,id,fn){ var ref=this.teamRef(cls,id);
    return this.db.runTransaction(function(tx){ return tx.get(ref).then(function(s){ var t=s.exists?s.data():null; var nt=fn(clone(t));
      if(nt===undefined) return t; if(nt===null){ tx.delete(ref); return null; } tx.set(ref,storeDoc(nt)); return nt; }); })
    .then(function(res){ if(res && !FireStore._touched[cls]){ FireStore._touched[cls]=1; FireStore.roomRef(cls).set({cls:cls, touched:Date.now()},{merge:true}).catch(function(){}); } return res; }); },
  _touched:{},
  watchAll:function(cb){ var self=this, rooms={}, subs={}, t=null; function emit(){ clearTimeout(t); t=setTimeout(function(){ cb(clone(rooms)); },150); }
    var u=this.db.collection(CONFIG.collection).onSnapshot(function(qq){ var seen={}; qq.forEach(function(d){ var id=d.id; seen[id]=1; rooms[id]=rooms[id]||{teams:{},events:[]}; rooms[id].events=d.data().events||[];
        if(!subs[id]) subs[id]=self.roomRef(id).collection('teams').onSnapshot(function(q2){ rooms[id].teams={}; q2.forEach(function(x){ rooms[id].teams[x.id]=x.data(); }); emit(); }); });
      Object.keys(subs).forEach(function(id){ if(!seen[id]){ subs[id](); delete subs[id]; delete rooms[id]; } }); emit(); });
    return function(){ u(); Object.keys(subs).forEach(function(id){ subs[id](); }); }; },
  pushEvent:function(cls,text,kind){ var ref=this.roomRef(cls);
    return this.db.runTransaction(function(tx){ return tx.get(ref).then(function(s){ var r=s.exists?s.data():{events:[]};
      r.events=(r.events||[]).concat([{ts:Date.now(),text:text,kind:kind||''}]).slice(-40); tx.set(ref,r); }); }).catch(function(e){ console.warn(e); }); },
  watchTeam:function(cls,id,cb){ return this.teamRef(cls,id).onSnapshot(function(s){ cb(s.exists?s.data():null); }); },
  getTeams:function(cls){ return this.roomRef(cls).collection('teams').get().then(function(qq){ var o={}; qq.forEach(function(d){ o[d.id]=d.data(); }); return o; }); },
  watchRoom:function(cls,cb){ var room={teams:{},events:[]};
    var u1=this.roomRef(cls).onSnapshot(function(s){ room.events=(s.exists&&s.data().events)||[]; cb(clone(room)); });
    var u2=this.roomRef(cls).collection('teams').onSnapshot(function(qq){ room.teams={}; qq.forEach(function(d){ room.teams[d.id]=d.data(); }); cb(clone(room)); });
    return function(){ u1(); u2(); }; },
  clearRoom:function(cls){ var self=this; return this.roomRef(cls).collection('teams').get().then(function(qq){ var b=self.db.batch(); qq.forEach(function(d){ b.delete(d.ref); }); b.delete(self.roomRef(cls)); return b.commit(); }); }
};
var S = null;

/* ============================== 공통 ============================== */
var $app=document.getElementById('app');
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function $(id){ return document.getElementById(id); }
function toast(t,ms){ var d=document.createElement('div'); d.className='toast'; d.innerHTML=t; document.body.appendChild(d); setTimeout(function(){ d.remove(); },ms||2600); }
function fmt(s){ s=Math.max(0,Math.floor(s)); return Math.floor(s/60)+':'+('0'+s%60).slice(-2); }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
var SHUF={}; function shuffleIdx(n,id){ if(!SHUF[id]){ var a=[]; for(var i=0;i<n;i++) a.push(i); SHUF[id]=shuffle(a); } return SHUF[id]; }
var AC=null;
function tone(fs,d,type){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); fs.forEach(function(f,i){ var o=AC.createOscillator(),g=AC.createGain(); o.type=type||'triangle'; o.frequency.value=f; var t=AC.currentTime+i*d; g.gain.setValueAtTime(.11,t); g.gain.exponentialRampToValueAtTime(.001,t+d*1.3); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+d*1.4); }); }catch(e){} }
function noise(dur,freq,vol,when){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); var n=Math.floor(AC.sampleRate*dur), buf=AC.createBuffer(1,n,AC.sampleRate), d=buf.getChannelData(0); for(var i=0;i<n;i++) d[i]=(Math.random()*2-1)*(1-i/n);
  var src=AC.createBufferSource(); src.buffer=buf; var f=AC.createBiquadFilter(); f.type='bandpass'; f.frequency.value=freq||1200; f.Q.value=1.2; var g=AC.createGain(); g.gain.value=vol||.25; src.connect(f); f.connect(g); g.connect(AC.destination); src.start(AC.currentTime+(when||0)); }catch(e){} }
function later(ms,f){ setTimeout(f,ms); }
/* 상황별 효과음 */
var SFX={
  tap:function(){ tone([1400],.025,'square'); },
  ok:function(){ tone([784,1175],.09,'sine'); later(160,function(){ tone([1568,2093],.05,'sine'); }); },
  bad:function(){ tone([150,110],.18,'square'); },
  claw:function(){ noise(.25,300,.35); tone([95,70],.12,'square'); later(380,function(){ noise(.12,2200,.25); tone([1800,1500],.03,'square'); }); },
  hint:function(){ tone([523,659,784,1047],.06,'sine'); },
  clue:function(){ tone([1318,1760],.12,'sine'); },
  arrive:function(){ tone([988,784],.32,'sine'); },
  unlock:function(){ noise(.05,3000,.35); later(90,function(){ noise(.05,2400,.35); tone([1046,1568],.07,'sine'); }); },
  stamp:function(){ noise(.12,180,.45); tone([70],.1,'square'); },
  death:function(){ noise(.6,200,.3); tone([400,300,200,120],.22,'sawtooth'); },
  win:function(){ tone([523,659,784],.1,'square'); later(330,function(){ tone([1046],.35,'square'); }); later(700,function(){ tone([784,1046,1318],.09,'sine'); }); },
  press:function(){ noise(.45,500,.4); tone([90,60],.12,'square'); later(260,function(){ noise(.35,3500,.25); tone([1200,800,400],.05,'sawtooth'); }); },
  key:function(n){ tone([440+(n||0)*130],.08,'square'); noise(.04,2500,.2); },
  gear:function(){ tone([180,150,180,150],.07,'square'); noise(.3,800,.15); },
  ding:function(){ tone([1568,1318],.25,'sine'); },
  pop:function(){ tone([520,880],.04,'triangle'); }
};
function sOk(){ SFX.ok(); } function sNo(){ SFX.bad(); } function sWin(){ SFX.win(); } function sDeath(){ SFX.death(); }
var CLAW_BASE='', CLAW_T=null, CLAW_G=null;
/* 집게 높이 = 내구도에 비례. 100이면 숨어 있고, 깎일수록 점점 내려와 머문다 */
function clawLevel(g){ var c=$('claw'); if(!c) return; if(g===null||g===undefined||g>=100){ c.style.top='0px'; CLAW_G=null; return; }
  g=Math.max(0,g); var top=Math.round((100-g)*3.1); var prev=CLAW_G; CLAW_G=g; c.style.top=top+'px';
  if(prev!==null && g<prev && !c.classList.contains('drop')){ c.classList.remove('shake2'); c.getBoundingClientRect(); c.classList.add('shake2'); }
  vignette(g<=30); }
function claw(mode){ var c=$('claw'); if(!c) return; clearTimeout(CLAW_T);
  if(mode!=='drop') CLAW_BASE=mode||'';
  c.classList.remove('drop','hover'); c.style.animation='none'; c.getBoundingClientRect(); c.style.animation='';
  if(mode) c.classList.add(mode);
  if(mode==='drop') SFX.claw();
  if(mode==='drop') CLAW_T=setTimeout(function(){ c.classList.remove('drop'); if(CLAW_BASE) c.classList.add(CLAW_BASE); },1450); }
function vignette(on){ $('vig').classList.toggle('on',!!on); }
function typeInto(el,text){ if(!el) return; el.textContent=''; var i=0; var timer=setInterval(function(){ i+=2; el.textContent=text.slice(0,i); if(i>=text.length) clearInterval(timer); },22); el.onclick=function(){ clearInterval(timer); el.textContent=text; }; }
function qs(k){ return new URLSearchParams(location.search).get(k); }
function hasQ(k){ return new URLSearchParams(location.search).has(k); }
function sticker(obj,mood,w){ return '<span class="sticker">'+objArt(obj,mood,w)+'</span>'; }
function moodOf(g){ return g<=30?'scared':(g<=60?'worried':'normal'); }
var TAPE='<div class="tape"><span>취급주의</span><span>FRAGILE</span><span>취급주의</span><span>THIS SIDE UP</span><span>취급주의</span></div>';
/* 앱 안 확인창 (브라우저 confirm/prompt 대신 — 미리보기·임베드에서도 작동) */
function askBox(o){ var d=document.createElement('div'); d.className='modal askm';
  d.innerHTML='<div class="lbl box pad center"><h3 style="font-size:22px">'+(o.title||'')+'</h3>'+(o.msg?'<p class="muted mt" style="line-height:1.6">'+o.msg+'</p>':'')
   +(o.input?'<input id="askIn" class="mt" type="'+o.input+'" placeholder="'+(o.ph||'')+'" autocomplete="off">':'')+'<div class="fb" id="askErr"></div>'
   +'<div class="row mt">'+(o.noCancel?'':'<button class="alt" id="askNo">'+(o.cancel||'취소')+'</button>')+'<button id="askOk">'+(o.ok||'확인')+'</button></div></div>';
  document.body.appendChild(d); var inp=d.querySelector('#askIn'); if(inp){ inp.focus(); inp.onkeydown=function(e){ if(e.key==='Enter') d.querySelector('#askOk').click(); }; }
  function close(){ d.remove(); }
  if(d.querySelector('#askNo')) d.querySelector('#askNo').onclick=function(){ close(); if(o.onCancel) o.onCancel(); };
  d.querySelector('#askOk').onclick=function(){ var v=inp?inp.value.trim():true; if(inp&&!v) return; if(o.check){ var err=o.check(v); if(err){ var e=d.querySelector('#askErr'); e.className='fb show no'; e.textContent='❌ '+err; if(inp){ inp.value=''; inp.focus(); } return; } } close(); if(o.cb) o.cb(v); }; }
function fb(okk,msg){ var f=$('fb'); if(!f) return; f.className='fb show '+(okk?'ok':'no'); f.innerHTML=(okk?'✅ ':'❌ ')+msg; }

/* ============================== 게임 규칙 ============================== */
function holderSeat(team,obj,r){ var i=team.objs.indexOf(obj); if(i<0) return null; if(team.solo) return team.seats[0]; return team.seats[(i+r)%team.n]; }
function objsOfSeat(team,seat,r){ if(team.solo) return team.objs.slice(); var k=team.seats.indexOf(seat); var out=[]; team.objs.forEach(function(o,i){ if((i+r)%team.n===k) out.push(o); }); return out; }
function pkey(obj,r){ return obj+'_'+r; }
function clueHost(team,clue){ if(team.objs.indexOf(clue.target)<0) return null; if(team.objs.indexOf(clue.prefer)>=0) return clue.prefer;
  if(team.solo) return clue.target; var hs=holderSeat(team,clue.target,clue.round); var k=(team.seats.indexOf(hs)+1)%team.n; return objsOfSeat(team,team.seats[k],clue.round)[0]; }
function roundComplete(team,r){ return team.objs.every(function(o){ var p=team.prog[pkey(o,r)]; return p&&p.done; }); }
function memosComplete(team,r){ if(team.solo||r>=3) return true; return team.objs.every(function(o){ return team.memos[pkey(o,r)]; }); }
function tryAdvance(team){ var r=team.round; if(team.status!=='play') return team;
  if(roundComplete(team,r) && memosComplete(team,r)){
    if(r<3){ team.round=r+1; team._ev={text:'📦 '+team.id+'모둠 물건이 한 칸씩 이동 — '+ROUNDS[r+1].name+' 라운드', kind:'round'}; }
    else { team.status='final'; team.final={presses:[],last:0}; team._ev={text:'🦾 '+team.id+'모둠이 선별장에 모였다. 집게가 내려온다…', kind:'final'}; } }
  return team; }
function newTeam(id,cls,solo){ return {id:String(id), cls:cls, solo:!!solo, status:'lobby', players:{}, seats:[], n:0, objs:[], round:0, prog:{}, gauge:{}, label:'tear', memories:{}, memos:{}, endings:{}, deathLog:[], deaths:0, stats:{}, final:null, created:Date.now(), start:0, end:0}; }
function startTeam(t){ if(!t||t.status!=='lobby') return undefined; var seats=SEATS.filter(function(s){ return t.players[s]; }); if(!seats.length) return undefined;
  if(seats.length===1) t.solo=true; t.seats=seats; t.n=t.solo?1:seats.length; t.objs=(OBJ_BY_N[t.n]||OBJ_BY_N[4]).slice(); t.objs.forEach(function(o){ t.gauge[o]=100; });
  t.status='play'; t.round=0; t.start=Date.now(); t._ev={text:'🚚 '+t.id+'모둠 출발! (물건 '+t.objs.length+'개 '+t.objs.map(function(o){return OBJ[o].emoji;}).join('')+')', kind:'start'}; return t; }
function flushEv(cls,t){ if(t&&t._ev){ var e=t._ev; delete t._ev; if(!t.solo) S.pushEvent(cls,e.text,e.kind); } }
function addLog(t,e){ t.log=t.log||{}; var seat=ME&&ME.seat||'A'; e.at=Date.now(); (t.log[seat]=t.log[seat]||[]).push(e); if(t.log[seat].length>200) t.log[seat]=t.log[seat].slice(-200); }
function stat(t,seat){ t.stats[seat]=t.stats[seat]||{wrong:0,hints:0,mist:{}}; return t.stats[seat]; }

/* ============================== 학생 ============================== */
var ME=null, unsub=null, TEAM=null, LOCAL={};
function saveMe(){ try{ if(ME) ME.at=Date.now(); localStorage.setItem('tag_me_v2', JSON.stringify(ME)); }catch(e){} }
function loadMe(){ try{ return JSON.parse(localStorage.getItem('tag_me_v2')); }catch(e){ return null; } }
function stopWatch(){ if(unsub){ unsub(); unsub=null; } }
function clearTimers(){ (LOCAL.timers||[]).forEach(function(t){ clearInterval(t); }); LOCAL.timers=[]; vignette(false); }

/* ---------- 오프닝: 택배 왔숑! ---------- */
var TRUCK='<svg viewBox="0 0 220 130" width="220"><rect x="82" y="20" width="132" height="82" rx="6" fill="#c99a5d" stroke="#2b1d12" stroke-width="4"/><rect x="82" y="44" width="132" height="12" fill="rgba(255,240,200,.75)"/>'
 +'<text x="148" y="88" text-anchor="middle" font-family="Black Han Sans" font-size="20" fill="#2b1d12">왔숑 택배</text><text x="148" y="40" text-anchor="middle" font-size="16">📦♻️</text>'
 +'<path d="M82 46h-42l-28 28v28h70z" fill="#ff5a3c" stroke="#2b1d12" stroke-width="4" stroke-linejoin="round"/><path d="M72 54h-28l-18 20h46z" fill="#dff1ff" stroke="#2b1d12" stroke-width="3"/>'
 +'<circle cx="16" cy="86" r="4" fill="#ffd34d" stroke="#2b1d12" stroke-width="2"/>'
 +'<g class="wh"><circle cx="46" cy="106" r="15" fill="#2b1d12"/><circle cx="46" cy="106" r="6" fill="#ddd"/><rect x="44" y="93" width="4" height="26" fill="#888"/></g><g class="wh"><circle cx="176" cy="106" r="15" fill="#2b1d12"/><circle cx="176" cy="106" r="6" fill="#ddd"/><rect x="174" y="93" width="4" height="26" fill="#888"/></g></svg>';
var PILE='<svg viewBox="0 0 280 200" width="100%" style="display:block"><rect width="280" height="200" fill="#bcd3dc"/><circle cx="236" cy="38" r="18" fill="#ffe08a"/>'
 +'<path d="M-10 200L40 120L80 135L120 70L160 92L200 60L245 110L290 140V200Z" fill="#8a7d6c" stroke="#2b1d12" stroke-width="3"/>'
 +'<path d="M20 200L60 150L110 160L150 120L200 140L260 170L290 200Z" fill="#6f6355" stroke="#2b1d12" stroke-width="3"/>'
 +'<g stroke="#2b1d12" stroke-width="2.5"><ellipse cx="60" cy="160" rx="18" ry="13" fill="#2b2b2b"/><ellipse cx="205" cy="150" rx="20" ry="14" fill="#2b2b2b"/><ellipse cx="140" cy="175" rx="16" ry="11" fill="#4a4a4a"/>'
 +'<rect x="90" y="125" width="26" height="20" fill="#c99a5d" transform="rotate(-12 103 135)"/><rect x="175" y="105" width="22" height="18" fill="#c99a5d" transform="rotate(10 186 114)"/>'
 +'<rect x="230" y="150" width="12" height="20" rx="3" fill="#d23a2a"/><rect x="30" y="178" width="12" height="18" rx="3" fill="#3f9d5d" transform="rotate(30 36 187)"/><rect x="160" y="150" width="10" height="16" rx="3" fill="#ffd34d" transform="rotate(-20 165 158)"/>'
 +'<path d="M115 155l14-6 6 12-14 6z" fill="#fff"/><path d="M245 120l12 4-4 12-12-4z" fill="#fff"/></g>'
 +'<g fill="#2b1d12" opacity=".7"><path d="M70 40q6-6 12 0q6-6 12 0" fill="none" stroke="#2b1d12" stroke-width="2"/><path d="M150 30q5-5 10 0q5-5 10 0" fill="none" stroke="#2b1d12" stroke-width="2"/></g></svg>';
function playIntro(){ try{ sessionStorage.setItem('tag_intro','1'); }catch(e){}
  var d=document.createElement('div'); d.className='intro'; d.id='intro';
  d.innerHTML='<div class="stage" id="stage">'
   +'<div class="i-cap"><span>10월 7일 오후 3시</span><b>진우네 집 앞</b></div>'
   +'<div class="i-house"><div class="i-door"><span class="num">703</span><i class="knob"></i></div><div class="i-mat">WELCOME</div></div>'
   +'<div class="i-ground"></div>'
   +'<div class="i-truck"><div class="i-vroom">부릉</div><div class="puff">💨</div>'+TRUCK+'</div>'
   +'<div class="i-ding">띵동!</div>'
   +'<div class="i-rays"></div>'
   +'<div class="i-pop">'+['pet','shirt','chair','apple'].map(function(o,i){ return '<span class="p'+i+'">'+sticker(o,['normal','happy','worried','normal'][i],[70,78,72,68][i])+'</span>'; }).join('')+'</div>'
   +'<div class="i-zoom"><div class="i-drop"><div class="i-shake"><div class="i-box">'
     +'<div class="fl l"></div><div class="fl r"></div>'
     +'<div class="face"><div class="btape"></div><div class="arrow">⬆⬆<small>THIS SIDE UP</small></div>'
     +'<div class="bill"><div class="row1"><div><small>받는 사람</small><b class="me">너</b></div><div><small>보내는 곳</small><b>쓰레기 더미</b></div></div><div class="row2"><small>내용물</small><b>???</b><span class="bc"></span></div></div>'
     +'<div class="i-stamp">배송 완료</div><div class="i-rattle">덜컹 덜컹</div></div></div></div></div></div>'
   +'<div class="i-red"></div>'
   +'<div class="i-photo"><div class="ph-in"><div class="pic">'+PILE+'<div class="onpile">'+['pet','shirt','chair','apple'].map(function(o,i){ return '<span class="q'+i+'">'+sticker(o,'scared',[34,40,36,34][i])+'</span>'; }).join('')+'</div></div><div class="cap">한 가족 · 일주일 치 쓰레기 📷</div></div></div>'
   +'<svg class="i-claw" viewBox="0 0 120 260"><g stroke="#2b1d12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M60 0V150" stroke-width="6"/><rect x="36" y="146" width="48" height="30" rx="6" fill="#e9d3ad"/><circle cx="60" cy="161" r="6" fill="#ff5a3c"/><path d="M42 176Q14 196 22 240L34 236Q30 206 52 184Z" fill="#fffdf7"/><path d="M78 176Q106 196 98 240L86 236Q90 206 68 184Z" fill="#fffdf7"/></g></svg>'
   +'<div class="i-cycle"><svg viewBox="0 0 300 300" class="ring"><defs><marker id="iar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2b1d12"/></marker></defs><path d="M112.9 62.6A95 95 0 0 1 187.1 62.6" fill="none" stroke="#2b1d12" stroke-width="5" stroke-dasharray="9 7" marker-end="url(#iar)"/><path d="M237.4 112.9A95 95 0 0 1 237.4 187.1" fill="none" stroke="#2b1d12" stroke-width="5" stroke-dasharray="9 7" marker-end="url(#iar)"/><path d="M187.1 237.4A95 95 0 0 1 112.9 237.4" fill="none" stroke="#2b1d12" stroke-width="5" stroke-dasharray="9 7" marker-end="url(#iar)"/><path d="M62.6 187.1A95 95 0 0 1 62.6 112.9" fill="none" stroke="#2b1d12" stroke-width="5" stroke-dasharray="9 7" marker-end="url(#iar)"/></svg>'
     +[['🏭','생산',20,32],['🛒','구매',280,32],['🏠','사용',280,268],['🗑️','폐기',20,268]].map(function(a,i){ return '<div class="stn s'+i+'" style="left:'+a[2]+'px;top:'+a[3]+'px">'+a[0]+' '+a[1]+'</div>'; }).join('')
     +'<div class="mid">♻<b>친구에게<br>넘기며 순환</b></div>'
     +'<div class="orbit">'+[['pet',83,83],['shirt',217,83],['chair',217,217],['apple',83,217]].map(function(a){ return '<div class="rider" style="left:'+a[1]+'px;top:'+a[2]+'px"><div class="up">'+sticker(a[0],'happy',46)+'</div></div>'; }).join('')+'</div></div>'
   +'<div class="cp c1">한 사진작가가 찍은 사진.<br><b>한 가족이 일주일 동안 버린 쓰레기</b></div>'
   +'<div class="cp c2">그 꼭대기에 깔린 물건…<br><b class="big">그게 바로 너다.</b></div>'
   +'<div class="cp c3">철컥… 철컥…<br><small>쓰레기를 집어 가는 집게가 내려온다</small></div>'
   +'<div class="cp c4"><b class="huge">버려지기 전에,<br>탈출하라!</b></div>'
   +'<div class="cp c5">혼자서는 못 나가.<br><b>친구에게 물건을 넘기며</b><br>4단계를 통과하라!</div>'
   +'<div class="i-title"><div class="wow"><span>택배</span> <span>왔숑!!</span></div><div class="i-sub"><b class="tg">TAG</b> 버려지기 전에</div><button id="iGo">📦 상자 속으로 들어가기</button></div>'
   +'</div><button class="i-skip" id="iSkip">건너뛰기 ▶▶</button>';
  document.body.appendChild(d);
  function fit(){ var sc=Math.min(window.innerWidth/380, window.innerHeight/680, 1.25); $('stage').style.transform='translate(-50%,-50%) scale('+sc+')'; }
  fit(); window.addEventListener('resize',fit);
  var ts=[]; function at(t,f){ ts.push(setTimeout(f,t)); }
  at(500,function(){ tone([110,98,110,98],.12,'sawtooth'); });
  at(1750,function(){ tone([300,180],.07,'square'); });
  at(2350,function(){ tone([220,160],.06,'square'); });
  at(2700,function(){ tone([988,784],.35,'sine'); });
  at(4650,function(){ tone([140],.15,'square'); });
  at(5400,function(){ tone([200,240,200,240,200],.07,'square'); });
  at(6350,function(){ tone([523,659,784,1047],.08); });
  at(7700,function(){ tone([880,660,440],.06,'sine'); });
  at(11100,function(){ tone([330,262],.25,'triangle'); });
  at(12900,function(){ tone([120,90],.08,'square'); }); at(13500,function(){ tone([120,90],.08,'square'); });
  at(14400,function(){ tone([440,330,440,330],.12,'sawtooth'); });
  at(16300,function(){ tone([523,659,784,659,523],.09); });
  at(20300,function(){ tone([392,523,659,784,1047],.07,'square'); });
  function end(){ ts.forEach(clearTimeout); window.removeEventListener('resize',fit); d.classList.add('out'); setTimeout(function(){ d.remove(); },450); }
  $('iSkip').onclick=end; $('iGo').onclick=end; }

/* 선생님 메뉴: 교실 TV · 교사 대시보드 주소 */
function teacherMenu(){ var base=location.origin+location.pathname, cls=''; try{ cls=localStorage.getItem('tag_tcls')||''; }catch(e){}
  var d=document.createElement('div'); d.className='modal askm';
  function urls(c){ c=encodeURIComponent(c||'반코드'); return [['🎓 학생용 주소', base], ['📺 교실 TV', base+'?tv='+c], ['🧑‍🏫 교사 대시보드', base+'?teacher='+c]]; }
  function rows(c){ return urls(c).map(function(u,i){ return '<div class="turl"><b>'+u[0]+'</b><code>'+esc(decodeURIComponent(u[1]))+'</code><div class="row"><button class="small alt" data-copy="'+i+'">📋 복사</button><button class="small" data-open="'+i+'">↗ 열기</button></div></div>'; }).join(''); }
  d.innerHTML='<div class="lbl box pad"><h3 style="font-size:21px">🧑‍🏫 교사용 콘솔</h3><p class="muted mt" style="font-size:13.5px;line-height:1.6">반 코드를 넣으면 그 반의 교실 TV·대시보드 주소가 만들어져요. 대시보드는 비밀번호가 필요해요.</p>'
   +'<label>반 코드</label><input id="tCls" placeholder="예: 1-3" maxlength="10" value="'+esc(cls)+'"><div id="tUrls" class="mt">'+rows(cls)+'</div><button class="wide mt" id="tClose">닫기</button></div>';
  document.body.appendChild(d);
  function bind(){ var c=$('tCls').value.trim(); qa('#tUrls [data-copy]').forEach(function(b){ b.onclick=function(){ var u=urls(c)[+b.dataset.copy][1]; (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){ toast('📋 주소를 복사했어요'); },function(){ prompt('주소를 복사하세요',u); }); }; });
    qa('#tUrls [data-open]').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.open; if(i>0&&!c){ toast('반 코드를 먼저 넣어 주세요'); $('tCls').focus(); return; } window.open(urls(c)[i][1],'_blank'); }; }); }
  $('tCls').oninput=function(){ var c=this.value.trim(); try{ localStorage.setItem('tag_tcls',c); }catch(e){} $('tUrls').innerHTML=rows(c); bind(); };
  bind(); $('tClose').onclick=function(){ d.remove(); }; d.onclick=function(e){ if(e.target===d) d.remove(); }; }
/* 푸터: 이용약관 · 개인정보 처리 안내 · 교사용 콘솔 */
var TERMS={
 terms:['📜 이용약관',[
  ['제1조 (목적)','이 웹앱 「TAG: 버려지기 전에」(이하 “서비스”)는 LJY EDU STUDIO가 기술·가정 수업의 학습 활동을 위해 만든 교육용 방탈출 콘텐츠입니다. 이 약관은 서비스를 이용하는 학생과 교사가 지킬 사항을 정합니다.'],
  ['제2조 (이용 대상과 범위)','서비스는 담당 교사의 안내에 따라 수업 시간에 이용합니다. 수업 외 시간에 혼자 하기로 복습하는 것도 가능합니다.'],
  ['제3조 (이용자가 지킬 일)','① 이름에는 자기 이름이나 선생님이 정한 별명만 씁니다. 다른 친구 이름으로 들어가지 않습니다.<br>② 소감·메모에 욕설, 놀림, 다른 사람의 개인정보(전화번호·주소 등)를 쓰지 않습니다.<br>③ 친구의 화면이나 기록을 허락 없이 찍어 퍼뜨리지 않습니다.<br>④ 서비스를 일부러 고장 내거나 기록을 함부로 지우지 않습니다.'],
  ['제4조 (교사 기능)','교사용 콘솔·대시보드는 비밀번호를 아는 교사만 이용합니다. 교사는 모둠 진행 관리와 기록 삭제를 할 수 있습니다.'],
  ['제5조 (저작권)','이야기, 캐릭터, 그림, 퍼즐 구성의 저작권은 LJY EDU STUDIO에 있습니다. 교육 목적의 공유는 출처를 밝히면 가능하며, 무단 복제·변형 배포·상업적 이용은 금지합니다.'],
  ['제6조 (서비스 변경과 중단)','수업 운영에 따라 내용이 바뀌거나, 네트워크·서버 사정으로 잠시 이용이 어려울 수 있습니다.'],
  ['제7조 (문의)','이용 중 궁금한 점이나 문제가 생기면 담당 선생님께 알려 주세요.']]],
 privacy:['🔒 개인정보 처리 안내',[
  ['수집하는 정보','반 코드, 모둠 번호, 이름(또는 별명), 학습 진행 기록(퍼즐 진행·오답·힌트 횟수·걸린 시간), 인수인계 메모, 마지막 소감(알게 된 점·깨달은 점·실천할 점)'],
  ['수집하지 않는 정보','학번, 전화번호, 이메일, 주소, 사진 등은 받지 않습니다. 로그인도 필요 없습니다.'],
  ['이용 목적','모둠 릴레이 진행, 교실 TV·교사 대시보드 표시, 수업 피드백과 과정 중심 평가 참고 자료'],
  ['저장 위치와 보관 기간','Google Firebase(Cloud Firestore)에 저장됩니다. 해당 학기 수업이 끝나면 교사가 기록을 삭제합니다. 내 기기에는 이어하기를 위한 정보만 브라우저에 저장됩니다.'],
  ['열람·삭제 요청','내 기록을 보거나 지우고 싶으면 담당 선생님께 요청하세요.']]]
};
function termsBox(k){ var t=TERMS[k], d=document.createElement('div'); d.className='modal askm termsm';
  d.innerHTML='<div class="lbl box pad"><h3 style="font-size:21px">'+t[0]+'</h3><div class="terms">'+t[1].map(function(x){ return '<h4>'+x[0]+'</h4><p>'+x[1]+'</p>'; }).join('')+'</div><p class="muted" style="font-size:12px;margin-top:10px">시행일 2026. 11. · LJY EDU STUDIO</p><button class="wide mt" id="tmClose">확인</button></div>';
  document.body.appendChild(d); d.querySelector('#tmClose').onclick=function(){ d.remove(); }; d.onclick=function(e){ if(e.target===d) d.remove(); }; }
function bindFooter(){ var f=$('sitefoot'); if(!f) return;
  $('bConsole').onclick=function(e){ e.preventDefault(); teacherMenu(); };
  $('bTerms').onclick=function(e){ e.preventDefault(); termsBox('terms'); };
  $('bPrivacy').onclick=function(e){ e.preventDefault(); termsBox('privacy'); };
  if(hasQ('tv')) f.style.display='none'; }
function viewHome(){
  stopWatch(); claw(); clawLevel(null); vignette(false); var saved=loadMe();
  $app.innerHTML='<div class="wrap home">'+TAPE
   +'<div class="hgrid"><div class="hero"><div class="wow"><span>택배</span> <span>왔숑!!</span></div>'
   +'<div class="title-tag"><b>TAG</b><span>버려지기 전에</span></div>'
   +'<div class="cast">'+sticker('pet','normal',70)+sticker('shirt','happy',78)+sticker('chair','worried',72)+sticker('apple','normal',68)+'</div></div>'
   +'<div class="lbl pop"><div class="waybill"><div><div class="k">받는 사람</div><div class="v">너 (사진 속 물건)</div></div><div><div class="k">보내는 곳</div><div class="v">일주일 치 쓰레기 더미</div></div>'
   +'<div style="grid-column:1/3;border-right:none"><div class="k">배송 메모</div><div style="font-size:15px;line-height:1.6;margin-top:2px">한 가족이 일주일 동안 버린 쓰레기 사진 속, <b class="ju">너는 그 물건이다.</b> 공장에서 태어나 팔리고, 쓰이고, 버려지기까지 — 친구들과 물건을 <b class="ju">돌려 가며</b> 쓰레기산에서 탈출하라.</div></div></div>'
   +'<div class="pad"><div class="barcode"></div><div class="row mt"><button id="bGroup">👥 모둠 릴레이</button><button class="alt" id="bSolo">🙋 혼자 하기</button></div>'
   +'<div class="center mt"><a href="#" class="replay" id="bReplay">🎬 오프닝 다시 보기</a></div>'
   +(saved?'<button class="alt wide mt" id="bResume">↩ 이어서 하기 ('+esc(saved.cls)+' '+(saved.solo?'혼자':esc(saved.team)+'모둠')+')</button>':'')+'</div></div></div></div>';
  $('bReplay').onclick=function(e){ e.preventDefault(); playIntro(); };
  $('bGroup').onclick=function(){ viewJoin(false); }; $('bSolo').onclick=function(){ viewJoin(true); };
  if(saved) $('bResume').onclick=function(){ ME=saved; enterTeam(); };
}
function viewJoin(solo){
  var teams=''; for(var i=1;i<=10;i++) teams+='<option>'+i+'</option>';
  $app.innerHTML='<div class="wrap">'+TAPE+'<div class="lbl pad pop"><div class="k">접수증</div><h2>'+(solo?'🙋 혼자 하기':'👥 모둠 릴레이')+'</h2>'
   +'<label>반 코드 (예: 1-3)</label><input id="iCls" placeholder="1-3" maxlength="10">'+(solo?'':'<label>모둠</label><select id="iTeam">'+teams+'</select>')
   +'<label>이름</label><input id="iName" placeholder="이름" maxlength="12"><div class="foot"><button class="alt" id="bBack">← 뒤로</button><button id="bGo">접수하기</button></div></div></div>';
  $('bBack').onclick=viewHome;
  $('bGo').onclick=function(){ var cls=$('iCls').value.trim().replace(/\s/g,''), name=$('iName').value.trim();
    if(!cls||!name){ var c=q('.lbl'); c.classList.add('shake'); setTimeout(function(){ c.classList.remove('shake'); },400); return; }
    if(solo){ var bg=$('bGo'); bg.disabled=true;
      function fresh(){ var id='혼자-'+name+'-'+Math.random().toString(36).slice(2,6); ME={cls:cls, team:id, seat:'A', name:name, solo:true}; saveMe();
        S.updateTeam(cls,id,function(){ var t=newTeam(id,cls,true); t.players.A={name:name}; return startTeam(t); }).then(function(t){ flushEv(cls,t); enterTeam(); }); }
      var done=false, to=setTimeout(function(){ if(!done){ done=true; fresh(); } },4000);
      S.getTeams(cls).then(function(ts){ if(done) return; done=true; clearTimeout(to);
        var mine=Object.keys(ts).map(function(k){ return ts[k]; }).filter(function(t){ return t&&t.solo&&t.players&&t.players.A&&t.players.A.name===name&&t.status!=='done'; }).sort(function(a,b){ return (b.start||0)-(a.start||0); })[0];
        if(mine){ ME={cls:cls, team:mine.id, seat:'A', name:name, solo:true}; saveMe(); enterTeam(); setTimeout(function(){ toast('↩ 하던 곳에서 이어서 해요'); },500); } else fresh(); })
      .catch(function(){ if(!done){ done=true; clearTimeout(to); fresh(); } }); }
    else { ME={cls:cls, team:$('iTeam').value, seat:null, name:name, solo:false}; saveMe(); enterTeam(); } };
}
function enterTeam(){ saveMe(); stopWatch(); LOCAL={shown:{}, tab:null, stepKey:null, finalSeen:false, pz:{}, timers:[]}; unsub=S.watchTeam(ME.cls, ME.team, function(t){ TEAM=t; route(); }); }
function route(){ var t=TEAM;
  if(!t || t.status==='lobby' || !ME.seat || !t.players[ME.seat]) return viewLobby();
  if(t.status==='play') return viewPlay(); if(t.status==='final') return viewFinal(); if(t.status==='done') return viewTrue(); }

function viewLobby(){ var t=TEAM||{players:{},status:'lobby'};
  if(t.status && t.status!=='lobby' && (!ME.seat || !t.players[ME.seat])){
    var mine=SEATS.filter(function(s){ return t.players[s]&&ME.name&&t.players[s].name===ME.name; });
    if(mine.length===1){ ME.seat=mine[0]; saveMe(); return route(); }
    var seatsIn=SEATS.filter(function(s){ return t.players[s]; });
    $app.innerHTML='<div class="wrap">'+TAPE+'<div class="lbl pad center pop"><div class="k">이미 출발한 모둠</div><h2>'+esc(ME.cls)+' · '+esc(ME.team)+'모둠</h2><p class="mt" style="line-height:1.6">화면이 꺼지거나 튕겨 나왔나요?<br><b class="ju">내 자리</b>를 누르면 하던 곳으로 다시 들어가요.</p>'
     +'<div class="rejoin">'+seatsIn.map(function(s){ return '<button class="alt" data-rj="'+s+'"><b>'+s+'</b> '+esc(t.players[s].name)+'</button>'; }).join('')+'</div>'
     +'<p class="muted mt" style="font-size:13px">우리 모둠이 아니면 모둠 번호를 다시 확인하세요.</p><button class="mt2" id="bB">처음으로</button></div></div>';
    qa('[data-rj]').forEach(function(b){ b.onclick=function(){ var s=b.dataset.rj, nm=t.players[s].name; askBox({title:'↩ 다시 들어가기', msg:'<b>'+esc(s)+' 자리 · '+esc(nm)+'</b> 맞나요?<br>친구 자리를 누르면 그 친구 화면이 바뀌어요.', ok:'맞아요, 들어가기', cb:function(){ ME.seat=s; ME.name=nm; saveMe(); toast('↩ 하던 곳으로 다시 들어왔어요'); route(); }}); }; });
    $('bB').onclick=function(){ try{localStorage.removeItem('tag_me_v2');}catch(e){} viewHome(); }; return; }
  var pos={A:[145,34],B:[256,145],C:[145,256],D:[34,145]}; var cnt=SEATS.filter(function(s){return t.players[s];}).length; var objs=OBJ_BY_N[cnt]||[];
  $app.innerHTML='<div class="wrap">'+TAPE+'<div class="lbl pad center pop"><div class="k">배송 대기 · 자리 배정</div><h2>'+esc(ME.cls)+' · '+esc(ME.team)+'모둠</h2>'
   +'<p class="muted" style="font-size:13px;margin-top:2px">실제로 <b>원으로</b> 앉고, 내 자리를 눌러 앉아요.</p>'
   +'<div class="ring"><div class="tbl">물건은 라운드마다<br>시계 방향으로<br>한 칸씩 이동</div>'
   +SEATS.map(function(s){ var p=t.players[s]; return '<button class="seat '+(p?'taken ':'')+(ME.seat===s?'mine':'')+'" data-s="'+s+'" style="left:'+pos[s][0]+'px;top:'+pos[s][1]+'px"><b>'+s+'</b>'+(p?esc(p.name):'빈 자리')+'</button>'; }).join('')
   +'</div><div class="ju" style="font-size:14px">'+cnt+'명 → 물건 '+objs.length+'개</div><div class="cast" style="margin:4px 0">'+objs.map(function(o){ return sticker(o,'normal',44); }).join('')+'</div>'
   +'<button class="wide mt" id="bStart" '+(ME.seat&&cnt>=2?'':'disabled')+'>🚚 모두 앉았으면 출발</button><p class="muted mt" style="font-size:12px">2~4명. 인원에 맞춰 물건 수가 정해져요.</p></div></div>';
  qa('.seat').forEach(function(b){ b.onclick=function(){ var s=b.dataset.s, cur=t.players[s];
    if(cur && cur.name!==ME.name){ askBox({title:'↩ 내 자리인가요?', msg:'<b>'+esc(s)+' 자리</b>에 <b>'+esc(cur.name)+'</b>(이)가 앉아 있어요.<br>튕겨 나와서 다시 들어온 거라면 내 자리로 돌아가요.', ok:'내 자리예요', cb:function(){
        S.updateTeam(ME.cls,ME.team,function(tt){ if(!tt||!tt.players[s]) return undefined; SEATS.forEach(function(x){ if(x!==s&&tt.players[x]&&tt.players[x].name===ME.name) delete tt.players[x]; }); return tt; })
        .then(function(tt){ if(tt&&tt.players[s]){ ME.seat=s; ME.name=tt.players[s].name; saveMe(); toast('↩ 내 자리로 돌아왔어요'); route(); } }); }}); return; }
    S.updateTeam(ME.cls,ME.team,function(tt){ tt=tt||newTeam(ME.team,ME.cls,false); if(tt.status!=='lobby') return undefined; if(tt.players[s] && tt.players[s].name!==ME.name) return undefined;
      SEATS.forEach(function(x){ if(tt.players[x]&&tt.players[x].name===ME.name&&x!==s) delete tt.players[x]; }); tt.players[s]={name:ME.name}; return tt; })
    .then(function(tt){ if(tt&&tt.players[s]&&tt.players[s].name===ME.name){ ME.seat=s; saveMe(); route(); } else toast('이미 다른 친구가 앉은 자리예요'); }); }; });
  $('bStart').onclick=function(){ S.updateTeam(ME.cls,ME.team,startTeam).then(function(tt){ flushEv(ME.cls,tt); }); };
}

/* ---------- 플레이 ---------- */
function myObjs(){ return objsOfSeat(TEAM, ME.seat, TEAM.round); }
function viewPlay(){ var t=TEAM, r=t.round, mine=myObjs();
  if(!t.solo && r>0 && !LOCAL.shown['arr'+r]){ LOCAL.shown['arr'+r]=true; showArrival(mine[0], r); }
  var pending=mine.filter(function(o){ return !((t.prog[pkey(o,r)]||{}).done); });
  if(!LOCAL.tab || mine.indexOf(LOCAL.tab)<0 || !t.solo || LOCAL.tabRound!==r){ LOCAL.tab=t.solo?(pending[0]||mine[0]):mine[0]; LOCAL.tabRound=r; }
  if(t.solo && (t.prog[pkey(LOCAL.tab,r)]||{}).done && pending.length && !LOCAL.manualTab) LOCAL.tab=pending[0];
  var obj=LOCAL.tab, p=t.prog[pkey(obj,r)]||{step:0,done:false};
  var key=obj+'|'+r+'|'+(p.done?'done':p.step)+'|'+(LOCAL.deaths||0);
  if(LOCAL.stepKey===key && $('scene')){ refreshHud(); return; }
  clearTimers(); LOCAL.stepKey=key;
  var html='<div class="wrap play">'+TAPE+'<div class="pgrid"><div class="pside">'+hudHtml(obj)+'<div id="clues">'+clueBarHtml(r)+'</div>';
  if(t.solo) html+='<div class="tabs">'+mine.map(function(o){ var d=(t.prog[pkey(o,r)]||{}).done; return '<button class="alt '+(o===obj?'sel ':'')+(d?'fin':'')+'" data-o="'+o+'">'+OBJ[o].emoji+' '+OBJ[o].name+(d?'<i class="ck">✓</i>':'')+'</button>'; }).join('')+'</div>';
  html += '</div><div class="pmain">'+(p.done ? (t.solo?soloDoneHtml(obj):waitHtml(obj,r)) : sceneHtml(obj,r,p.step));
  html+='</div></div></div>';
  $app.innerHTML=html;
  qa('.tabs button').forEach(function(b){ b.onclick=function(){ LOCAL.tab=b.dataset.o; LOCAL.manualTab=true; LOCAL.stepKey=null; viewPlay(); }; });
  bindChat(); var sc=SCN[obj][r];
  if(sc.claw && !p.done) claw('hover'); else claw();
  clawLevel(t.gauge[obj]);
  if(p.done){ if(!t.solo) bindMemo(obj,r); else if($('bNextObj')) $('bNextObj').onclick=function(){ LOCAL.tab=pending[0]; LOCAL.manualTab=false; LOCAL.stepKey=null; viewPlay(); }; }
  else bindStep(obj,r,p.step);
}
function hudHtml(obj){ var t=TEAM, r=t.round, g=t.gauge[obj], o=OBJ[obj];
  var tr='<div class="track">'+ROUNDS.map(function(x,i){ return '<b class="'+(i<r?'on':(i===r?'now':''))+'">'+(i<r?'✓':(i===r?'●':i+1))+'</b>'; }).join('<i></i>')+'</div><div class="track-l">'+ROUNDS.map(function(x){return '<span>'+x.name+'</span>';}).join('')+'</div>';
  var team = t.solo ? '' : '<div class="team" id="ring">'+ringHtml()+'</div>';
  return '<div class="lbl hud" id="objcard" data-m="'+moodOf(g)+'"><div class="pic"><span class="sticker" id="objart">'+objArt(obj,moodOf(g),74)+'</span></div><div class="info"><div class="k">RECEIVER · 지금 나는</div><div class="nm">'+o.emoji+' '+o.name+'</div>'
   +'<div class="gauge '+(g<=30?'low':'')+'"><b style="width:'+Math.max(0,g)+'%"></b></div><div class="gl"><span>'+o.gauge+'</span><span id="gv">'+Math.max(0,g)+'</span></div><div class="barcode" style="height:16px;margin-top:4px"></div>'
   +'<div class="k" style="text-align:right;font-size:9px">TAG-'+esc(ME.cls)+'-'+esc(ME.seat)+' · '+(t.solo?'혼자':esc(t.id)+'모둠')+'</div></div><div class="stamp" style="right:8px;top:6px;font-size:13px">R'+(r+1)+' '+ROUNDS[r].name+'</div></div>'+tr+team; }
function ringHtml(){ var t=TEAM, r=t.round; return t.seats.map(function(s){ var os=objsOfSeat(t,s,r); var done=os.every(function(o){ return (t.prog[pkey(o,r)]||{}).done; });
  return '<div class="seatchip '+(s===ME.seat?'me':'')+'">'+os.map(function(o){return OBJ[o].emoji;}).join('')+' '+s+' '+esc((t.players[s]||{}).name||'')+(done?'<span class="ok">✔</span>':'')+'</div>'; }).join(''); }
function refreshHud(){ var t=TEAM; if($('ring')) $('ring').innerHTML=ringHtml();
  var oc=$('objcard'); if(oc){ var g=t.gauge[LOCAL.tab]; var gb=q('.gauge',oc); gb.classList.toggle('low',g<=30); q('b',gb).style.width=Math.max(0,g)+'%'; $('gv').textContent=Math.max(0,g);
    clawLevel(g); var m=moodOf(g); if(oc.dataset.m!==m){ oc.dataset.m=m; $('objart').innerHTML=objArt(LOCAL.tab,m,74); } }
  var c=$('clues'); if(c){ var nh=clueBarHtml(t.round); if(c.dataset.h!==nh){ if(nh&&!c.dataset.h) SFX.clue(); c.innerHTML=nh; c.dataset.h=nh; bindChat(); } }
  var cb=$('clueBody'); if(cb && LOCAL.farState!==undefined && farOpen()!==LOCAL.farState){ cb.innerHTML=cluesHtml(t.round); bindChat(); if(farOpen()){ SFX.hint(); toast('🔓 단톡방 힌트 [멀리서 보기]가 열렸다!'); } }
  var mi=$('memlist'); if(mi) mi.innerHTML=memListHtml(); }
function memListHtml(){ var ks=Object.keys(TEAM.memories||{}); if(!ks.length) return ''; return '<div class="memory">🧠 <b>모둠이 가진 기억</b><br>'+ks.map(function(k){return MEMORIES[k];}).join('<br>')+'</div>'; }
function myClues(r){ var t=TEAM, mine=myObjs();
  return CLUES.filter(function(c){ if(c.round!==r) return false; var host=clueHost(t,c); if(!host) return false; if(!clueActive(t,c)) return false; return t.solo?(c.target===LOCAL.tab):(mine.indexOf(host)>=0); }); }
/* 단서는 그 단서가 필요한 문제(need)를 지금 풀고 있을 때만 나타난다 */
function clueActive(t,c){ var p=t.prog[pkey(c.target,c.round)]||{step:0,done:false}; if(p.done) return false; var st=SCN[c.target][c.round].steps[p.step]; return !!st && st.id===c.need; }
function cluesHtml(r){ return myClues(r).map(function(c){
    return '<div class="clue"><h4>📎 '+c.title+'</h4><div class="use">🎯 쓰는 곳: <b>'+c.use+'</b></div><div class="why">'+(TEAM.solo?'지금 풀고 있는 문제의 단서야!':'이 단서는 <b>네 화면에만</b> 보여! 지금 '+OBJ[c.target].name+'을(를) 맡은 친구가 이 문제에서 막혀 있어. 보여 주거나 읽어 줘!')+'</div>'+(c.chat?chatHtml():c.html)+'</div>'; }).join(''); }
function clueBarHtml(r){ var cs=myClues(r); if(!cs.length) return '';
  return '<div class="cluebar pop" id="bClueBar"><span class="ci">📎</span><div class="ct"><b>단서 도착! '+(TEAM.solo?'':'· 내 화면에만 보여')+'</b><small>'+cs.map(function(c){return c.title;}).join(' · ')+'</small></div><button class="small" id="bClueOpen">열어 보기</button></div>'
   +'<button class="fab" id="bFab">📎 단서<i>'+cs.length+'</i></button>'; }
function chatRows(d){ return d.rows.map(function(row){ var p=row[0], ms=row[1], cells;
      if(p==='111') cells=['<div class="bub '+ms[0][0]+' w3">'+esc(ms[0][1])+'</div>'];
      else if(p==='110') cells=['<div class="bub '+ms[0][0]+' w2">'+esc(ms[0][1])+'</div>'];
      else if(p==='100') cells=['<div class="bub '+ms[0][0]+' w1 c1">'+esc(ms[0][1])+'</div>'];
      else if(p==='001') cells=['<div class="bub '+ms[0][0]+' w1 c3">'+esc(ms[0][1])+'</div>'];
      else cells=['<div class="bub L w1 c1">'+esc(ms[0][1])+'</div>','<div class="bub R w1 c3">'+esc(ms[1][1])+'</div>'];
      return '<div class="crow">'+cells.join('')+'</div>'; }).join(''); }
function holeWrong(){ var n=0, st=(TEAM&&TEAM.stats)||{}; Object.keys(st).forEach(function(k){ n+=((st[k].mist||{})['shirt-hole']||0); }); return n; }
function farOpen(){ return holeWrong()>=2; }
function chatOrder(){ if(!LOCAL.chatOrder){ var o; do{ o=shuffle([0,1,2,3]); }while(o.join('')==='0123'); LOCAL.chatOrder=o; } return LOCAL.chatOrder; }
function chatHtml(){ var far=!!LOCAL.chatShape, order=chatOrder();
  return '<div class="mission">📌 <b>진우 폰의 대화가 뒤죽박죽 섞였다.</b> 대화를 <b>날짜순으로 이어 보면</b> 할머니가 남긴 비밀번호가 보인다!</div>'
   +'<div class="cgrid '+(far?'far4':'')+'">'+order.map(function(i){ var d=CHAT[i];
      return '<div class="ccard '+(far?'farc':'')+'"><div class="cday">'+d.day+'</div><div class="chatbox '+(far?'shape':'')+'">'+chatRows(d)+'</div></div>'; }).join('')+'</div>'
   +'<div class="center mt">'+(far?'<button class="alt small" id="bShape">💬 대화 다시 크게 보기</button>'
     :(farOpen()?'<button class="small" id="bShape">🔓 힌트 열림! 🔭 멀리서 보기'+(TEAM.farPaid?'':' <small>(섬유 −5)</small>')+'</button>'
     :'<button class="alt small locked" id="bShape">🔒 멀리서 보기 <small>(자물쇠를 2번 틀리면 열림 · '+Math.min(2,holeWrong())+'/2)</small></button>'))+'</div>'; }
function openClues(){ if(document.querySelector('.cluemodal')) return; var d=document.createElement('div'); d.className='modal cluemodal';
  d.innerHTML='<div class="lbl box pad"><div class="stamp" style="right:10px;top:8px;font-size:13px">기밀</div><div class="k">CLUE · 내 화면에만 온 단서</div><div id="clueBody">'+cluesHtml(TEAM.round)+'</div><button class="wide mt" id="bClueX">닫기</button></div>';
  document.body.appendChild(d); SFX.clue(); bindChat();
  d.querySelector('#bClueX').onclick=function(){ d.remove(); }; d.onclick=function(e){ if(e.target===d) d.remove(); }; }
function bindChat(){ var o=$('bClueOpen'), f=$('bFab'), bar=$('bClueBar'); if(o) o.onclick=openClues; if(f) f.onclick=openClues; if(bar) bar.onclick=function(e){ if(e.target===bar||e.target.closest('.ct')||e.target.closest('.ci')) openClues(); };
  function rer(){ var cb=$('clueBody'); if(cb){ cb.innerHTML=cluesHtml(TEAM.round); bindChat(); } }
  if($('bShape')) $('bShape').onclick=function(){ if(!LOCAL.chatShape && !farOpen()){ SFX.bad(); toast('🔒 아직 잠겨 있어! 날짜순으로 이어서 먼저 풀어 봐.<br>반짇고리 자물쇠를 2번 틀리면 열려.'); return; }
    if(!LOCAL.chatShape && !TEAM.farPaid){ askBox({title:'🔭 멀리서 보기를 열까요?', msg:'말풍선 모양만 보이는 힌트예요.<br>대신 <b>👕 티셔츠 섬유 −5</b>', ok:'열기', cb:function(){
        S.updateTeam(ME.cls,ME.team,function(t){ if(!t) return undefined; if(!t.farPaid){ t.farPaid=true; t.gauge.shirt=Math.max(0,(t.gauge.shirt||0)-5); stat(t,ME.seat).hints++; addLog(t,{ty:'far',o:'shirt',r:t.round,s:'shirt-far'}); } return t; })
        .then(function(t){ if(t) TEAM=t; LOCAL.chatShape=true; SFX.hint(); rer(); if(t && t.gauge.shirt<=0 && !LOCAL.dying && myObjs().indexOf('shirt')>=0) die('shirt', t.round, GAUGE_DEATH.shirt, []); }); }}); return; }
    LOCAL.chatShape=!LOCAL.chatShape; SFX.tap(); rer(); };
  LOCAL.farState=farOpen(); }


/* 푼 문제 다시 보기: 통과 순간의 화면을 저장해 두었다가 보여 준다 */
var SNAPS=null;
function snapKey(obj,r,step){ return (ME?ME.cls+'|'+ME.team:'')+'|'+obj+'|'+r+'|'+step; }
function snapLoad(){ if(SNAPS) return SNAPS; try{ SNAPS=JSON.parse(localStorage.getItem('tag_snaps_v1'))||{}; }catch(e){ SNAPS={}; } return SNAPS; }
function snapStep(obj,r,step){ try{ var st=SCN[obj][r].steps[step]; if(!st||st.type==='info') return; var puz=$('puz'); if(!puz) return;
    var cl=puz.cloneNode(true), src=puz.querySelectorAll('canvas'), dst=cl.querySelectorAll('canvas');
    for(var i=0;i<dst.length;i++){ try{ var im=document.createElement('img'); im.src=src[i].toDataURL('image/png'); im.style.cssText=(src[i].getAttribute('style')||'')+';width:'+src[i].offsetWidth+'px;height:'+src[i].offsetHeight+'px'; im.className=src[i].className; dst[i].parentNode.replaceChild(im,dst[i]); }catch(e){} }
    cl.querySelectorAll('[id]').forEach(function(e){ e.removeAttribute('id'); });
    var fbEl=$('fb'), S0=snapLoad(); S0[snapKey(obj,r,step)]={q:st.q||'', html:cl.innerHTML, fb:fbEl?fbEl.innerHTML:'', at:Date.now()};
    var ks=Object.keys(S0).sort(function(a,b){ return S0[a].at-S0[b].at; }); while(ks.length>24) delete S0[ks.shift()];
    try{ localStorage.setItem('tag_snaps_v1',JSON.stringify(S0)); }catch(e){ try{ localStorage.removeItem('tag_snaps_v1'); }catch(e2){} } }catch(e){} }
