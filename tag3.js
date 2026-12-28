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
function prevSnaps(obj,r,step){ var S0=snapLoad(), out=[]; for(var i=0;i<step;i++){ if(S0[snapKey(obj,r,i)]) out.push(i); } return out; }
function openSnaps(obj,r,step){ if(document.querySelector('.snapmodal')) return; var list=prevSnaps(obj,r,step); if(!list.length) return; var cur=list[list.length-1];
  var d=document.createElement('div'); d.className='modal cluemodal snapmodal';
  function draw(){ var sn=snapLoad()[snapKey(obj,r,cur)];
    d.innerHTML='<div class="lbl box pad"><div class="k">📜 앞 문제 다시 보기 · '+esc(SCN[obj][r].place)+'</div>'
     +(list.length>1?'<div class="row" style="gap:6px;margin:8px 0">'+list.map(function(i){ return '<button class="small '+(i===cur?'':'alt')+'" data-sv="'+i+'">'+(i+1)+'단계</button>'; }).join('')+'</div>':'')
     +'<div class="snapv">'+(sn.q?'<div class="q">'+sn.q+'</div>':'')+'<div class="snaphtml">'+sn.html+'</div>'+(sn.fb?'<div class="fb show ok">'+sn.fb+'</div>':'')+'</div>'
     +'<p class="muted" style="font-size:12px;margin-top:8px">통과했을 때의 화면이에요. 여기서는 눌러도 바뀌지 않아요.</p><button class="wide mt" id="bSnapX">닫기</button></div>';
    d.querySelectorAll('[data-sv]').forEach(function(b){ b.onclick=function(){ cur=+b.dataset.sv; draw(); }; });
    d.querySelector('#bSnapX').onclick=function(){ d.remove(); }; }
  draw(); document.body.appendChild(d); d.onclick=function(e){ if(e.target===d) d.remove(); }; }

/* 순환 신호: 내 문제의 단서가 다른 친구 화면에 있을 때 (누구인지는 말하지 않음) */
function needClue(obj,r){ var t=TEAM; if(!t||t.solo) return null; return CLUES.filter(function(c){ if(c.round!==r||c.target!==obj) return false; var host=clueHost(t,c); if(!host||host===obj) return false; return clueActive(t,c); })[0]||null; }
function openSignal(c){ if(document.querySelector('.sigmodal')) return; var d=document.createElement('div'); d.className='modal sigmodal';
  d.innerHTML='<div class="lbl box pad center"><div class="sigring"><span>♻️</span></div><h2 style="margin-top:6px">순환 신호가 왔어!</h2>'
   +'<p class="mt" style="line-height:1.75">자원은 <b>혼자서는 돌지 않아.</b><br>이 문제를 풀 <b class="ju">단서 조각</b>이 지금<br><b>모둠 친구의 화면</b> 어딘가를 돌고 있어.</p>'
   +'<div class="sigpiece">🧩 찾아야 할 조각 · <b>'+esc(c.title)+'</b></div>'
   +'<p class="mt" style="line-height:1.7">🔄 친구들에게 물어봐<br><b class="ju" style="font-size:19px">"네 화면에 단서 도착했어?"</b></p>'
   +'<p class="muted mt" style="font-size:13px;line-height:1.6">단서를 가진 친구 화면에는 노란 📎 알림이 떠 있어.<br>태블릿은 넘기지 말고, 읽어 주거나 보여 주기!</p>'
   +'<button class="wide mt" id="bSigX">알겠어, 물어볼게!</button></div>';
  document.body.appendChild(d); try{ SFX.clue(); }catch(e){} d.querySelector('#bSigX').onclick=function(){ d.remove(); }; d.onclick=function(e){ if(e.target===d) d.remove(); }; }
function sceneHtml(obj,r,step){ var sc=SCN[obj][r], st=sc.steps[step], key=obj+'|'+r+'|'+step;
  var ctx={team:TEAM, L:(LOCAL.pz[key]=LOCAL.pz[key]||{})};
  return '<div class="lbl scene pop" id="scene"><div class="head"><div><div class="addr">'+sc.addr+'</div><h3>'+sc.place+'</h3></div><span class="stp">'+(step+1)+' / '+sc.steps.length+'</span></div>'
   +'<div class="body"><div class="say"><div class="av">'+OBJ[obj].av+'</div><div class="tx marker" id="btx"></div>'+(function(){ var c=needClue(obj,r); return c&&c.need===st.id?'<button class="cyclesig'+((LOCAL.sigSeen||{})[key]?'':' glow')+'" id="bSig" title="순환 신호"><span class="spin">♻️</span><b>신호</b></button>':''; })()+'</div>'
   +(st.q?'<div class="q">'+st.q+'</div>':'')+(st.pre||'')+'<div id="puz">'+PZ[st.type].html(st,ctx)+'</div><div class="fb" id="fb"></div>'
   +'<div class="hintbox" id="hintbox"></div><div class="foot">'+(prevSnaps(obj,r,step).length?'<button class="alt small" id="bPrev">📜 앞 문제 다시 보기</button>':'')+'<button class="alt small" id="bHint">💡 '+OBJ[obj].buddy+'에게 힌트 (−5)</button></div><div id="memlist">'+memListHtml()+'</div></div></div>'; }
function bindStep(obj,r,step){ var sc=SCN[obj][r], st=sc.steps[step], key=obj+'|'+r+'|'+step, lock=false;
  if(!LOCAL.sw || LOCAL.sw.key!==key) LOCAL.sw={key:key, t0:Date.now(), w:0, h:0};
  var ctx={team:TEAM, L:LOCAL.pz[key]};
  var talk = step===0 ? sc.intro : (st.type==='gate' ? (TEAM.memories[st.need]?st.after:'아무것도… 기억나지 않아.') : ({choice:'어떻게 할래? 잘 골라.',word:'자물쇠야. 4글자.',num:'숫자를 넣어.',info:'잘 봐 둬.',wash:'으아악, 돌아간다!!',scratch:'문질러! 세게!',pieces:'조각을 맞춰 봐.'}[st.type]||'할 수 있어. 천천히.'));
  typeInto($('btx'),talk);
  LOCAL.hinted=LOCAL.hinted||{};
  function showHint(scroll){ var hb=$('hintbox'); if(!hb) return; var ht=st.hint||'이건 스스로 풀 수 있어!'; if(TEAM.solo) ht=ht.replace('다른 친구 화면에 붙어 있어','위쪽 노란 📎 단서 알림에 있어').replace('다른 친구 화면에 있어','위쪽 노란 📎 단서 알림을 눌러 봐').replace(' "네 화면에 포스터 있어?"','');
    hb.innerHTML='<b>💡 '+OBJ[obj].buddy+'의 힌트</b>'+ht; hb.classList.add('show'); $('bHint').textContent='💡 힌트 다시 보기'; if(scroll) hb.scrollIntoView({behavior:'smooth',block:'center'}); }
  if(LOCAL.hinted[key]) showHint(false);
  $('bHint').onclick=function(){ if(LOCAL.hinted[key]) return showHint(true);
    askBox({title:'💡 힌트를 볼까요?', msg:OBJ[obj].buddy+'에게 물어보면 알려 줘.<br>대신 <b>'+OBJ[obj].gauge+' −5</b>', ok:'힌트 보기', cb:function(){ LOCAL.hinted[key]=true; if(LOCAL.sw) LOCAL.sw.h++; hurt(obj,5,'hint'); showHint(true); SFX.hint(); }}); };
  if(st.type==='info'||!st.hint) $('bHint').style.visibility='hidden';
  if($('bPrev')) $('bPrev').onclick=function(){ openSnaps(obj,r,step); };
  if($('bSig')) $('bSig').onclick=function(){ var c=needClue(obj,r); LOCAL.sigSeen=LOCAL.sigSeen||{}; LOCAL.sigSeen[key]=true; $('bSig').classList.remove('glow'); if(c) openSignal(c); };
  var api={
    locked:function(){ return lock; },
    ok:function(msg,extra){ if(lock) return; lock=true; if(st.type==='word'||st.type==='num') SFX.unlock(); else sOk(); later(450,SFX.stamp); fb(true,msg||'좋아!'); var s=document.createElement('div'); s.className='stamp green in'; s.style.cssText='right:14px;top:58px;font-size:22px'; s.textContent='통과'; $('scene').appendChild(s); setTimeout(function(){ snapStep(obj,r,step); advance(obj,r,step,extra); }, msg?1900:700); },
    bad:function(msg,el){ sNo(); if(LOCAL.sw) LOCAL.sw.w++; if(el){ el.classList.add('shake'); setTimeout(function(){ el.classList.remove('shake'); },400); } fb(false,(msg||'아니야, 다시!')+'<small class="clawwarn">🦾 틀릴 때마다 집게가 내려와! '+OBJ[obj].gauge+' −10 · 0이 되면 끌려간다</small>'); claw('drop'); hurt(obj,10,'wrong',st.id); },
    die:function(ending,give){ if(lock) return; lock=true; die(obj,r,ending,give||[]); },
    hurt:function(n,kind){ hurt(obj,n,kind||'wash'); },
    next:function(){ if(lock) return; lock=true; advance(obj,r,step); },
    timer:function(t){ LOCAL.timers.push(t); }
  };
  LOCAL.api=api; LOCAL.ctx=ctx; LOCAL.st=st;
  PZ[st.type].bind(st,ctx,api);
}
function hurt(obj,amt,kind,stepId){ var r=TEAM.round;
  S.updateTeam(ME.cls,ME.team,function(t){ if(!t||t.status!=='play') return undefined; t.gauge[obj]=Math.max(0,(t.gauge[obj]||0)-amt);
    var s=stat(t,ME.seat); if(kind==='wrong'){ s.wrong++; if(stepId) s.mist[stepId]=(s.mist[stepId]||0)+1; } if(kind==='hint') s.hints++; return t; })
  .then(function(t){ if(t && t.gauge[obj]<=0 && !LOCAL.dying) die(obj, r, GAUGE_DEATH[obj], []); }); }
function advance(obj,r,step,extra){ clearTimers();
  S.updateTeam(ME.cls,ME.team,function(t){ if(!t||t.status!=='play'||t.round!==r) return undefined; var k=pkey(obj,r); var p=t.prog[k]||{step:0,done:false};
    if(p.step!==step||p.done) return undefined; var n=SCN[obj][r].steps.length;
    if(extra&&extra.gaugePlus) t.gauge[obj]=Math.min(100,t.gauge[obj]+extra.gaugePlus);
    if(obj==='pet'&&r===0&&step===0&&LOCAL.label) t.label=LOCAL.label;
    var st=SCN[obj][r].steps[step]; if(st && st.type!=='info'){ var sw=(LOCAL.sw&&LOCAL.sw.key===obj+'|'+r+'|'+step)?LOCAL.sw:{t0:Date.now(),w:0,h:0}; addLog(t,{s:st.id||(obj+'-'+r+'-'+step),ty:st.type,o:obj,r:r,ok:1,sec:Math.round((Date.now()-sw.t0)/1000),w:sw.w,h:sw.h}); }
    p.step=step+1; if(p.step>=n) p.done=true; t.prog[k]=p; return tryAdvance(t); })
  .then(function(t){ LOCAL.manualTab=false; flushEv(ME.cls,t); }); }
function die(obj,r,ending,give){ if(LOCAL.dying) return; LOCAL.dying=true; clearTimers(); claw('drop'); sDeath();
  S.updateTeam(ME.cls,ME.team,function(t){ if(!t) return undefined; t.deaths=(t.deaths||0)+1; t.endings[ending]=(t.endings[ending]||0)+1; t.deathLog.push({obj:obj,ending:ending,r:r,seat:ME.seat}); var pp=t.prog[pkey(obj,r)]||{step:0}, dst=SCN[obj][r].steps[pp.step]||{}; addLog(t,{s:dst.id||(obj+'-'+r+'-'+pp.step),ty:dst.type||'',o:obj,r:r,die:ending,sec:LOCAL.sw?Math.round((Date.now()-LOCAL.sw.t0)/1000):0,w:LOCAL.sw?LOCAL.sw.w:0,h:LOCAL.sw?LOCAL.sw.h:0});
    (give||[]).forEach(function(m){ t.memories[m]=true; }); t.gauge[obj]=50; t.prog[pkey(obj,r)]={step:0,done:false};
    t._ev={text:'💀 '+t.id+'모둠의 '+OBJ[obj].name+OBJ[obj].josa+' '+ENDINGS[ending].name+'을 맞았다', kind:'death'}; return t; })
  .then(function(t){ flushEv(ME.cls,t); showEnding(obj,ending,give||[]); }); }
function showEnding(obj,ending,give){ var e=ENDINGS[ending]; var d=document.createElement('div'); d.className='ending';
  d.innerHTML='<div class="lbl box"><div class="stamp in" style="right:10px;top:12px;font-size:24px">반송 LINE</div><div class="k">DELIVERY FAILED · 배송 실패</div><h2>'+e.name+'</h2><div class="art">'+sticker(obj,'dead',88)+'<span>'+e.art+'</span></div><p>'+e.text+'</p><div class="lesson">📌 '+e.lesson+'</div>'
   +(ending==='fire'&&obj==='pet'?'<p class="mt" style="font-size:13px;color:var(--red)">불길 너머 벽 달력에… 9월 6일에 빨간 동그라미가 보였다.</p>':'')
   +(give.length?'<div class="memory">🧠 <b>기억 카드 획득</b>'+(TEAM&&!TEAM.solo?' — 모둠 모두에게 전송됨':'')+'<br>'+give.map(function(m){return MEMORIES[m];}).join('<br>')+'</div>':'')
   +'<p class="marker mt" style="font-size:17px">'+OBJ[obj].buddy+': "…다시 깨어날 거야. 이번엔 기억해."</p><button class="wide mt" id="bWake">📦 다시 깨어나기 ('+OBJ[obj].gauge+' 50)</button></div>';
  document.body.appendChild(d); d.querySelector('#bWake').onclick=function(){ d.remove(); LOCAL.dying=false; LOCAL.deaths=(LOCAL.deaths||0)+1; LOCAL.stepKey=null; route(); }; }
function showArrival(obj,r){ var t=TEAM; var memo=t.memos[pkey(obj,r-1)]; var d=document.createElement('div'); d.className='modal';
  d.innerHTML='<div class="lbl box pad center"><div class="stamp in" style="right:10px;top:10px;font-size:15px">배송 도착</div><div class="k">R'+(r+1)+' '+ROUNDS[r].name+' 라운드 · 옆 친구에게서</div><div class="pop" style="margin:8px 0">'+sticker(obj,'happy',110)+'</div><h2>'+OBJ[obj].name+OBJ[obj].josa+' 도착했다!</h2>'
   +'<p class="muted">이제 너는 '+OBJ[obj].name+' · '+OBJ[obj].gauge+' '+t.gauge[obj]+'</p>'+(memo?'<div class="memo-in">📝 <b class="ju">'+esc(memo.from)+'의 인수인계 메모</b><br>'+esc(memo.text)+'</div>':'')+'<button class="wide mt" id="bArr">받았다! ▶</button></div>';
  document.body.appendChild(d); SFX.arrive(); d.querySelector('#bArr').onclick=function(){ d.remove(); }; }
function waitHtml(obj,r){ var t=TEAM, memo=t.memos[pkey(obj,r)];
  var h='<div class="lbl pad center pop" style="position:relative"><div class="stamp green in" style="right:12px;top:12px;font-size:18px">통과</div><div class="bob" style="display:inline-block">'+sticker(obj,'happy',96)+'</div><h2>'+ROUNDS[r].name+' 단계 통과!</h2>';
  if(r<3 && !memo){ h+='<p class="muted mt">다음 라운드에 이 '+OBJ[obj].name+OBJ[obj].josa+' 옆 친구에게 넘어가. 송장에 한 줄 메모를 남겨 줘.</p><div class="opts mt">'
     +MEMO_OPTS.concat(obj==='pet'&&t.label==='glue'?['🏷️ 내 라벨은 통째 접착이야… 나중에 벗기기 힘들 거야.']:[]).map(function(m){ return '<button class="opt" data-m="'+esc(m)+'">'+m+'</button>'; }).join('')
     +'</div><input id="iMemo" class="mt" maxlength="60" placeholder="직접 쓰기 (선택)"><button class="wide mt" id="bMemo" disabled>📝 메모 붙이고 넘기기</button>'; }
  else h+='<p class="muted mt">친구들을 기다리는 중… 아직 못 끝낸 친구가 있다면 <b>네 화면의 단서</b>를 알려 주고 도와줘!</p><div style="font-size:30px;margin-top:8px" class="bob">🚚</div>';
  return h+'</div>'; }
function bindMemo(obj,r){ var sel=null, b=$('bMemo'); if(!b) return;
  qa('button[data-m]').forEach(function(x){ x.onclick=function(){ qa('button[data-m]').forEach(function(y){y.classList.remove('okk');}); x.classList.add('okk'); sel=x.dataset.m; b.disabled=false; }; });
  $('iMemo').oninput=function(){ b.disabled=!(sel||$('iMemo').value.trim()); };
  b.onclick=function(){ var txt=$('iMemo').value.trim()||sel; b.disabled=true;
    S.updateTeam(ME.cls,ME.team,function(t){ if(!t) return undefined; t.memos[pkey(obj,r)]={from:ME.seat+' '+ME.name, text:txt, seat:ME.seat}; addLog(t,{ty:'memo',o:obj,r:r,s:'memo',txt:txt.slice(0,120)}); return tryAdvance(t); }).then(function(t){ flushEv(ME.cls,t); LOCAL.stepKey=null; route(); }); }; }
function soloDoneHtml(obj){ var t=TEAM, r=t.round, left=myObjs().filter(function(o){ return !(t.prog[pkey(o,r)]||{}).done; });
  return '<div class="lbl pad center pop" style="position:relative"><div class="stamp green in" style="right:12px;top:12px;font-size:18px">통과</div><div class="bob" style="display:inline-block">'+sticker(obj,'happy',96)+'</div><h2>'+OBJ[obj].name+' — '+ROUNDS[r].name+' 통과!</h2>'
   +(left.length?'<p class="muted mt">이번 라운드에 남은 물건: '+left.map(function(o){return OBJ[o].emoji+' '+OBJ[o].name;}).join(', ')+'</p><button class="mt2" id="bNextObj">다음 물건으로 ▶</button>':'<p class="muted mt">모든 물건 완료! 다음 라운드로 이동 중…</p>')+'</div>'; }

/* ---------- 최종 ---------- */
function viewFinal(){ var t=TEAM; if(!LOCAL.finalSeen){ if($('bN')) return; clearTimers(); clawLevel(null); return twist(); }
  if(((t.final||{}).score||0) < gameTarget(t)){ if($('gameArena')){ if(!LOCAL.game) startGame(); return gameHud(); } clearTimers(); clawLevel(null); claw(); return viewGame(); }
  if($('gameArena')){ stopGame(); }
  clearTimers(); clawLevel(null); claw('hover'); var rise=!LOCAL.switchShown; LOCAL.switchShown=true; if(rise) setTimeout(SFX.gear,150);
  var idx=t.seats.indexOf(ME.seat), my=LETTERS[t.n][idx], pr=(t.final&&t.final.presses)||[], mineDone=pr.indexOf(ME.seat)>=0&&t.n>1, typed=LETTERS[t.n].slice(0,pr.length).join('');
  $app.innerHTML='<div class="wrap">'+TAPE+'<div class="lbl pad center pop"><div class="k">선별 크레인 · 경로 설정</div>'+railHtml(typed.length/4)+'<div class="route mt">ROUTE: <s>LINE</s> → '+typed+'<span style="opacity:.25">'+'____'.slice(typed.length)+'</span></div>'
   +'<p class="mt" style="line-height:1.6">'+(t.solo?'마지막 단어를 눌러 경로를 바꿔라!':'네 화면의 글자는 아래 하나. <b class="ju">자리 '+t.seats[0]+'부터 시계 방향으로</b> 한 명씩, 10초 안에 이어서 눌러!')+'</p>'
   +'<div class="press '+(mineDone?'done ':'')+(rise?'rise':'')+'" id="pressBox"><div class="piston"><div class="rod"></div><div class="plate"></div></div><div class="spark">✦</div>'
   +'<div class="housing"><button id="bPress" class="bigbtn" aria-label="'+my+' 누르기" '+(mineDone?'disabled':'')+'><span style="font-size:'+({1:50,2:40,3:32,4:27}[my.length]||27)+'px">'+(mineDone?'✔':my)+'</span></button></div><div class="plab">'+(mineDone?'눌렀다! 다음 친구 차례':'▲ 빨간 스위치를 꾹 눌러 압착! ▲')+'</div></div>'
   +(!t.solo?'<p class="muted mt" style="font-size:13px">지금 차례: 자리 '+(t.seats[pr.length]||'-')+'</p>':'')+'<p class="marker mt" style="font-size:17px">"도망치지 마. 이번엔… 몸을 맡겨."</p></div></div>';
  $('bPress').onclick=function(){ if(LOCAL.pressing) return; LOCAL.pressing=true; var pb=$('pressBox'); pb.classList.add('slam'); document.body.classList.add('quake'); SFX.press(); setTimeout(function(){ document.body.classList.remove('quake'); },500);
    setTimeout(function(){ LOCAL.pressing=false; var res=null; S.updateTeam(ME.cls,ME.team,function(tt){ if(!tt||tt.status!=='final') return undefined; var f=tt.final||{presses:[],last:0}, now=Date.now();
      if(f.presses.length && now-f.last>10000){ f.presses=[]; res='time'; }
      if(tt.seats[f.presses.length]!==ME.seat){ f.presses=[]; f.last=0; tt.final=f; res='order'; return tt; }
      f.presses.push(ME.seat); f.last=now; tt.final=f; if(f.presses.length>=tt.n){ tt.status='done'; tt.end=now; tt._ev={text:'✨ '+tt.id+'모둠 LOOP 성공! 쓰레기산에서 탈출했다', kind:'done'}; } return tt; })
    .then(function(tt){ flushEv(ME.cls,tt); if(res==='order'){ sNo(); toast('순서가 틀렸어! 자리 '+tt.seats[0]+'부터 다시'); } else if(res==='time') toast('10초가 지나 처음부터 다시!'); else { SFX.key(pr.length); } }); },550); }; }
function railHtml(p){ var deg=-28+56*Math.min(1,p);
  return '<div class="rail"><div class="trk up"><span>🔥 소각로</span><b>LINE</b></div><div class="trk dn"><span>♻️ 재생 공장</span><b>LOOP</b></div>'
   +'<div class="belt">'+TEAM.objs.map(function(o){ return sticker(o,p>=1?'happy':'scared',34); }).join('')+'</div><div class="lever" style="transform:rotate('+deg+'deg)"></div><div class="lamp '+(p>=1?'on':'')+'"></div></div>'; }
/* ---------- 최종 게임: 분리배출 크레인 ---------- */
var BINS=[['plastic','🧴','플라스틱'],['can','🥫','캔·고철'],['paper','📦','종이'],['glass','🫙','유리'],['general','🗑️','일반']];
var TRASH=[['🧴','라벨 뗀 페트병','plastic','투명 페트병은 비우고 라벨 떼고 찌그러뜨려서!'],['🥤','헹군 플라스틱 컵','plastic','내용물 비우고 헹구면 플라스틱으로.'],
 ['🥫','헹군 참치캔','can','캔은 비우고 헹궈서 캔·고철로.'],['🔩','녹슨 못','can','작은 고철도 캔·고철류로.'],
 ['📦','접은 택배 상자','paper','테이프·송장 떼고 납작하게 접어서 종이로.'],['📰','신문지','paper','젖지 않게 묶어서 종이로.'],
 ['🫙','헹군 잼 병','glass','뚜껑은 따로! 병은 헹궈서 유리로.'],
 ['🧾','영수증','general','함정! 영수증은 감열지라 재활용이 안 돼요 → 일반'],['🍕','기름 묻은 피자 상자','general','함정! 기름·음식물에 오염된 종이는 일반쓰레기.'],
 ['🪥','칫솔','general','여러 재질이 섞인 칫솔은 일반쓰레기.'],['🥢','나무젓가락','general','나무젓가락은 일반쓰레기.']];
var RUNNER=['🧴','✨ 도망치는 페트병','plastic','잡았다! 깨끗한 투명 페트병은 최고의 자원 (+2)',true];
function gameTarget(t){ return t.solo?8:6+2*t.n; }
function stopGame(){ if(LOCAL.gameRaf) cancelAnimationFrame(LOCAL.gameRaf); LOCAL.gameRaf=null; LOCAL.game=null; }
function gameHud(){ var t=TEAM, f=t.final||{}, sc=f.score||0, tg=gameTarget(t), my=((f.by||{})[ME.seat])||0;
  if($('gBar')) $('gBar').style.width=Math.min(100,sc/tg*100)+'%'; if($('gSc')) $('gSc').textContent=sc+' / '+tg; if($('gMy')) $('gMy').textContent=my; }
function viewGame(){ var t=TEAM;
  $app.innerHTML='<div class="wrap game">'+TAPE+'<div class="lbl pad pop"><div class="k">선별 크레인 · 조종석</div><h2 style="font-size:24px">🕹️ 분리배출 크레인</h2>'
   +'<p class="gdesc">크레인이 좌우로 움직여. 쓰레기 바로 위에 왔을 때 <b>[▼ 집기]</b>! 잡은 쓰레기는 맞는 통에 넣어. '+(t.solo?'':'<b>모둠 점수</b>를 다 같이 채우면 크레인이 깨어난다.')+'</p>'
   +'<div class="gscore"><div class="gb"><b id="gBar"></b></div><span>'+(t.solo?'점수':'모둠')+' <b id="gSc"></b></span>'+(t.solo?'':'<span>나 <b id="gMy">0</b></span>')+'</div>'
   +'<div class="arena" id="gameArena"><div class="grail"></div><div class="trolley" id="gTr"><div class="rope" id="gRope"></div><div class="gclaw" id="gClaw"><svg viewBox="0 0 60 50"><g stroke="#2b1d12" stroke-width="3" stroke-linejoin="round" fill="#fffdf7"><rect x="18" y="0" width="24" height="14" rx="3" fill="#e9d3ad"/><path d="M22 14Q4 24 10 46L17 44Q14 28 28 18Z"/><path d="M38 14Q56 24 50 46L43 44Q46 28 32 18Z"/></g></svg><div class="held" id="gHeld"></div></div></div>'
   +'<div class="gbelt"></div><div id="gItems"></div><div class="gpop" id="gPop"></div></div>'
   +'<button class="wide grab" id="gGrab">▼ 집기</button>'
   +'<div class="gbins" id="gBins">'+BINS.map(function(b){ return '<button class="alt" data-b="'+b[0]+'" disabled><i>'+b[1]+'</i>'+b[2]+'</button>'; }).join('')+'</div>'
   +'<div class="gmsg" id="gMsg">크레인을 깨워라!</div></div></div>';
  gameHud(); startGame(); }
function startGame(){ stopGame(); var A=$('gameArena'), W=A.clientWidth, G={items:[],t:0,last:performance.now(),spawn:0,state:'move',cx:W/2,held:null,lastRun:0};
  LOCAL.game=G; var tr=$('gTr'), rope=$('gRope'), box=$('gItems');
  function spawn(){ var run=(G.t-G.lastRun>9000) && Math.random()<.5; var d=run?RUNNER:TRASH[Math.floor(Math.random()*TRASH.length)]; if(run) G.lastRun=G.t;
    var el=document.createElement('div'); el.className='gitem'+(run?' run':''); el.innerHTML='<span>'+d[0]+'</span><small>'+d[1]+'</small>'; box.appendChild(el); G.items.push({el:el,x:W+30,d:d,ph:Math.random()*6}); }
  function msg(h,cls){ var m=$('gMsg'); if(m){ m.innerHTML=h; m.className='gmsg '+(cls||''); } }
  function pop(txt,good){ var p=$('gPop'); if(!p) return; p.textContent=txt; p.className='gpop show '+(good?'good':'bad'); setTimeout(function(){ if(p) p.className='gpop'; },700); }
  function loop(now){ if(!LOCAL.game||!$('gameArena')) return; var dt=Math.min(50,now-G.last); G.last=now; G.t+=dt; W=A.clientWidth;
    if(G.state==='move'){ G.cx=W/2+Math.sin(G.t/700)*(W/2-34); }
    tr.style.transform='translateX('+(G.cx-30)+'px)';
    G.spawn-=dt; if(G.spawn<=0){ spawn(); G.spawn=1300+Math.random()*700; }
    G.items=G.items.filter(function(it){ var sp=it.d[4]?.11:.065; it.x-=sp*dt; var y=0; if(it.d[4]){ y=Math.abs(Math.sin(G.t/120+it.ph))*-14; var dx=it.x-G.cx; if(G.state==='drop'&&Math.abs(dx)<60) it.x+= (dx>0?1:-1)*.12*dt; }
      it.el.style.transform='translate('+(it.x-28)+'px,'+y+'px)'; if(it.x<-50){ it.el.remove(); return false; } return true; });
    LOCAL.gameRaf=requestAnimationFrame(loop); }
  LOCAL.gameRaf=requestAnimationFrame(loop);
  $('gGrab').onclick=function(){ if(G.state!=='move') return; G.state='drop'; SFX.tap(); rope.style.height='150px';
    setTimeout(function(){ if(!LOCAL.game) return; var best=null; G.items.forEach(function(it){ if(Math.abs(it.x-G.cx)<30 && (!best||Math.abs(it.x-G.cx)<Math.abs(best.x-G.cx))) best=it; });
      if(best){ G.items.splice(G.items.indexOf(best),1); best.el.remove(); G.held=best.d; $('gHeld').innerHTML=best.d[0]; SFX.claw(); msg('<b>'+best.d[1]+'</b> 잡았다! 어느 통에 넣을까?','ask'); }
      else { SFX.bad(); msg('헛손질! 쓰레기 바로 위에서 눌러 봐.'); }
      rope.style.height='26px'; setTimeout(function(){ if(!LOCAL.game) return; if(G.held){ G.state='hold'; qa('#gBins button').forEach(function(b){ b.disabled=false; }); } else G.state='move'; },380); },420); };
  qa('#gBins button').forEach(function(b){ b.onclick=function(){ if(G.state!=='hold'||!G.held) return; var d=G.held, ok=b.dataset.b===d[2], delta=ok?(d[4]?2:1):-1;
    G.held=null; $('gHeld').innerHTML=''; qa('#gBins button').forEach(function(x){ x.disabled=true; }); b.classList.add(ok?'hit':'miss'); setTimeout(function(){ b.classList.remove('hit','miss'); },500);
    if(ok){ SFX.ok(); pop('+'+delta,true); msg('✅ '+d[3],'good'); } else { SFX.bad(); pop('−1',false); var right=BINS.filter(function(x){ return x[0]===d[2]; })[0]; msg('❌ '+d[1]+' → <b>'+right[1]+' '+right[2]+'</b>. '+d[3],'bad'); }
    addScore(delta); G.state='move'; }; });
  LOCAL.gameCheat=function(){ addScore(gameTarget(TEAM)); }; }
function addScore(delta){ var tg=gameTarget(TEAM);
  S.updateTeam(ME.cls,ME.team,function(t){ if(!t||t.status!=='final') return undefined; var f=t.final||{presses:[],last:0}; f.score=Math.max(0,(f.score||0)+delta); f.gc=f.gc||{}; var gc=f.gc[ME.seat]=f.gc[ME.seat]||{ok:0,ng:0}; if(delta>0) gc.ok++; else gc.ng++; f.by=f.by||{}; f.by[ME.seat]=Math.max(0,(f.by[ME.seat]||0)+delta);
    if(f.score>=gameTarget(t) && !f.awake){ f.awake=true; t._ev={text:'🦾 '+t.id+'모둠 선별 크레인 가동!', kind:'info'}; } t.final=f; return t; })
  .then(function(t){ flushEv(ME.cls,t); if(t){ TEAM=t; gameHud(); if((t.final.score||0)>=tg){ stopGame(); SFX.win(); toast('🦾 크레인이 깨어났다! 경로 스위치가 올라온다…'); setTimeout(route,900); } } }); }
function twist(){ var obj=myObjs()[0]||'pet', bud=OBJ[obj].buddy;
  var sl=['⚠️ 모든 물건이 선별장 벨트 위에 모였다. 그리고 그 집게가… 내려온다.', bud+': "도망쳐!! 잡히면 끝이야!!"',
   '…그런데 이상하다. 집게는 깨끗하게 정리된 물건만 골라 들어 올리고, 소각로가 아닌 <b>다른 레일</b>로 옮기고 있다.',
   '찢어져 있던 라벨의 나머지 반쪽이 드러난다.<div class="poster mt">자원 선별 크레인<small>깨끗하게 분리된 물건만 집어 올려 재생 공장으로 보냄</small></div>',
   bud+': "…우리, 내내 우리를 구하러 온 손에게서 도망치고 있었던 거야."', '크레인의 경로는 아직 <s style="color:var(--red)">LINE</s> — 소각로행. 모두의 힘으로 경로를 바꿔야 한다.',
   '🕹️ 크레인 조종석이 열렸다! 그런데 크레인이 잠들어 있다. 벨트 위 쓰레기를 <b>제대로 분리배출</b>해서 크레인을 깨워라!'];
  var i=0; claw('drop');
  function draw(){ $app.innerHTML='<div class="wrap">'+TAPE+'<div class="lbl pad slides pop"><div class="k">TWIST · '+(i+1)+' / '+sl.length+'</div><div class="sl mt">'+sl[i]+'</div><div class="foot"><span>'+sticker(obj,i<4?'scared':'normal',54)+'</span><button id="bN">'+(i<sl.length-1?'다음 ▶':'🕹️ 조종석에 앉기 ▶')+'</button></div></div></div>';
    $('bN').onclick=function(){ i++; if(i<sl.length){ if(i===2) claw('hover'); draw(); } else { LOCAL.finalSeen=true; route(); } }; }
  draw(); }
function confetti(n){ var box=document.createElement('div'); box.className='confetti'; var cs=['#ff5a3c','#ffd34d','#3f9d5d','#3f9dff','#fff'];
  for(var i=0;i<(n||70);i++){ var p=document.createElement('i'); p.style.left=(Math.random()*100)+'%'; p.style.background=cs[i%cs.length]; p.style.animationDelay=(Math.random()*1.2)+'s'; p.style.animationDuration=(2.2+Math.random()*1.8)+'s'; p.style.transform='rotate('+(Math.random()*360)+'deg)'; box.appendChild(p); }
  document.body.appendChild(box); setTimeout(function(){ box.remove(); },5200); }
var NEW_ITEM = { pet:['👕','새 티셔츠','Made from: 페트병 12개'], shirt:['👜','에코백','업사이클링: 헌 옷 → 가방'], chair:['🪵','새 책상','재생 목재로 다시 태어남'], apple:['🌱','과수원의 흙','퇴비 → 새 사과나무'] };
function rebirth(done){ var t=TEAM, objs=t.objs, key='tag_reb_'+ME.cls+'_'+ME.team;
  var d=document.createElement('div'); d.className='intro reb'; d.id='reb';
  var outs=objs.map(function(o,i){ var n=NEW_ITEM[o]; return '<div class="r-out o'+i+'" style="--i:'+i+';--n:'+objs.length+'"><div class="old">'+sticker(o,'happy',40)+'</div><div class="arr">➜</div><div class="new">'+n[0]+'</div><b>'+n[1]+'</b><small>'+n[2]+'</small><div class="r-stamp">재탄생</div></div>'; }).join('');
  d.innerHTML='<div class="stage" id="rstage">'
   +'<div class="r-cap c1"><span>경로 변경 완료</span><b><s>LINE</s> → LOOP</b></div>'
   +'<div class="r-belt"><div class="r-items">'+objs.map(function(o){ return sticker(o,'happy',52); }).join('')+'</div><div class="r-track"></div></div>'
   +'<svg class="r-claw" viewBox="0 0 120 260"><g stroke="#2b1d12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M60 -600V150" stroke-width="6"/><rect x="36" y="146" width="48" height="30" rx="6" fill="#e9d3ad"/><circle cx="60" cy="161" r="6" fill="#3f9d5d"/><path d="M42 176Q14 196 22 240L34 236Q30 206 52 184Z" fill="#fffdf7"/><path d="M78 176Q106 196 98 240L86 236Q90 206 68 184Z" fill="#fffdf7"/></g></svg>'
   +'<div class="r-fac"><div class="roof">♻️ 재생 공장</div><div class="gears"><i>⚙️</i><i>⚙️</i><i>⚙️</i></div><div class="steam s1">💨</div><div class="steam s2">💨</div></div>'
   +'<div class="r-cap c2"><b>다시 태어나는 중…</b></div>'
   +'<div class="r-outs">'+outs+'</div>'
   +'<div class="r-cap c3"><span>그리고 며칠 뒤, 진우네 집 앞</span></div>'
   +'<div class="r-box"><div class="bill"><div class="row1"><div><small>받는 사람</small><b>진우</b></div><div><small>내용물</small><b>새 티셔츠</b></div></div><div class="row2"><small>태그</small><b class="made">Made from: 페트병 12개</b></div></div><div class="i-stamp">띵동!</div></div>'
   +'<div class="i-title r-title"><div class="wow"><span>택배</span> <span>왔숑!!</span></div><div class="i-sub">이번엔 <b style="color:var(--red)">다시 태어난 너</b>가 배달됐다.</div><button id="rGo">🏆 탈출 기록 보기</button></div>'
   +'</div><button class="i-skip" id="rSkip">건너뛰기 ▶▶</button>';
  document.body.appendChild(d);
  function fit(){ var sc=Math.min(window.innerWidth/380, window.innerHeight/680, 1.6); $('rstage').style.transform='translate(-50%,-50%) scale('+sc+')'; }
  fit(); window.addEventListener('resize',fit);
  var ts=[]; function at(ms,f){ ts.push(setTimeout(f,ms)); }
  at(200,SFX.key); at(1200,function(){ tone([200,260],.1,'square'); });
  at(2600,SFX.claw); at(3600,SFX.gear); at(4300,SFX.gear); at(5000,SFX.gear);
  objs.forEach(function(o,i){ at(6000+i*1300,function(){ SFX.pop(); later(350,SFX.stamp); }); });
  var tb=6000+objs.length*1300+600;
  d.style.setProperty('--tb',(tb/1000)+'s');
  at(tb+400,SFX.arrive); at(tb+2400,function(){ SFX.win(); confetti(90); });
  function end(){ ts.forEach(clearTimeout); window.removeEventListener('resize',fit); try{ localStorage.setItem(key,'1'); }catch(e){} d.classList.add('out'); setTimeout(function(){ d.remove(); done(); },450); }
  $('rSkip').onclick=end; $('rGo').onclick=end; }
function viewTrue(){ claw(); clawLevel(null); clearTimers(); var t=TEAM; if(LOCAL.trueShown) return; LOCAL.trueShown=true;
  var seen=false; try{ seen=localStorage.getItem('tag_reb_'+ME.cls+'_'+ME.team)==='1'; }catch(e){}
  if(!seen && !document.getElementById('reb')){ trueCard(true); return rebirth(function(){ SFX.win(); confetti(60); }); }
  trueCard(); }
/* ---------- 수업 후 소감: 나에게 보내는 다짐 택배 ---------- */
var REFL_MIN=10;
var REFL_Q=[['learn','📘 알게 된 점','오늘 자원의 순환에 대해 새로 알게 된 것은?','예) 영수증은 감열지라서 재활용이 안 된다는 것을 처음 알게 되었다.'],
 ['realize','💡 깨달은 점','물건의 입장이 되어 보며 느끼거나 깨달은 것은?','예) 내가 쉽게 버린 물건도 제대로 버리면 다시 태어나는 자원이라는 걸 깨달았다.'],
 ['act','✊ 실천할 점 (나의 다짐)','앞으로 내 생활에서 꼭 실천할 한 가지는?','예) 페트병은 비우고 헹군 뒤 라벨을 떼서 투명 페트병 칸에 버리겠다.']];
function reflHtml(){ var mine=(TEAM.refl||{})[ME.seat];
  if(mine && !LOCAL.reflEdit) return '<div class="refl sent"><div class="rfh">📮 나에게 보내는 택배 · 오늘의 다짐</div><div class="stamp green in" style="right:12px;top:44px;font-size:15px;transform:rotate(10deg)">발송 완료</div>'
    +REFL_Q.map(function(q){ return '<div class="rfa"><b>'+q[1]+'</b><p>'+esc(mine[q[0]])+'</p></div>'; }).join('')
    +'<div class="rff">보내는 사람: '+esc(mine.name)+' · 받는 사람: 내일의 나</div><button class="alt small mt" id="bReflEdit">✏️ 고쳐 쓰기</button></div>';
  return '<div class="refl" id="refl"><div class="rfh">📮 나에게 보내는 택배 · 오늘의 다짐</div><p class="rfd">탈출 성공! 마지막으로 오늘 배운 것을 <b>내일의 나</b>에게 택배로 보내자. 칸마다 <b>'+REFL_MIN+'자 이상</b> 써야 보낼 수 있어.</p>'
   +REFL_Q.map(function(q){ var v=mine?mine[q[0]]:''; return '<label class="rfl">'+q[1]+' <span>'+q[2]+'</span></label><textarea class="rft" data-k="'+q[0]+'" maxlength="300" rows="3" placeholder="'+q[3]+'">'+esc(v||'')+'</textarea><div class="rfc" data-c="'+q[0]+'"></div>'; }).join('')
   +'<button class="wide mt" id="bRefl" disabled>📦 다짐 택배 보내기</button></div>'; }
function bindRefl(){ var box=$('reflBox'); if(!box) return; box.innerHTML=reflHtml();
  if($('bReflEdit')) $('bReflEdit').onclick=function(){ LOCAL.reflEdit=true; bindRefl(); };
  var tas=qa('#refl .rft'); if(!tas.length) return;
  function len(v){ return v.replace(/\s/g,'').length; }
  function chk(){ var all=true; tas.forEach(function(t){ var n=len(t.value), c=q('.rfc[data-c="'+t.dataset.k+'"]'); c.textContent=n>=REFL_MIN?'✔ '+n+'자':n+' / '+REFL_MIN+'자 (공백 제외)'; c.className='rfc '+(n>=REFL_MIN?'ok':''); if(n<REFL_MIN) all=false; }); $('bRefl').disabled=!all; }
  tas.forEach(function(t){ t.oninput=chk; }); chk();
  $('bRefl').onclick=function(){ var v={name:(TEAM.players[ME.seat]||{}).name||ME.name||'', at:Date.now()}; tas.forEach(function(t){ v[t.dataset.k]=t.value.trim(); });
    $('bRefl').disabled=true;
    S.updateTeam(ME.cls,ME.team,function(t){ if(!t) return undefined; t.refl=t.refl||{}; t.refl[ME.seat]=v; return t; })
    .then(function(t){ if(t) TEAM=t; LOCAL.reflEdit=false; SFX.stamp(); later(250,SFX.ding); confetti(40); bindRefl(); toast('📮 다짐 택배를 보냈어! 선생님 화면에도 도착했어.'); }); }; }
/* ---------- 보너스: 3D 분리수거 슛 ---------- */
function roomBonus(room){ var list=[]; teamList(room).forEach(function(t){ Object.keys(t.bonus||{}).forEach(function(seat){ var b=t.bonus[seat]; list.push({name:b.name||((t.players||{})[seat]||{}).name||seat, team:t.solo?'개인':t.id+'모둠', score:b.score||0, combo:b.combo||0, ok:b.ok||0, ng:b.ng||0}); }); });
  return list.sort(function(a,b){ return b.score-a.score||b.combo-a.combo; }); }
function bonusGame(){ if($('bonus')) return;
  var d=document.createElement('div'); d.className='bonus'; d.id='bonus';
  d.innerHTML='<div class="bhud"><span>⏱ <b id="bT">30</b></span><span>점수 <b id="bS">0</b></span><span id="bC" class="bcombo"></span><span class="bwind" id="bW"></span><button class="small alt" id="bQuit">나가기</button></div>'
   +'<div class="bscene" id="bScene"><div class="bwall"><span>♻️ 선별장 분리수거 코트</span></div><div class="bfloorwrap"><div class="bfloor"></div></div><div id="bBins"></div><div id="bFly"></div><div class="baim" id="bAim"></div><div class="bpop" id="bPop"></div>'
   +'<div class="bstart" id="bStart"><h2>🏀 3D 분리수거 슛</h2><p>아래 쓰레기를 손가락(마우스)으로 <b>위로 휙 밀어</b> 맞는 통에 던져!<br>화면을 <b>반쯤</b> 밀면 통까지 딱! 밀 때 보이는 🎯 표시를 통에 맞춰 봐.<br>바람(🚩)이 불면 살짝 비켜 조준!<br>맞는 통 <b>+1</b> · 연속 성공 <b>COMBO ×2, ×3</b> · 틀린 통 <b>−1</b></p><button id="bGo">▶ 시작 (30초)</button></div></div>'
   +'<div class="bmsg" id="bMsg">쓰레기를 위로 휙!</div>';
  document.body.appendChild(d);
  var sc=$('bScene'), W, H, HOR, BOT, K=1.6; qa('.confetti').forEach(function(c){ c.remove(); });
  var BX=[-0.8,-0.4,0,0.4,0.8];
  function dims(){ W=sc.clientWidth; H=sc.clientHeight; HOR=H*0.30; BOT=H*0.98; }
  function proj(x,y,z){ var s=1/(1+z*K); return {x:W/2+x*W*1.0*s, y:HOR+(BOT-HOR)*s - y*H*0.55*s, s:s}; }
  function drawBins(){ dims(); $('bBins').innerHTML=BINS.map(function(b,i){ var p=proj(BX[i],0,1); var w=Math.min(W*0.15,W*0.34*p.s); return '<div class="bbin" data-b="'+b[0]+'" style="left:'+(p.x-w/2)+'px;top:'+(p.y-w*1.1)+'px;width:'+w+'px;height:'+(w*1.1)+'px"><i>'+b[1]+'</i><span>'+b[2]+'</span></div>'; }).join(''); }
  drawBins(); window.addEventListener('resize',drawBins);
  var G={t:30,score:0,combo:0,best:0,ok:0,ng:0,miss:0,run:false,cur:null,wind:0,busy:false}, timer=null;
  function newItem(){ var it=TRASH[Math.floor(Math.random()*TRASH.length)]; G.cur=it; G.wind=Math.round((Math.random()*0.5-0.25)*100)/100;
    var f=$('bFly'); f.innerHTML='<div class="bitem" id="bItem"><span>'+it[0]+'</span><small>'+it[1]+'</small></div>'; var p=proj(0,0,0.02); var el=$('bItem'); el.style.left=p.x+'px'; el.style.top=(p.y-70)+'px'; el.style.transform='translate(-50%,0) scale(1)';
    var w=G.wind; $('bW').innerHTML='🚩 바람 '+(Math.abs(w)<0.05?'잔잔':(w<0?'◀':'')+' '+Math.round(Math.abs(w)*40)+(w>0?' ▶':'')); }
  function msg(h,c){ var m=$('bMsg'); m.innerHTML=h; m.className='bmsg '+(c||''); }
  function pop(t,c){ var p=$('bPop'); p.textContent=t; p.className='bpop show '+c; setTimeout(function(){ p.className='bpop'; },650); }
  var sx=0, sy=0, st=0, down=false;
  sc.addEventListener('pointerdown',function(e){ if(!G.run||G.busy) return; e.preventDefault(); down=true; sx=e.clientX; sy=e.clientY; st=performance.now(); try{ sc.setPointerCapture(e.pointerId); }catch(_){} });
  sc.addEventListener('pointercancel',function(){ down=false; $('bAim').style.display='none'; });
  function aimAt(dx,dy){ var zL=Math.max(0.25,Math.min(1.6,dy/(H*0.5))), xL=Math.max(-1.3,Math.min(1.3,dx/(W*0.75))); return {z:zL,x:xL}; }
  sc.addEventListener('pointermove',function(e){ if(!down||!G.run||G.busy) return; var dy=sy-e.clientY, dx=e.clientX-sx, a=$('bAim'); if(dy<20){ a.style.display='none'; return; } var t=aimAt(dx,dy), p=proj(t.x,0,t.z); a.style.display='block'; a.style.left=p.x+'px'; a.style.top=p.y+'px'; a.style.transform='translate(-50%,-50%) scale('+(p.s*2)+')'; });
  sc.addEventListener('pointerup',function(e){ $('bAim').style.display='none'; if(!down) return; down=false; if(!G.run||G.busy) return; var dx=e.clientX-sx, dy=sy-e.clientY, dt=Math.max(60,performance.now()-st); if(dy<25){ msg('위쪽으로 휙 밀어서 던져!'); return; } throwIt(dx,dy,dt); });
  function throwIt(dx,dy,dt){ dims(); G.busy=true; var it=G.cur, speed=Math.min(2.5,dy/dt), a=aimAt(dx,dy); var zL=Math.min(1.6,a.z+ (speed-1)*0.06); var xL=Math.max(-1.3,Math.min(1.3,a.x+G.wind*zL));
    var el=$('bItem'); var T=760, t0=performance.now(); SFX.tap(); tone([300,500],.05,'sine');
    (function step(now){ var u=Math.min(1,(now-t0)/T); var z=zL*u, x=xL*u-G.wind*0.6*u*(1-u), y=0.85*4*u*(1-u)*Math.min(1,zL+0.2); var p=proj(x,y,z);
      el.style.left=p.x+'px'; el.style.top=(p.y-70*p.s)+'px'; el.style.transform='translate(-50%,0) scale('+(p.s*1.05)+') rotate('+(u*540)+'deg)';
      if(u<1) return requestAnimationFrame(step); land(x,z,it); })(t0); }
  function land(x,z,it){ var bi=-1; if(Math.abs(z-1)<0.22){ BX.forEach(function(bx,i){ if(Math.abs(x-bx)<0.19) bi=i; }); }
    var el=$('bItem');
    if(bi<0){ G.combo=0; G.miss++; SFX.bad(); el.classList.add('bmiss'); msg('아깝다! '+(z<0.8?'조금 더 세게!':z>1.2?'너무 셌어!':'방향이 빗나갔어')); pop('MISS','bad'); }
    else { var b=BINS[bi], right=b[0]===it[2], binEl=qa('.bbin')[bi]; binEl.classList.add(right?'hit':'ng'); setTimeout(function(){ binEl.classList.remove('hit','ng'); },500); el.style.opacity=0;
      if(right){ G.combo++; G.best=Math.max(G.best,G.combo); var mul=G.combo>=5?3:G.combo>=3?2:1; G.score+=mul; G.ok++; SFX.ok(); pop('+'+mul+(mul>1?'  COMBO ×'+mul:''),'good'); msg('✅ '+it[1]+' → '+b[1]+' '+b[2]+'. '+it[3],'good'); }
      else { G.combo=0; G.ng++; G.score=Math.max(0,G.score-1); SFX.bad(); var rb=BINS.filter(function(x){ return x[0]===it[2]; })[0]; pop('−1','bad'); msg('❌ '+it[1]+'은(는) <b>'+rb[1]+' '+rb[2]+'</b>! '+it[3],'bad'); } }
    $('bS').textContent=G.score; $('bC').textContent=G.combo>=3?'🔥 COMBO '+G.combo:''; setTimeout(function(){ G.busy=false; if(G.run) newItem(); },450); }
  function live(on){ S.updateTeam(ME.cls,ME.team,function(t){ if(!t) return undefined; t.blive=t.blive||{}; if(on) t.blive[ME.seat]=Date.now(); else delete t.blive[ME.seat]; return t; }).catch(function(){}); }
  live(true);
  function start(){ $('bStart').style.display='none'; G.run=true; newItem(); SFX.key(3); live(true);
    timer=setInterval(function(){ G.t--; $('bT').textContent=G.t; if(G.t<=5&&G.t>0) tone([880],.05,'square'); if(G.t<=0) finish(); },1000); }
  function finish(){ clearInterval(timer); G.run=false; $('bFly').innerHTML=''; SFX.win();
    var mine=(TEAM&&TEAM.bonus&&TEAM.bonus[ME.seat])||null, rec=!mine||G.score>(mine.score||0);
    var room=null; try{ room=(S.read&&S.read().rooms||{})[ME.cls]; }catch(e){}
    var box=$('bStart'); box.style.display=''; box.innerHTML='<h2>⏱ 끝!</h2><div class="bres"><b>'+G.score+'</b>점</div><p>정분류 '+G.ok+' · 오분류 '+G.ng+' · 빗나감 '+G.miss+' · 최고 콤보 '+G.best+'</p>'+(rec?'<p class="brec">🏆 내 최고 기록!</p>':'<p class="muted">내 최고 기록: '+mine.score+'점</p>')+'<div class="row mt" style="gap:8px"><button class="alt" id="bAgain">↺ 한 판 더</button><button id="bDone">돌아가기</button></div>';
    $('bAgain').onclick=function(){ G.t=30; G.score=0; G.combo=0; G.best=0; G.ok=0; G.ng=0; G.miss=0; $('bT').textContent=30; $('bS').textContent=0; $('bC').textContent=''; start(); };
    $('bDone').onclick=close;
    var res={score:G.score,ok:G.ok,ng:G.ng,combo:G.best,name:(TEAM.players[ME.seat]||{}).name||ME.name||'',at:Date.now()};
    S.updateTeam(ME.cls,ME.team,function(t){ if(!t) return undefined; t.bonus=t.bonus||{}; var old=t.bonus[ME.seat]; addLog(t,{ty:'bonus',s:'bonus',sc:res.score,ok:res.ok,ng:res.ng,cb:res.combo});
      if(!old||res.score>(old.score||0)){ t.bonus[ME.seat]=res; } t.bonusPlays=(t.bonusPlays||0)+1; return t; })
    .then(function(t){ if(t) TEAM=t; if(rec && res.score>0 && !TEAM.solo) S.pushEvent(ME.cls,'🏀 '+res.name+' 보너스 슛 '+res.score+'점! (콤보 '+res.combo+')','bonus'); else if(rec && res.score>0) S.pushEvent(ME.cls,'🏀 '+res.name+' 보너스 슛 '+res.score+'점!','bonus'); }); }
  function close(){ clearInterval(timer); G.run=false; window.removeEventListener('resize',drawBins); d.remove(); live(false); }
  $('bGo').onclick=start; $('bQuit').onclick=close; }
function trueCard(quiet){ var t=TEAM; if(!quiet){ sWin(); setTimeout(function(){ confetti(60); },200); }
  var dur=t.end&&t.start?fmt((t.end-t.start)/1000):'-', all=Object.keys(ENDINGS);
  $app.innerHTML='<div class="wrap">'+TAPE+'<div class="lbl pad center pop" style="position:relative"><div class="stamp green in" style="right:10px;top:12px;font-size:22px">배송 완료</div><div class="k">TRUE ENDING</div><div class="letter" style="font-size:72px;margin:4px 0">LOOP</div>'
   +'<p style="line-height:1.7">크레인이 우리를 들어 올렸다. 소각로가 아닌, <b class="ju">다시 태어나는 길</b>로.</p>'
   +'<div class="cycle">'+t.objs.map(function(o){ var n=NEXT_LIFE[o]; return '<div><div class="e">'+sticker(o,'happy',44)+' → '+n[0]+'</div>'+n[1]+'</div>'; }).join('')+'</div>'
   +'<p style="font-size:14px;line-height:1.7" class="muted">티셔츠 택 구석에 희미하게 찍혀 있던 숫자 <b class="ju" style="background:var(--yellow);padding:0 4px;color:var(--ink)">12</b>. 그건 <b>페트병 12개</b>였다.<br>'+(t.solo?'네가 돌려 가며 산 물건들은 서로의 다음 생이었다.':'너희가 서로에게 넘겨준 물건의 길, 그게 바로 순환이었다.')+'</p>'
   +'<button class="wide bonusbtn" id="bBonus">🏀 보너스 스테이지 · 3D 분리수거 슛<small>30초 동안 던져서 반 최고 기록에 도전! (교실 TV 순위판)</small></button>'
   +'<div class="receipt"><div class="rh">🧾 배송 영수증 · 오늘 배운 것</div>'
   +'<div class="rr"><span>01 생산</span><b>자원은 유한해. 분리배출 표시와 친환경 소재를 보고 시작해.</b></div>'
   +'<div class="rr"><span>02 구매</span><b>Refuse·Reduce — 필요한 것만, 녹색 제품으로. 선택엔 기회비용이 있어.</b></div>'
   +'<div class="rr"><span>03 사용</span><b>아껴 쓰고 고쳐 쓰고(관리 가능성), 끝까지 쓰기(효용성).</b></div>'
   +'<div class="rr"><span>04 폐기</span><b>깨끗이 분리하면 쓰레기가 아니라 다음 생의 자원.</b></div>'
   +'<div class="rr tot"><span>합계</span><b>♻️ 순환 1회 완료 · ⏱ '+dur+' · 💀 반송 '+t.deaths+'번</b></div></div>'
   +'<div id="reflBox"></div>'
   +'<p class="ju mt" style="font-size:13px">📖 엔딩 도감 '+(Object.keys(t.endings).length+1)+' / '+all.length+'</p><div class="dex">'+all.map(function(k){ var g=k==='true'||t.endings[k]; return '<span class="'+(g?'got':'')+'">'+(g?ENDINGS[k].name:'???')+'</span>'; }).join('')+'</div>'
   +'<p class="muted mt2" style="font-size:12px">교실 TV에서 우리 반 쓰레기산을 확인하세요.</p><div class="row mt"><button class="alt" id="bReplayEnd">🎬 엔딩 다시 보기</button><button class="alt" id="bHome">처음 화면</button></div></div></div>';
  bindRefl(); $('bBonus').onclick=function(){ bonusGame(); };
  $('bReplayEnd').onclick=function(){ rebirth(function(){}); };
  $('bHome').onclick=function(){ askBox({title:'처음 화면으로 갈까요?', ok:'처음으로', cb:function(){ try{localStorage.removeItem('tag_me_v2');}catch(e){} stopWatch(); viewHome(); }}); }; }

/* ============================== TV ============================== */
function viewTV(){ var cls=qs('tv'); if(!cls){ askBox({title:'📺 교실 TV', msg:'반 코드를 입력하세요', input:'text', ph:'1-3', noCancel:true, cb:function(v){ history.replaceState(null,'','?tv='+encodeURIComponent(v)); viewTV(); }}); return; }
  var last=0;
  var tvRoom=null; if(LOCAL.tvTick) clearInterval(LOCAL.tvTick); LOCAL.tvTick=setInterval(function(){ if(tvRoom) tvRender(tvRoom); },20000);
  S.watchRoom(cls,function(room){ tvRoom=room; tvRender(room); });
  function tvRender(room){ var teams=Object.keys(room.teams).map(function(k){return room.teams[k];}).filter(function(t){return !t.solo;}).sort(function(a,b){return (+a.id||0)-(+b.id||0);});
    var icons=[]; teams.forEach(function(t){ if(t.status!=='done') (t.deathLog||[]).forEach(function(d){ icons.push(d.obj); }); });
    var kg=icons.length*7, rows=[], k=0, w=2*Math.ceil(Math.sqrt(icons.length||1))-1; while(k<icons.length){ rows.push(icons.slice(k,k+w)); k+=w; if(w>1) w-=2; } var hillH=Math.min(330,30+rows.length*44);
    var now=Date.now(), allTeamsDone=teams.length && teams.every(function(t){return t.status==='done';});
    var pending=[]; teams.forEach(function(t){ (t.seats||[]).forEach(function(s){ var nm=((t.players||{})[s]||{}).name||s; if(!(t.refl||{})[s]) pending.push(nm+' (다짐)'); var bl=(t.blive||{})[s]; if(bl && now-bl<180000) pending.push(nm+' (보너스 중)'); }); });
    var allDone=allTeamsDone && !pending.length;
    $app.innerHTML='<div class="tvwrap">'+TAPE+'<div class="tvhead"><div><div class="k">TAG: 버려지기 전에 · 교실 상황판</div><h1>우리 반 쓰레기산 · '+esc(cls)+'</h1></div><div class="ju" style="font-size:20px">탈출 '+teams.filter(function(t){return t.status==='done';}).length+' / '+teams.length+' 모둠</div></div>'
     +'<div class="tvgrid"><div class="lbl mountain"><div class="kg">'+kg+'<small>kg</small></div><div class="ju muted" style="position:absolute;left:24px;top:96px;font-size:14px">물건이 반송될 때마다 산이 높아진다 · 모둠이 탈출하면 그 모둠의 쓰레기가 사라진다</div>'
     +'<svg style="position:absolute;left:0;bottom:0;width:100%;height:'+hillH+'px" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-2 102 Q20 70 38 30 Q50 -2 62 30 Q80 70 102 102Z" fill="#c99a5d" stroke="#2b1d12" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>'
     +'<div class="heap">'+rows.map(function(r){ return '<div>'+r.map(function(o){ return '<span>'+sticker(o,'dead',46)+'</span>'; }).join('')+'</div>'; }).join('')+'</div></div>'
     +'<div class="teams">'+(teams.length?teams.map(function(t){ var st=t.status==='done'?'✨ 탈출':t.status==='final'?'🦾 최종':t.status==='play'?'R'+(t.round+1)+' '+ROUNDS[t.round].name:'대기';
        var objs=t.status==='lobby'?'':t.seats.map(function(s){ return objsOfSeat(t,s,t.round).map(function(o){return sticker(o,t.status==='done'?'happy':'normal',38);}).join(''); }).join('');
        return '<div class="lbl tcard '+(t.status==='done'?'done':'')+'"><h3><span>'+esc(t.id)+'모둠</span><span style="font-size:16px">'+st+'</span></h3><div class="objs">'+(objs||'…')+'</div><div class="ju muted" style="font-size:13px">'+SEATS.filter(function(s){return t.players[s];}).map(function(s){return s+' '+esc(t.players[s].name);}).join(' · ')+'</div><div class="ju" style="font-size:13px;margin-top:4px">반송 '+(t.deaths||0)+'회</div></div>'; }).join(''):'<div class="lbl pad ju">아직 입장한 모둠이 없어요</div>')+'</div></div>'
     +(function(){ var lb=roomBonus(room).slice(0,5); return lb.length?'<div class="lbl board"><h3>🏆 보너스 슛 TOP 5</h3>'+lb.map(function(x,i){ return '<div class="brow"><b>'+['🥇','🥈','🥉','4','5'][i]+'</b><span>'+esc(x.name)+' <small>'+esc(x.team)+'</small></span><em>'+x.score+'점</em></div>'; }).join('')+'</div>':''; })()
     +'<div class="lbl ticker">'+(room.events||[]).slice(-4).reverse().map(function(e){ return '<div>'+esc(e.text)+'</div>'; }).join('')+'</div></div>'
     +(allDone?'<div class="classend">'+TAPE+'<div class="letter" style="font-size:130px">LOOP</div><h1 style="margin-top:10px;font-size:46px">우리 반 쓰레기산 0kg</h1><p class="ju" style="font-size:20px;margin-top:10px">사진작가가 다시 찍은 사진: 쓰레기 더미가 있던 자리에 다시 태어난 물건들</p><div class="cast">'+sticker('pet','happy',90)+sticker('shirt','happy',100)+sticker('chair','happy',94)+sticker('apple','happy',88)+'</div>'+(function(){ var lb=roomBonus(room).slice(0,5); return lb.length?'<div class="lbl board endboard"><h3>🏆 보너스 슛 최종 TOP 5</h3>'+lb.map(function(x,i){ return '<div class="brow"><b>'+['🥇','🥈','🥉','4','5'][i]+'</b><span>'+esc(x.name)+' <small>'+esc(x.team)+'</small></span><em>'+x.score+'점</em></div>'; }).join('')+'</div>':''; })()+'</div>'
     :(allTeamsDone?'<div class="lbl waitend">✨ 모든 모둠 탈출 완료! 마지막 장면은 모두가 다짐을 보내고 보너스 게임을 마치면 열려요. <small>남은 친구: '+pending.slice(0,12).map(esc).join(', ')+(pending.length>12?' 외 '+(pending.length-12)+'명':'')+'</small></div>':''));
    var newest=(room.events||[]).length?room.events[room.events.length-1].ts:0; if(newest>last){ if(last) tone([330,440],.08); last=newest; } } }

/* ============================== 교사 ============================== */
function stepLabel(id){ var o=id.split('-')[0]; var all={}; Object.keys(SCN).forEach(function(ob){ SCN[ob].forEach(function(sc,r){ sc.steps.forEach(function(st){ if(st.id) all[st.id]='R'+(r+1)+' '+sc.place+' · '+({lens:'돋보기',pipes:'파이프',route:'지도 경로',scale:'저울',trade:'물물교환',flash:'손전등',lights:'멀티탭',slide:'냉장고 슬라이드',scratch:'문지르기',pieces:'조각 맞추기',disasm:'분해',word:'영문 자물쇠',num:'숫자 자물쇠',order:'순서',choice:'선택',multi:'고르기',gate:'기억'}[st.type]||st.type); }); }); }); return (OBJ[o]?OBJ[o].emoji+' ':'')+(all[id]||id); }
function viewTeacher(){ var ok=false; try{ ok=sessionStorage.getItem('tag_t')==='1'; }catch(e){}
  if(!ok){ askBox({title:'🔒 교사 대시보드', msg:'교사 비밀번호를 입력하세요', input:'password', noCancel:true, check:function(v){ return v===CONFIG.teacherPin?'':'비밀번호가 틀렸어요'; }, cb:function(){ try{ sessionStorage.setItem('tag_t','1'); }catch(e){} LOCAL.tOk=true; viewTeacher(); }}); if(!LOCAL.tOk) return; }
  var cls=qs('teacher'); if(!cls){ askBox({title:'반 코드', input:'text', ph:'1-3', noCancel:true, cb:function(v){ history.replaceState(null,'','?teacher='+encodeURIComponent(v)); viewTeacher(); }}); return; }
  LOCAL.dashCls=cls; LOCAL.dashTab=LOCAL.dashTab||'live'; stopWatch();
  LOCAL.dashFn=function(all){ LOCAL.allRooms=all; if(LOCAL.dashTab!=='live'){ dashStale(); return; } var room=all[cls]||{teams:{},events:[]}; var teams=Object.keys(room.teams).map(function(k){return room.teams[k];}).sort(function(a,b){ return (a.solo?1:0)-(b.solo?1:0) || ((+a.id||0)-(+b.id||0)); });
    var mist={}, memos=[];
    teams.forEach(function(t){ Object.keys(t.stats||{}).forEach(function(s){ var m=t.stats[s].mist||{}; Object.keys(m).forEach(function(k){ mist[k]=(mist[k]||0)+m[k]; }); });
      Object.keys(t.memos||{}).forEach(function(k){ memos.push(t.id+'모둠 · '+OBJ[k.split('_')[0]].emoji+' R'+(+k.split('_')[1]+1)+' · '+t.memos[k].from+': '+t.memos[k].text); }); });
    var refls=[]; teams.forEach(function(t){ Object.keys(t.refl||{}).forEach(function(s){ var r=t.refl[s]; refls.push({team:t.solo?'개인':t.id+'모둠', name:r.name||((t.players[s]||{}).name)||s, learn:r.learn, realize:r.realize, act:r.act, at:r.at}); }); });
    LOCAL.refls=refls;
    var done=teams.filter(function(t){return t.status==='done';}), deaths=teams.reduce(function(a,t){return a+(t.deaths||0);},0);
    $app.innerHTML='<div class="wrap wide-wrap">'+TAPE+'<div class="hud" style="display:flex;align-items:center"><h2>👩‍🏫 교사 대시보드 · '+esc(cls)+'</h2><span class="k" style="margin-left:auto">'+(S.mode==='local'?'로컬 테스트 모드':'Firebase 실시간')+' · TV 화면: ?tv='+esc(cls)+'</span></div>'+dashTabs(cls)
     +'<div class="kpis"><div class="lbl">참여 모둠/개인<b>'+teams.length+'</b></div><div class="lbl">탈출<b>'+done.length+'</b></div><div class="lbl">총 반송(죽음)<b>'+deaths+'</b></div><div class="lbl">인수인계 메모<b>'+memos.length+'</b></div><div class="lbl">다짐 제출<b>'+refls.length+'</b></div></div>'
     +'<div class="lbl tblwrap"><table><thead><tr><th>모둠</th><th>인원 → 물건</th><th>상태</th><th>자리별 (지금 맡은 물건 · 완료)</th><th>반송</th><th>오답/힌트</th><th>시간</th><th>조작</th></tr></thead><tbody>'
     +(teams.length?teams.map(function(t){ var r=t.round||0, tm=t.start?fmt(((t.end||Date.now())-t.start)/1000):'-', w=0, h=0; Object.keys(t.stats||{}).forEach(function(s){ w+=t.stats[s].wrong; h+=t.stats[s].hints; });
        var seatCells=SEATS.filter(function(s){return t.players[s];}).map(function(s){ var os=t.status==='play'?objsOfSeat(t,s,r):[]; var d=os.length&&os.every(function(o){return (t.prog[pkey(o,r)]||{}).done;}); return s+' '+esc(t.players[s].name)+' '+os.map(function(o){return OBJ[o].emoji;}).join('')+(d?' ✔':''); }).join('<br>');
        var st=t.status==='play'?'R'+(r+1)+' '+ROUNDS[r].name:t.status==='final'?'최종 LOOP':t.status==='done'?'✨ 탈출':'대기';
        return '<tr><td>'+esc(t.solo?('개인 '+t.players.A.name):t.id)+'</td><td>'+(t.solo?1:(t.n||Object.keys(t.players).length))+'명 → '+(t.objs||[]).map(function(o){return OBJ[o].emoji;}).join('')+'</td><td>'+st+'</td><td class="l">'+seatCells+'</td><td>'+(t.deaths||0)+'</td><td>'+w+' / '+h+'</td><td>'+tm+'</td>'
         +'<td>'+(t.status==='lobby'?'<button class="small" data-act="start" data-id="'+esc(t.id)+'">출발</button> ':'')+(t.status==='play'?'<button class="small alt" data-act="skip" data-id="'+esc(t.id)+'">다음 라운드</button> ':'')+'<button class="small red" data-act="del" data-id="'+esc(t.id)+'">삭제</button></td></tr>'; }).join(''):'<tr><td colspan="8" class="muted" style="padding:30px">아직 입장한 모둠이 없어요. 학생들에게 반 코드 <b>'+esc(cls)+'</b>를 알려 주세요.</td></tr>')
     +'</tbody></table></div>'
     +'<div class="row mt2" style="align-items:flex-start"><div class="lbl pad"><h3>❌ 많이 틀린 퍼즐</h3><div class="mt" style="font-size:14px;line-height:1.8">'+(Object.keys(mist).sort(function(a,b){return mist[b]-mist[a];}).slice(0,8).map(function(k){ return '<div>'+esc(stepLabel(k))+' — <b>'+mist[k]+'</b>회</div>'; }).join('')||'<span class="muted">아직 없음</span>')+'</div></div>'
     +'<div class="lbl pad"><h3>📝 인수인계 메모</h3><div class="mt" style="font-size:13px;line-height:1.7;max-height:260px;overflow:auto">'+(memos.map(function(m){return '<div>'+esc(m)+'</div>';}).join('')||'<span class="muted">아직 없음</span>')+'</div></div></div>'
     +'<div class="lbl pad mt2"><div style="display:flex;align-items:center;gap:10px"><h3>✊ 학생 다짐 (알게 된 점 · 깨달은 점 · 실천할 점)</h3><button class="small alt" id="bReflCsv" style="margin-left:auto">⬇ CSV 내려받기</button></div>'
     +(refls.length?'<div class="tblwrap mt"><table class="refltbl"><thead><tr><th>모둠</th><th>이름</th><th>📘 알게 된 점</th><th>💡 깨달은 점</th><th>✊ 실천할 점</th></tr></thead><tbody>'+refls.map(function(r){ return '<tr><td>'+esc(r.team)+'</td><td>'+esc(r.name)+'</td><td class="l">'+esc(r.learn)+'</td><td class="l">'+esc(r.realize)+'</td><td class="l">'+esc(r.act)+'</td></tr>'; }).join('')+'</tbody></table></div>':'<p class="muted mt">탈출한 학생이 다짐을 보내면 여기에 모여요.</p>')+'</div>'
     +'<div class="foot"><span class="ju" style="font-size:12px">인원이 2~4명이면 물건 수가 자동으로 2~4개 (2명: 🥤👕 · 3명: 🥤👕🪑 · 4명: 🥤👕🪑🍎)</span><button class="small red" id="bClear">이 반 기록 전체 삭제</button></div></div>';
    qa('[data-act]').forEach(function(b){ b.onclick=function(){ var id=b.dataset.id, a=b.dataset.act;
      if(a==='start') S.updateTeam(cls,id,startTeam).then(function(t){ flushEv(cls,t); });
      if(a==='del') askBox({title:id+' 기록을 삭제할까요?', ok:'삭제', cb:function(){ S.updateTeam(cls,id,function(){ return null; }); }});
      if(a==='skip') askBox({title:'현재 라운드를 넘길까요?', msg:'모든 물건을 완료 처리해요', ok:'넘기기', cb:function(){ S.updateTeam(cls,id,function(t){ if(!t||t.status!=='play') return undefined; var r=t.round; t.objs.forEach(function(o){ t.prog[pkey(o,r)]={step:99,done:true}; if(r<3&&!t.memos[pkey(o,r)]) t.memos[pkey(o,r)]={from:'선생님',text:'(선생님이 라운드를 넘겼어요)'}; }); return tryAdvance(t); }).then(function(t){ flushEv(cls,t); }); }}); }; });
    $('bReflCsv').onclick=function(){ var rows=[['반','모둠','이름','알게 된 점','깨달은 점','실천할 점','제출 시각']].concat((LOCAL.refls||[]).map(function(r){ return [cls,r.team,r.name,r.learn,r.realize,r.act,r.at?new Date(r.at).toLocaleString('ko-KR'):'']; }));
      var csv='\ufeff'+rows.map(function(r){ return r.map(function(x){ return '"'+String(x==null?'':x).replace(/"/g,'""')+'"'; }).join(','); }).join('\r\n');
      var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='TAG_다짐_'+cls+'.csv'; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); },500); };
    $('bClear').onclick=function(){ askBox({title:cls+' 반의 기록을 모두 삭제할까요?', ok:'전체 삭제', cb:function(){ S.clearRoom(cls); }}); }; bindDashTabs(); };
  unsub=S.watchAll(LOCAL.dashFn); }

