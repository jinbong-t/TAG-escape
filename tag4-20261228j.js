/* ============================== TV ============================== */
function tvPick(){ var last=''; try{ last=localStorage.getItem('tag_tvcls')||localStorage.getItem('tag_tcls')||''; }catch(e){} var g0=+(normCls(last).split('-')[0])||1, c0=+(normCls(last).split('-')[1])||1;
  $app.innerHTML='<div class="wrap">'+TAPE+'<div class="lbl pad center pop"><div class="k">교실 상황판</div><h2>📺 어느 반을 띄울까요?</h2><div class="clsrow mt"><select id="tvG">'+GRADES.map(function(x){ return '<option value="'+x+'"'+(x===g0?' selected':'')+'>'+x+'학년</option>'; }).join('')+'</select><select id="tvC">'+Array.from({length:CLASS_MAX},function(_,i){ return i+1; }).map(function(x){ return '<option value="'+x+'"'+(x===c0?' selected':'')+'>'+x+'반</option>'; }).join('')+'</select></div><button class="wide mt" id="tvGo">📺 이 반 띄우기</button></div></div>';
  $('tvGo').onclick=function(){ var c=$('tvG').value+'-'+$('tvC').value; try{ localStorage.setItem('tag_tvcls',c); }catch(e){} history.replaceState(null,'','?tv='+encodeURIComponent(c)); viewTV(); }; }
function viewTV(){ var cls=qs('tv'); if(cls) cls=normCls(cls); if(!cls){ return tvPick(); askBox({title:'📺 교실 TV', msg:'반 코드를 입력하세요', input:'text', ph:'1-3', noCancel:true, cb:function(v){ history.replaceState(null,'','?tv='+encodeURIComponent(normCls(v))); viewTV(); }}); return; }
  var last=0;
  var tvRoom=null; if(LOCAL.tvTick) clearInterval(LOCAL.tvTick); LOCAL.tvTick=setInterval(function(){ if(tvRoom) tvRender(tvRoom); },20000);
  S.watchRoom(cls,function(room){ tvRoom=room; tvRender(room); });
  function tvRender(room){ var teams=Object.keys(room.teams).map(function(k){return room.teams[k];}).filter(function(t){return !t.solo;}).sort(function(a,b){return (+a.id||0)-(+b.id||0);});
    var icons=[]; teams.forEach(function(t){ if(t.status!=='done') (t.deathLog||[]).forEach(function(d){ icons.push(d.obj); }); });
    var kg=icons.length*7, rows=[], k=0, w=2*Math.ceil(Math.sqrt(icons.length||1))-1; while(k<icons.length){ rows.push(icons.slice(k,k+w)); k+=w; if(w>1) w-=2; } var hillH=Math.min(330,30+rows.length*44);
    var now=Date.now(), allTeamsDone=teams.length && teams.every(function(t){return t.status==='done';});
    var pending=[]; teams.forEach(function(t){ presentSeats(t).forEach(function(s){ var nm=((t.players||{})[s]||{}).name||s; if(!(t.refl||{})[s]) pending.push(nm+' (다짐)'); var bl=(t.blive||{})[s]; if(bl && now-bl<180000) pending.push(nm+' (보너스 중)'); }); });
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
  var cls=qs('teacher'); if(cls) cls=cls.trim(); if(!cls){ try{ cls=localStorage.getItem('tag_tcls')||''; }catch(e){} cls=normCls(cls); if(!/^\d-\d{1,2}$/.test(cls)) cls='1-1'; if(!LOCAL.dashTab) LOCAL.dashTab='all'; history.replaceState(null,'','?teacher='+encodeURIComponent(cls)); }
  try{ localStorage.setItem('tag_tcls',cls); }catch(e){}
  LOCAL.dashCls=cls; LOCAL.dashTab=LOCAL.dashTab||'live'; stopWatch();
  LOCAL.dashFn=function(all){ LOCAL.allRooms=all; if(LOCAL.dashTab!=='live' && !document.querySelector('.dtabs')){ renderDash(); return; } if(LOCAL.dashTab==='find'){ findRender(); return; } if(LOCAL.dashTab!=='live'){ dashStale(); return; } var room=all[cls]||{teams:{},events:[]}; var teams=Object.keys(room.teams).map(function(k){return room.teams[k];}).sort(function(a,b){ return (a.solo?1:0)-(b.solo?1:0) || ((+a.id||0)-(+b.id||0)); });
    var mist={}, memos=[];
    teams.forEach(function(t){ Object.keys(t.stats||{}).forEach(function(s){ var m=t.stats[s].mist||{}; Object.keys(m).forEach(function(k){ mist[k]=(mist[k]||0)+m[k]; }); });
      Object.keys(t.memos||{}).forEach(function(k){ memos.push(t.id+'모둠 · '+OBJ[k.split('_')[0]].emoji+' R'+(+k.split('_')[1]+1)+' · '+t.memos[k].from+': '+t.memos[k].text); }); });
    var refls=[]; teams.forEach(function(t){ Object.keys(t.refl||{}).forEach(function(s){ var r=t.refl[s]; refls.push({team:t.solo?'개인':t.id+'모둠', name:r.name||((t.players[s]||{}).name)||s, learn:r.learn, realize:r.realize, act:r.act, at:r.at}); }); });
    LOCAL.refls=refls;
    var done=teams.filter(function(t){return t.status==='done';}), deaths=teams.reduce(function(a,t){return a+(t.deaths||0);},0);
    $app.innerHTML='<div class="wrap wide-wrap">'+TAPE+dashHead(cls)+dashTabs(cls)
     +'<div class="kpis"><div class="lbl">참여 모둠/개인<b>'+teams.length+'</b></div><div class="lbl">탈출<b>'+done.length+'</b></div><div class="lbl">총 반송(죽음)<b>'+deaths+'</b></div><div class="lbl">인수인계 메모<b>'+memos.length+'</b></div><div class="lbl">다짐 제출<b>'+refls.length+'</b></div></div>'
     +(function(){ var lob=teams.filter(function(t){ return !t.solo&&t.status==='lobby'&&Object.keys(t.players||{}).length>=2; }); return lob.length?'<div class="row" style="justify-content:flex-end;margin:8px 0"><button id="bStartAll">🚚 대기 중인 모둠 모두 출발 ('+lob.map(function(t){ return t.id+'모둠 '+Object.keys(t.players).length+'명'; }).join(', ')+')</button></div>':''; })()
     +'<div class="lbl tblwrap"><table><thead><tr><th>모둠</th><th>인원 → 물건</th><th>상태</th><th>자리별 (지금 맡은 물건 · 완료)</th><th>반송</th><th>오답/힌트</th><th>시간</th><th>조작</th></tr></thead><tbody>'
     +(teams.length?teams.map(function(t){ var r=t.round||0, tm=t.start?fmt(((t.end||Date.now())-t.start)/1000):'-', w=0, h=0; Object.keys(t.stats||{}).forEach(function(s){ w+=t.stats[s].wrong; h+=t.stats[s].hints; });
        var now2=Date.now(), aw=t.away||{};
        var seatCells=SEATS.filter(function(s){return t.players[s];}).map(function(s){ var os=t.status==='play'?objsOfSeat(t,s,r):[]; var d=os.length&&os.every(function(o){return (t.prog[pkey(o,r)]||{}).done;});
          var ls=Math.max(((t.ping||{})[s])||0, ((t.log||{})[s]||[]).reduce(function(a,e){ return Math.max(a,e.at||0); },0)), ago=ls?Math.round((now2-ls)/1000):-1;
          var dot=t.solo||t.status==='done'?'':(ago<0?'⚪':ago<90?'🟢':ago<300?'🟡':'🔴'), agoTx=ago<0?'':(ago<60?'방금':Math.floor(ago/60)+'분 전');
          var btn='';
          if(!t.solo && t.status==='lobby') btn=' <button class="mini-btn" data-act="kick" data-id="'+esc(t.id)+'" data-seat="'+s+'">비우기</button>';
          if(!t.solo && (t.status==='play'||t.status==='final')) btn=aw[s]!=null?' <button class="mini-btn" data-act="back" data-id="'+esc(t.id)+'" data-seat="'+s+'">되돌리기</button>':(presentSeats(t).length>1?' <button class="mini-btn warn" data-act="away" data-id="'+esc(t.id)+'" data-seat="'+s+'" data-name="'+esc(t.players[s].name)+'">빼기</button>':'');
          if(!t.solo && t.status!=='done') btn+=' <button class="mini-btn" data-act="move" data-id="'+esc(t.id)+'" data-seat="'+s+'" data-name="'+esc(t.players[s].name)+'">옮기기</button>';
          return '<div class="seatline'+(aw[s]!=null?' away':'')+'">'+dot+' <b>'+s+'</b> '+esc(t.players[s].name)+' '+(aw[s]!=null?'<span class="muted">⏸ 빠짐 → '+esc(coverOf(t,s)||'-')+'가 대신</span>':os.map(function(o){return OBJ[o].emoji;}).join('')+(d?' ✔':''))+(agoTx&&aw[s]==null?' <small class="muted">'+agoTx+'</small>':'')+btn+'</div>'; }).join('');
        var st=t.status==='play'?'R'+(r+1)+' '+ROUNDS[r].name:t.status==='final'?'최종 LOOP':t.status==='done'?'✨ 탈출':'대기';
        return '<tr><td>'+esc(t.solo?('개인 '+t.players.A.name):t.id)+'</td><td>'+(t.solo?1:(t.n||Object.keys(t.players).length))+'명 → '+(t.objs||[]).map(function(o){return OBJ[o].emoji;}).join('')+'</td><td>'+st+'</td><td class="l">'+seatCells+'</td><td>'+(t.deaths||0)+'</td><td>'+w+' / '+h+'</td><td>'+tm+'</td>'
         +'<td>'+(t.status==='lobby'?'<button class="small" data-act="start" data-id="'+esc(t.id)+'">출발</button> ':'')+(t.status==='play'?'<button class="small alt" data-act="skip" data-id="'+esc(t.id)+'">다음 라운드</button> ':'')+'<button class="small red" data-act="del" data-id="'+esc(t.id)+'">삭제</button></td></tr>'; }).join(''):'<tr><td colspan="8" class="muted" style="padding:30px">아직 입장한 모둠이 없어요. 학생들에게 반 코드 <b>'+esc(cls)+'</b>를 알려 주세요.</td></tr>')
     +'</tbody></table></div>'
     +'<div class="row mt2" style="align-items:flex-start"><div class="lbl pad"><h3>❌ 많이 틀린 퍼즐</h3><div class="mt" style="font-size:14px;line-height:1.8">'+(Object.keys(mist).sort(function(a,b){return mist[b]-mist[a];}).slice(0,8).map(function(k){ return '<div>'+esc(stepLabel(k))+' — <b>'+mist[k]+'</b>회</div>'; }).join('')||'<span class="muted">아직 없음</span>')+'</div></div>'
     +'<div class="lbl pad"><h3>📝 인수인계 메모</h3><div class="mt" style="font-size:13px;line-height:1.7;max-height:260px;overflow:auto">'+(memos.map(function(m){return '<div>'+esc(m)+'</div>';}).join('')||'<span class="muted">아직 없음</span>')+'</div></div></div>'
     +'<div class="lbl pad mt2"><div style="display:flex;align-items:center;gap:10px"><h3>✊ 학생 다짐 (알게 된 점 · 깨달은 점 · 실천할 점)</h3><button class="small alt" id="bReflCsv" style="margin-left:auto">⬇ CSV 내려받기</button></div>'
     +(refls.length?'<div class="tblwrap mt"><table class="refltbl"><thead><tr><th>모둠</th><th>이름</th><th>📘 알게 된 점</th><th>💡 깨달은 점</th><th>✊ 실천할 점</th></tr></thead><tbody>'+refls.map(function(r){ return '<tr><td>'+esc(r.team)+'</td><td>'+esc(r.name)+'</td><td class="l">'+esc(r.learn)+'</td><td class="l">'+esc(r.realize)+'</td><td class="l">'+esc(r.act)+'</td></tr>'; }).join('')+'</tbody></table></div>':'<p class="muted mt">탈출한 학생이 다짐을 보내면 여기에 모여요.</p>')+'</div>'
     +'<div class="foot"><span class="ju" style="font-size:12px">인원이 2~4명이면 물건 수가 자동으로 2~4개 (2명: 🥤👕 · 3명: 🥤👕🪑 · 4명: 🥤👕🪑🍎)<br>🟢 방금 활동 · 🟡 2분 넘게 조용 · 🔴 5분 넘게 응답 없음 → 대기 중이면 [비우기], 진행 중이면 [빼기]로 옆 친구가 대신 맡게 해요</span><button class="small red" id="bClear">이 반 기록 전체 삭제</button></div></div>';
    qa('[data-act]').forEach(function(b){ b.onclick=function(){ var id=b.dataset.id, a=b.dataset.act;
      if(a==='start'){ var tm=((LOCAL.allRooms||{})[cls]||{teams:{}}).teams[id]||{players:{}}, nn=Object.keys(tm.players||{}).length; if(nn<1) return toast('아직 앉은 학생이 없어요'); askBox({title:id+'모둠 출발할까요?', msg:'앉은 학생 <b>'+nn+'명</b> → 물건 '+((OBJ_BY_N[nn]||[]).length||nn)+'개로 시작해요.'+(nn===1?'<br><b>1명이라 혼자 하기로 진행돼요.</b>':'')+'<br><small class="muted">출발하면 그 모둠에는 더 들어올 수 없어요.</small>', ok:'🚚 출발', cb:function(){ S.updateTeam(cls,id,startTeam).then(function(t){ flushEv(cls,t); }); }}); }
      var seat=b.dataset.seat;
      if(a==='kick') askBox({title:id+'모둠 '+seat+' 자리를 비울까요?', msg:'화면이 멈췄거나 잘못 앉은 자리를 비워요.<br>그 학생은 다시 자리를 누르면 돼요.', ok:'비우기', cb:function(){ S.updateTeam(cls,id,function(t){ if(!t||t.status!=='lobby') return undefined; delete t.players[seat]; return t; }); }});
      if(a==='away') askBox({title:id+'모둠 '+seat+' '+(b.dataset.name||'')+' 빼기', msg:'접속이 끊기거나 들어오지 못한 학생을 빼요.<br>그 자리의 물건은 <b>옆 자리 친구가 대신</b> 맡아서 모둠이 계속 진행할 수 있어요.<br><small class="muted">기록은 그대로 남고, [되돌리기]로 다시 넣을 수 있어요.</small>', ok:'빼고 계속 진행', cb:function(){ S.updateTeam(cls,id,function(t){ if(!t||(t.status!=='play'&&t.status!=='final')) return undefined; t.away=t.away||{}; t.away[seat]=t.status==='final'?3:(t.round||0); if(presentSeats(t).length<1){ delete t.away[seat]; return undefined; } t._ev={text:'🤝 '+t.id+'모둠 '+seat+' 자리의 물건을 옆 친구가 대신 맡아요', kind:'round'}; return t; }).then(function(t){ flushEv(cls,t); }); }});
      if(a==='back') S.updateTeam(cls,id,function(t){ if(!t||!t.away) return undefined; delete t.away[seat]; return t; });
      if(a==='move') moveBox(cls,id,seat,b.dataset.name||'');
      if(a==='del') askBox({title:id+' 기록을 삭제할까요?', ok:'삭제', cb:function(){ S.updateTeam(cls,id,function(){ return null; }); }});
      if(a==='skip') askBox({title:'현재 라운드를 넘길까요?', msg:'모든 물건을 완료 처리해요', ok:'넘기기', cb:function(){ S.updateTeam(cls,id,function(t){ if(!t||t.status!=='play') return undefined; var r=t.round; t.objs.forEach(function(o){ t.prog[pkey(o,r)]={step:99,done:true}; if(r<3&&!t.memos[pkey(o,r)]) t.memos[pkey(o,r)]={from:'선생님',text:'(선생님이 라운드를 넘겼어요)'}; }); return tryAdvance(t); }).then(function(t){ flushEv(cls,t); }); }}); }; });
    if($('bStartAll')) $('bStartAll').onclick=function(){ var lob=teams.filter(function(t){ return !t.solo&&t.status==='lobby'&&Object.keys(t.players||{}).length>=2; }); askBox({title:'대기 중인 모둠 '+lob.length+'개를 모두 출발할까요?', msg:lob.map(function(t){ return '<b>'+esc(t.id)+'모둠</b> '+SEATS.filter(function(x){return t.players[x];}).map(function(x){ return x+' '+esc(t.players[x].name); }).join(', '); }).join('<br>')+'<br><small class="muted">2명 이상 앉은 모둠만 출발해요. 1명인 모둠은 따로 확인하세요.</small>', ok:'🚚 모두 출발', cb:function(){ lob.forEach(function(t){ S.updateTeam(cls,t.id,startTeam).then(function(x){ flushEv(cls,x); }); }); }}); };
    $('bReflCsv').onclick=function(){ var rows=[['반','모둠','이름','알게 된 점','깨달은 점','실천할 점','제출 시각']].concat((LOCAL.refls||[]).map(function(r){ return [cls,r.team,r.name,r.learn,r.realize,r.act,r.at?new Date(r.at).toLocaleString('ko-KR'):'']; }));
      var csv='\ufeff'+rows.map(function(r){ return r.map(function(x){ return '"'+String(x==null?'':x).replace(/"/g,'""')+'"'; }).join(','); }).join('\r\n');
      var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='TAG_다짐_'+cls+'.csv'; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); },500); };
    $('bClear').onclick=function(){ askBox({title:cls+' 반의 기록을 모두 삭제할까요?', ok:'전체 삭제', cb:function(){ S.clearRoom(cls); }}); }; bindDashTabs(); };
  unsub=S.watchAll(LOCAL.dashFn); }

/* ---------- 교사 대시보드: 탭 · 전체 반 · 개인별 평가 기록 ---------- */
function dashTabs(cls){ var tb=LOCAL.dashTab||'live';
  return '<div class="dtabs">'+[['live','📊 '+esc(cls)+' 반 현황'],['all','🏫 전체 반'],['eval','🧑‍🎓 개인별 평가 기록'],['find','🔎 학생 찾기'],['help','📖 사용법']].map(function(x){ return '<button class="'+(tb===x[0]?'sel':'alt')+'" data-tab="'+x[0]+'">'+x[1]+'</button>'; }).join('')+'<button class="small" id="dStale" style="display:none">🔄 새 기록 반영</button></div>'; }

/* 교사 대시보드 머리: 반을 드롭다운으로 바꾼다 */
function dashHead(cls){ var have=Object.keys(LOCAL.allRooms||{}).filter(function(c){ return teamList((LOCAL.allRooms||{})[c]).length; }).sort(), g=+(normCls(cls).split('-')[0])||1, c=+(normCls(cls).split('-')[1])||1;
  return '<div class="hud dhead"><h2>👩‍🏫 교사 대시보드</h2><div class="clspick"><select id="dG">'+GRADES.map(function(x){ return '<option value="'+x+'"'+(x===g?' selected':'')+'>'+x+'학년</option>'; }).join('')+'</select><select id="dC">'+Array.from({length:CLASS_MAX},function(_,i){ return i+1; }).map(function(x){ return '<option value="'+x+'"'+(x===c?' selected':'')+'>'+x+'반</option>'; }).join('')+'</select>'
   +(have.length?'<select id="dHave"><option value="">기록 있는 반 바로가기…</option>'+have.map(function(x){ return '<option value="'+esc(x)+'"'+(x===cls?' selected':'')+'>'+esc(x)+(/^\d-\d{1,2}$/.test(x)?'':' (잘못 입력)')+'</option>'; }).join('')+'</select>':'')+'</div>'
   +'<span class="k" style="margin-left:auto">'+(S.mode==='local'?'로컬 테스트 모드':'Firebase 실시간')+' · TV 화면: ?tv='+esc(cls)+'</span></div>'; }
function goDashCls(c){ if(!c||c===LOCAL.dashCls) return; history.replaceState(null,'','?teacher='+encodeURIComponent(c)); try{ localStorage.setItem('tag_tcls',c); }catch(e){} LOCAL.dashCls=c; if(LOCAL.dashTab==='all'||LOCAL.dashTab==='help'||LOCAL.dashTab==='find') LOCAL.dashTab='live'; LOCAL.evalScope=c; viewTeacher(); }
function bindDashHead(){ var g=$('dG'), c=$('dC'), h=$('dHave'); if(g) g.onchange=c.onchange=function(){ goDashCls(g.value+'-'+c.value); }; if(h) h.onchange=function(){ goDashCls(h.value); }; }
function bindDashTabs(){ bindDashHead(); qa('.dtabs [data-tab]').forEach(function(b){ b.onclick=function(){ LOCAL.dashTab=b.dataset.tab; renderDash(); }; }); if($('dStale')) $('dStale').onclick=function(){ renderDash(); }; }
function dashStale(){ var b=$('dStale'); if(b && document.activeElement && /TEXTAREA|INPUT|SELECT/.test(document.activeElement.tagName)){ b.style.display=''; return; } if(b){ b.style.display=''; } }
function renderDash(){ var tb=LOCAL.dashTab||'live'; if(tb==='live') return LOCAL.dashFn(LOCAL.allRooms||{}); if(tb==='all') return viewAllRooms(); if(tb==='help') return viewHelp(); if(tb==='find') return viewFind(); viewEval(); }


/* 교사: 잘못 들어간 학생을 다른 학년·반·모둠으로 옮기기 (도착 모둠은 '대기' 상태여야 함) */
function moveBox(cls,id,seat,name){ var d=document.createElement('div'); d.className='modal askm'; var nc=normCls(cls), g0=+(nc.split('-')[0])||1, c0=+(nc.split('-')[1])||1;
  d.innerHTML='<div class="lbl box pad"><h3 style="font-size:21px">📦 '+esc(name)+' 옮기기</h3><p class="muted mt" style="font-size:14px;line-height:1.6">지금: '+esc(cls)+' · '+esc(id)+'모둠 · '+esc(seat)+' 자리</p>'
   +'<label class="mt">옮길 곳</label><div class="clsrow" style="grid-template-columns:1fr 1fr 1fr"><select id="mvG">'+GRADES.map(function(g){ return '<option value="'+g+'"'+(g===g0?' selected':'')+'>'+g+'학년</option>'; }).join('')+'</select><select id="mvC">'+Array.from({length:CLASS_MAX},function(_,i){ return i+1; }).map(function(c){ return '<option value="'+c+'"'+(c===c0?' selected':'')+'>'+c+'반</option>'; }).join('')+'</select><select id="mvT">'+Array.from({length:10},function(_,i){ return i+1; }).map(function(t){ return '<option value="'+t+'">'+t+'모둠</option>'; }).join('')+'</select></div>'
   +'<label class="mt">자리</label><select id="mvS"><option value="">빈 자리 아무 곳</option>'+SEATS.map(function(x){ return '<option value="'+x+'">'+x+' 자리</option>'; }).join('')+'</select>'
   +'<p class="muted mt" style="font-size:13px;line-height:1.6">· 옮길 모둠은 아직 <b>출발 전(대기)</b>이어야 해요.<br>· 학생 태블릿은 자동으로 새 모둠으로 넘어가요.<br>· 이미 출발한 모둠에서 옮기면, 남은 물건은 옆 친구가 대신 맡아요.</p>'
   +'<div class="fb" id="mvErr"></div><div class="row mt"><button class="alt" id="mvNo">취소</button><button id="mvOk">옮기기</button></div></div>';
  document.body.appendChild(d); d.querySelector('#mvNo').onclick=function(){ d.remove(); };
  d.querySelector('#mvOk').onclick=function(){ var tc=d.querySelector('#mvG').value+'-'+d.querySelector('#mvC').value, tt=d.querySelector('#mvT').value, want=d.querySelector('#mvS').value, err=d.querySelector('#mvErr'), why='', got=null;
    function fail(m){ err.className='fb show no'; err.textContent='❌ '+m; }
    if(tc===cls && String(tt)===String(id)) return fail('지금과 같은 모둠이에요');
    S.updateTeam(tc,tt,function(x){ x=x||newTeam(tt,tc,false); if(x.status!=='lobby'){ why='그 모둠은 이미 출발했어요. 다른 모둠을 고르거나, 그 모둠에서 [빼기]를 쓰세요.'; return undefined; }
        var free=SEATS.filter(function(k){ return !x.players[k]; }); var sseat=want?(x.players[want]?null:want):free[0]; if(!sseat){ why=want?want+' 자리에 이미 친구가 있어요':'그 모둠에 빈 자리가 없어요'; return undefined; }
        if(SEATS.some(function(k){ return x.players[k]&&x.players[k].name===name; })){ why='그 모둠에 같은 이름이 이미 있어요'; return undefined; }
        x.players[sseat]={name:name}; got=sseat; return x; })
    .then(function(x){ if(!got) return fail(why||'옮기지 못했어요');
        return S.updateTeam(cls,id,function(t){ if(!t||!t.players[seat]) return undefined; t.moved=t.moved||{}; t.moved[seat]={cls:tc, team:String(tt), seat:got, name:name, at:Date.now()};
            if(t.status==='lobby') delete t.players[seat]; else if(t.status==='play'||t.status==='final'){ t.away=t.away||{}; if(t.away[seat]==null) t.away[seat]=t.status==='final'?3:(t.round||0); if(presentSeats(t).length<1) delete t.away[seat]; }
            return t; })
          .then(function(){ d.remove(); toast('📦 '+esc(name)+' → '+esc(tc)+' '+esc(tt)+'모둠 '+got+' 자리로 옮겼어요'); }); }, function(){ fail('연결이 불안정해요. 다시 눌러 주세요'); }); }; }

/* 교사: 학생 이름으로 모든 반에서 찾기 */
function viewFind(){ var q=LOCAL.findQ||'';
  dashShell('<div class="lbl pad mt2"><h3>🔎 학생 이름으로 찾기</h3><p class="muted" style="font-size:13px;margin-top:4px">모든 반·모둠·혼자 하기 기록에서 찾아요. 이름 일부만 써도 돼요. 학생이 잘못 들어간 곳을 찾을 때 쓰세요.</p>'
   +'<input id="findIn" class="mt" placeholder="학생 이름 (예: 민준)" value="'+esc(q)+'" autocomplete="off" style="font-size:20px"><div id="findRes" class="mt"></div></div>');
  var inp=$('findIn'); inp.oninput=function(){ LOCAL.findQ=inp.value; findRender(); }; inp.focus(); try{ inp.setSelectionRange(q.length,q.length); }catch(e){} findRender(); }
function findRender(){ var box=$('findRes'); if(!box) return; var q=(LOCAL.findQ||'').trim().replace(/\s/g,''); var all=LOCAL.allRooms||{}, rows=[], now=Date.now();
  if(!q){ box.innerHTML='<p class="muted">이름을 입력하면 바로 찾아요.</p>'; return; }
  Object.keys(all).sort().forEach(function(cls){ teamList(all[cls]).forEach(function(t){ Object.keys(t.players||{}).forEach(function(s){ var nm=(t.players[s]||{}).name||''; if(nm.replace(/\s/g,'').indexOf(q)<0) return;
      var aw=(t.away||{})[s]!=null, st=t.status==='done'?'✨ 탈출':t.status==='final'?'최종 LOOP':t.status==='play'?'R'+((t.round||0)+1)+' '+ROUNDS[t.round||0].name:'대기';
      var ls=Math.max(((t.ping||{})[s])||0, ((t.log||{})[s]||[]).reduce(function(a,e){ return Math.max(a,e.at||0); },0)), ago=ls?Math.round((now-ls)/1000):-1;
      var dot=t.solo||t.status==='done'?'':(ago<0?'⚪':ago<90?'🟢':ago<300?'🟡':'🔴');
      rows.push({cls:cls, t:t, s:s, nm:nm, html:'<tr><td><b>'+esc(cls)+'</b></td><td>'+(t.solo?'혼자 하기':esc(t.id)+'모둠')+'</td><td>'+(t.solo?'-':esc(s))+'</td><td class="l">'+dot+' <b>'+esc(nm).replace(esc(q),'<mark>'+esc(q)+'</mark>')+'</b>'+(aw?' <small class="muted">(빠짐)</small>':'')+'</td><td>'+st+'</td><td>'+(ago<0?'-':ago<60?'방금':Math.floor(ago/60)+'분 전')+'</td>'
        +'<td><button class="mini-btn" data-fgo="'+esc(cls)+'">이 반 보기</button>'+(!t.solo&&t.status!=='done'?'<button class="mini-btn" data-fmv="'+esc(cls)+'|'+esc(t.id)+'|'+s+'|'+esc(nm)+'">옮기기</button>':'')+'<button class="mini-btn" data-fev="'+esc(cls)+'">평가 기록</button></td></tr>'}); }); }); });
  box.innerHTML=rows.length?'<div class="tblwrap"><table><thead><tr><th>반</th><th>모둠</th><th>자리</th><th>이름</th><th>상태</th><th>최근 활동</th><th></th></tr></thead><tbody>'+rows.map(function(r){ return r.html; }).join('')+'</tbody></table></div><p class="muted mt" style="font-size:12px">'+rows.length+'명 찾음 · 같은 이름이 여러 곳에 있으면 잘못 들어간 기록일 수 있어요</p>':'<p class="muted">"'+esc(q)+'"(이)라는 학생을 찾지 못했어요.</p>';
  box.querySelectorAll('[data-fgo]').forEach(function(b){ b.onclick=function(){ history.replaceState(null,'','?teacher='+encodeURIComponent(b.dataset.fgo)); LOCAL.dashCls=b.dataset.fgo; LOCAL.dashTab='live'; viewTeacher(); }; });
  box.querySelectorAll('[data-fev]').forEach(function(b){ b.onclick=function(){ LOCAL.evalScope=b.dataset.fev; LOCAL.dashTab='eval'; viewEval(); }; });
  box.querySelectorAll('[data-fmv]').forEach(function(b){ b.onclick=function(){ var p=b.dataset.fmv.split('|'); moveBox(p[0],p[1],p[2],p.slice(3).join('|')); }; }); }
function viewHelp(){ var cls=LOCAL.dashCls, base=location.origin+location.pathname;
  function sec(t,b){ return '<div class="lbl pad mt2 helpsec"><h3>'+t+'</h3>'+b+'</div>'; }
  var faq=[
   ['자리(A·B·C·D)를 눌러도 반응이 없어요','학생 화면 위에 <b>빨간 띠(서버에 연결되지 않았어요)</b>나 <b>노란 띠(불러오는 중)</b>가 있는지 봐요. 있으면 <b>🔄 다시 연결하기</b>를 누르게 해요. 여러 명이 동시에 눌러 밀린 경우엔 한 번 더 누르면 돼요.'],
   ['다른 반·모둠에 잘못 들어갔어요','학생 화면의 <b>↩ 반·모둠을 잘못 넣었어요 (다시 접수)</b> 버튼(대기실) 또는 맨 아래 <b>↩ 잘못 들어왔어요</b>(문제 화면)를 누르게 해요. 그 태블릿만 처음으로 돌아가요.'],
   ['화면이 꺼지거나 튕겨 나왔어요','같은 <b>반 코드 · 모둠 번호 · 이름</b>으로 다시 접수하면 원래 자리로 들어가요. 새로고침만 해도 3시간 안이면 하던 곳으로 돌아가요.'],
   ['대기실에서 한 자리가 멈춰 있어요','아래 <b>반 현황</b> 탭에서 그 자리의 <b>[비우기]</b>를 눌러요. 그 학생은 자리를 다시 누르면 돼요.'],
   ['한 명이 못 들어와서 모둠이 못 풀어요','<b>2명 이상 앉았으면 선생님이 먼저 [출발]</b>시켜도 돼요(인원에 맞춰 물건 수가 정해져요). 진행 중에 한 명이 빠졌다면 <b>[빼기]</b>를 눌러요. 그 학생 물건을 옆 자리 친구가 대신 맡고, 마지막 L·O·O·P에서 빠진 자리 글자는 자동으로 눌려요. 돌아오면 <b>[되돌리기]</b>.'],
   ['학생이 다른 학년·반·모둠에 들어갔어요','반 현황에서 그 학생의 <b>[옮기기]</b>를 누르고 학년·반·모둠을 골라요. 학생 태블릿이 자동으로 새 모둠 대기실로 넘어가요. (옮길 모둠은 출발 전이어야 해요)'],
   ['학생이 어디에 들어갔는지 모르겠어요','<b>🔎 학생 찾기</b> 탭에서 이름을 입력하면 모든 반·모둠에서 찾아 줘요. 거기서 바로 [옮기기]도 할 수 있어요.'],
   ['같은 이름 학생이 둘이에요','앱이 "같은 이름이 있어요"라고 물어봐요. 다른 친구라면 <b>이름 뒤에 번호</b>(예: 민준2)를 붙여 다시 접수하게 해요.'],
   ['모둠이 한 문제에서 너무 오래 막혀요','반 현황의 <b>[다음 라운드]</b>로 그 라운드를 넘길 수 있어요. 먼저 학생 화면의 <b>💡 힌트</b>나 <b>♻️ 신호</b>(단서가 친구 화면에 있을 때)를 눌러 보게 해요.'],
   ['교실 TV 마지막 장면이 안 나와요','모든 모둠이 탈출하고, 모든 학생이 <b>다짐 택배</b>를 보내고, 보너스 게임 중인 학생이 없어야 열려요. TV 아래에 남은 학생 이름이 떠요. 빠진 학생은 기다리지 않아요.']
  ];
  var inner=sec('🧭 수업 순서 한눈에','<ol class="helpol"><li><b>수업 전</b> · 교실 TV에 <code>'+esc(base)+'?tv='+esc(cls)+'</code> 를 켜고, 이 대시보드를 열어 둬요. 학생 태블릿은 모두 <b>새로고침</b>.</li><li><b>입장</b> · 학생은 <b>👥 모둠 릴레이</b> → 반 코드 <b>'+esc(cls)+'</b> · 모둠 번호 · 이름 → 원으로 앉아 <b>내 자리(A~D)</b>를 눌러요. 모둠원이 다 앉으면 <b>선생님이 대시보드에서 [출발]</b> (여러 모둠은 <b>🚚 대기 중인 모둠 모두 출발</b>).</li><li><b>4라운드</b> · 생산 → 구매 → 사용 → 폐기. 라운드마다 메모를 남기고 물건이 옆 친구에게 넘어가요. 단서는 친구 화면에만 있으니 <b>태블릿은 넘기지 말고 말로</b>.</li><li><b>최종</b> · 크레인 게임 → 자리 순서대로 L·O·O·P 스위치 → 다시 태어난 물건들.</li><li><b>마무리</b> · 각자 <b>다짐 택배</b>를 보내요. 남는 시간엔 🏀 보너스 슛(선택). 모두 끝나면 TV에 마지막 장면.</li></ol>')
   +sec('🆘 이럴 땐 이렇게','<div class="tblwrap"><table class="helptbl"><thead><tr><th>상황</th><th>해결</th></tr></thead><tbody>'+faq.map(function(f){ return '<tr><td class="l"><b>'+f[0]+'</b></td><td class="l">'+f[1]+'</td></tr>'; }).join('')+'</tbody></table></div>')
   +sec('🎛️ 반 현황 탭 버튼','<div class="tblwrap"><table class="helptbl"><tbody>'
     +'<tr><td class="l"><b>🟢 🟡 🔴</b></td><td class="l">학생 태블릿 활동 표시. 🟢 방금 · 🟡 2분 넘게 조용 · 🔴 5분 넘게 응답 없음(멈췄거나 꺼졌을 수 있음)</td></tr>'
     +'<tr><td class="l"><b>[출발]</b></td><td class="l">대기 중인 모둠을 출발시켜요. <b>학생 화면에는 출발 버튼이 없어요</b> — 모둠원이 다 앉았는지 확인하고 눌러요</td></tr>'
     +'<tr><td class="l"><b>[비우기]</b></td><td class="l">대기 중 · 멈춘 자리나 잘못 앉은 자리를 비워요</td></tr>'
     +'<tr><td class="l"><b>[빼기] / [되돌리기]</b></td><td class="l">진행 중 · 빠진 학생의 물건을 옆 친구가 대신 맡게 해요 / 다시 넣어요. 기록은 그대로 남아요</td></tr>'
     +'<tr><td class="l"><b>[옮기기]</b></td><td class="l">잘못 들어간 학생을 다른 학년·반·모둠(출발 전)으로 옮겨요. 학생 태블릿이 자동으로 따라가요</td></tr>'
     +'<tr><td class="l"><b>[다음 라운드]</b></td><td class="l">진행 중 · 그 모둠의 현재 라운드를 모두 완료 처리해요(막혔을 때 비상용)</td></tr>'
     +'<tr><td class="l"><b>[삭제]</b></td><td class="l">그 모둠 기록을 지워요. 되돌릴 수 없어요</td></tr>'
     +'<tr><td class="l"><b>이 반 기록 전체 삭제</b></td><td class="l">학기 끝나고 정리할 때만. 되돌릴 수 없어요</td></tr></tbody></table></div>')
   +sec('📝 수업 후','<ul class="helpol"><li><b>🧑‍🎓 개인별 평가 기록</b> 탭: 학생별 풀이 기록, 영역별 상·중·하, 다짐, 과세특 초안을 보고 CSV로 내려받아요.</li><li><b>🏫 전체 반</b> 탭: 여러 반 결과를 한 화면에서 비교해요.</li><li>학생 화면의 <b>📜 앞 문제 다시 보기</b>는 통과한 직전 문제 화면을 다시 보여 줘요(파이프·흙 글자 확인용).</li></ul>');
  dashShell(inner); }
function dashShell(inner){ var cls=LOCAL.dashCls; $app.innerHTML='<div class="wrap wide-wrap">'+TAPE+dashHead(cls)+dashTabs(cls)+inner+'</div>'; bindDashTabs(); }
function teamList(room){ return Object.keys((room||{}).teams||{}).map(function(k){ return room.teams[k]; }); }

/* 전체 반 */
function viewAllRooms(){ var all=LOCAL.allRooms||{}, ids=Object.keys(all).sort();
  var rows=ids.map(function(id){ var ts=teamList(all[id]), st=0, esc_=0, dur=[], deaths=0, refl=0, last=0;
    ts.forEach(function(t){ st+=Object.keys(t.players||{}).length; if(t.status==='done'){ esc_++; if(t.start&&t.end) dur.push((t.end-t.start)/1000); } deaths+=t.deaths||0; refl+=Object.keys(t.refl||{}).length;
      Object.keys(t.log||{}).forEach(function(s){ (t.log[s]||[]).forEach(function(e){ if(e.at>last) last=e.at; }); }); if(t.start>last) last=t.start; });
    var avg=dur.length?fmt(dur.reduce(function(a,b){return a+b;},0)/dur.length):'-';
    return '<tr><td><b>'+esc(id)+'</b></td><td>'+ts.length+'</td><td>'+st+'</td><td>'+esc_+' / '+ts.length+'</td><td>'+avg+'</td><td>'+deaths+'</td><td>'+refl+' / '+st+'</td><td>'+(last?new Date(last).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'-')+'</td><td><button class="small" data-go="'+esc(id)+'">이 반 보기</button> <button class="small alt" data-ev="'+esc(id)+'">평가 기록</button></td></tr>'; }).join('');
  dashShell('<div class="lbl tblwrap mt"><table><thead><tr><th>반</th><th>모둠/개인</th><th>학생 수</th><th>탈출</th><th>평균 탈출 시간</th><th>반송</th><th>다짐 제출</th><th>최근 활동</th><th></th></tr></thead><tbody>'
    +(rows||'<tr><td colspan="9" class="muted" style="padding:30px">아직 기록이 있는 반이 없어요.</td></tr>')+'</tbody></table></div>'
    +'<p class="muted mt" style="font-size:12.5px">반 코드별로 모인 기록이에요. [평가 기록]을 누르면 그 반 학생들의 개인별 기록을 볼 수 있어요.</p>');
  qa('[data-go]').forEach(function(b){ b.onclick=function(){ history.replaceState(null,'','?teacher='+encodeURIComponent(b.dataset.go)); LOCAL.dashCls=b.dataset.go; LOCAL.dashTab='live'; viewTeacher(); }; });
  qa('[data-ev]').forEach(function(b){ b.onclick=function(){ LOCAL.evalScope=b.dataset.ev; LOCAL.dashTab='eval'; viewEval(); }; }); }

/* 개인별 평가: 계산 */
var ROUND_PHRASE=['제품의 분리배출 표시와 친환경 소재를 구별하며 자원의 유한성과 생산 단계의 환경 영향을 이해',
 '불필요한 일회용품을 거절하고 녹색 제품을 고르는 등 기회비용을 고려하여 지속 가능한 소비를 선택',
 '의복 관리와 에너지 절약 방법을 적용하여 자원을 아끼고 수명을 늘리는 사용 방법을 탐색',
 '올바른 분리배출과 업사이클링 방법을 적용하여 버려지는 물건을 다시 자원으로 순환시키는 방법을 제시'];
var DEFAULT_MEMO_SET={}; (typeof MEMO_OPTS!=='undefined'?MEMO_OPTS:[]).forEach(function(m){ DEFAULT_MEMO_SET[m]=1; });
function lv(x){ return x==='상'?'hi':x==='중'?'mid':x==='하'?'lo':'na'; }
function studentRecs(scope){ var all=LOCAL.allRooms||{}, out=[];
  Object.keys(all).sort().forEach(function(cid){ if(scope!=='*' && cid!==scope) return;
    teamList(all[cid]).sort(function(a,b){ return (a.solo?1:0)-(b.solo?1:0)||((+a.id||0)-(+b.id||0)); }).forEach(function(t){ if(!t.seats||!t.seats.length) return;
      t.seats.forEach(function(seat){ var pl=(t.players||{})[seat]||{}, log=(t.log||{})[seat]||[], rounds=[], exp=0;
        for(var r=0;r<4;r++){ var os=(t.status==='lobby')?[]:objsOfSeat(t,seat,r); rounds.push(os); os.forEach(function(o){ exp+=SCN[o][r].steps.filter(function(x){ return x.type!=='info'; }).length; }); }
        var oks=log.filter(function(e){ return e.ok; }), uniq={}; oks.forEach(function(e){ uniq[e.s]=e; });
        var solved=Object.keys(uniq).length, first=oks.filter(function(e){ return !e.w&&!e.h; }).length;
        var wrong=log.reduce(function(a,e){ return a+(e.w||0); },0), hints=log.reduce(function(a,e){ return a+(e.h||0); },0)+log.filter(function(e){ return e.ty==='far'; }).length;
        var dies=log.filter(function(e){ return e.die; }), memos=log.filter(function(e){ return e.ty==='memo'; });
        var secs=oks.map(function(e){ return e.sec||0; }), avg=secs.length?Math.round(secs.reduce(function(a,b){return a+b;},0)/secs.length):0;
        var perR=[0,1,2,3].map(function(r){ var es=oks.filter(function(e){ return e.r===r; }); return {n:es.length, f:es.filter(function(e){ return !e.w&&!e.h; }).length}; });
        var game=((t.final||{}).by||{})[seat]||0, gc=((t.final||{}).gc||{})[seat]||{ok:0,ng:0}, refl=(t.refl||{})[seat]||null, tnote=(t.tnote||{})[seat]||'';
        var acc=oks.length?first/oks.length:0, comp=exp?Math.min(1,solved/exp):0;
        var L1=oks.length<3?'-':(acc>=.7?'상':acc>=.4?'중':'하');
        var L2=(t.status==='lobby')?'-':((comp>=.9||t.status==='done'||t.status==='final')&&(dies.length<=1||comp>=.9)?'상':comp>=.5?'중':'하');
        var gameAvg=0; if(t.final&&t.final.by){ var v=Object.keys(t.final.by).map(function(k){return t.final.by[k];}); gameAvg=v.reduce(function(a,b){return a+b;},0)/Math.max(1,v.length); }
        var L3=t.solo?'혼자':((memos.length>=2&&(game>=gameAvg*.8||!t.final))?'상':(memos.length>=1||game>0)?'중':'하');
        var rl=refl?(refl.learn||'').length+(refl.realize||'').length+(refl.act||'').length:0, L4=!refl?'미제출':rl>=90?'상':rl>=45?'중':'하';
        var bon=(t.bonus||{})[seat]||null;
        out.push({bonus:bon, cls:cid, team:t.solo?'개인':t.id+'모둠', teamId:t.id, seat:seat, name:pl.name||seat, solo:!!t.solo, t:t, rounds:rounds, log:log, exp:exp, solved:solved, first:first, okn:oks.length, acc:acc, comp:comp, wrong:wrong, hints:hints, dies:dies, memos:memos, avg:avg, perR:perR, game:game, gc:gc, refl:refl, tnote:tnote, L:[L1,L2,L3,L4], status:t.status}); }); }); });
  return out; }
function seteukDraft(x){ var objs={}; x.rounds.forEach(function(os){ os.forEach(function(o){ objs[o]=1; }); }); var on=Object.keys(objs).map(function(o){ return OBJ[o].name; });
  var p=[];
  p.push('‘생활 자원의 순환과 지속 가능한 선택’ 단원의 순환 릴레이 방탈출 활동에서 '+(on.length?on.join('·')+'의 입장이 되어 ':'')+'생산·구매·사용·폐기 단계의 과제를 '+(x.solo?'스스로':'모둠원과 물건을 주고받으며')+' 해결함.');
  var best=x.perR.map(function(v,i){ return {i:i, rate:v.n?v.f/v.n:0, n:v.n}; }).filter(function(v){ return v.n>=1 && v.rate>=.6; }).sort(function(a,b){ return b.rate-a.rate||b.n-a.n; }).slice(0,2);
  if(best.length) p.push(best.length>1?ROUND_PHRASE[best[0].i]+'하고, '+ROUND_PHRASE[best[1].i]+'함.':ROUND_PHRASE[best[0].i]+'함.');
  else if(x.okn) p.push('과제마다 힌트와 단서를 적극 활용하며 자원 순환의 각 단계를 끝까지 탐구함.');
  if(x.dies.length && x.comp>=.6) p.push('실패(반송)한 뒤 얻은 단서를 활용해 다시 도전하여 과제를 완수하는 끈기를 보임.');
  else if(x.acc>=.8 && x.okn>=5) p.push('대부분의 과제를 첫 시도에 해결할 만큼 개념을 정확하게 적용함.');
  if(!x.solo){ var own=x.memos.map(function(m){ return m.txt; }).filter(function(m){ return m && !DEFAULT_MEMO_SET[m]; });
    if(own.length) p.push('다음 친구에게 “'+cut(own[0],40)+'”와 같은 인수인계 메모를 남겨 정보를 나누며 협력함.');
    else if(x.memos.length) p.push('라운드마다 인수인계 메모를 남겨 다음 친구의 문제 해결을 도움.');
    if(x.gc.ok) p.push('최종 분리배출 크레인 게임에서 '+x.gc.ok+'개의 쓰레기를 알맞게 분류하여 모둠의 탈출에 기여함.'); }
  else if(x.gc.ok) p.push('최종 분리배출 게임에서 '+x.gc.ok+'개의 쓰레기를 알맞게 분류함.');
  if(x.refl){ if(x.refl.learn) p.push('활동 후 “'+cut(x.refl.learn,45)+'”라는 점을 새롭게 알게 되었다고 성찰하였고,'); if(x.refl.act) p.push('“'+cut(x.refl.act,50)+'”라고 다짐하여 일상에서 자원 순환을 실천하려는 의지를 보임.'); }
  if(x.tnote) p.push(x.tnote);
  return p.join(' ').replace(/,\s*$/,'.').replace(/고,\s+“/,'고, “'); }
function cut(s,n){ s=String(s||'').replace(/\s+/g,' ').trim(); return s.length>n?s.slice(0,n)+'…':s; }
function bytesNeis(s){ var b=0; for(var i=0;i<s.length;i++){ var c=s.charCodeAt(i); b+=c>127?3:(c===10?2:1); } return b; }

/* 개인별 평가: 화면 */
function viewEval(){ var all=LOCAL.allRooms||{}, scope=LOCAL.evalScope||LOCAL.dashCls; if(scope!=='*'&&!all[scope]) scope=LOCAL.dashCls;
  var recs=studentRecs(scope); LOCAL.evalRecs=recs;
  var opts='<option value="*"'+(scope==='*'?' selected':'')+'>전체 반</option>'+Object.keys(all).sort().map(function(id){ return '<option value="'+esc(id)+'"'+(scope===id?' selected':'')+'>'+esc(id)+' 반</option>'; }).join('');
  var body=recs.map(function(x,i){ return '<tr class="erow" data-i="'+i+'"><td>'+esc(x.cls)+'</td><td>'+esc(x.team)+'</td><td><b>'+esc(x.name)+'</b></td><td>'+x.rounds.map(function(os){ return os.map(function(o){ return OBJ[o].emoji; }).join('')||'·'; }).join(' → ')+'</td>'
      +'<td>'+x.solved+' / '+x.exp+'</td><td>'+(x.okn?Math.round(x.acc*100)+'%':'-')+'</td><td>'+x.wrong+'</td><td>'+x.hints+'</td><td>'+x.dies.length+'</td><td>'+(x.avg?fmt(x.avg):'-')+'</td><td>'+(x.solo?'-':x.memos.length)+'</td><td>'+(x.gc.ok||0)+'/'+((x.gc.ok||0)+(x.gc.ng||0))+'</td><td>'+(x.bonus?x.bonus.score+'점':'-')+'</td>'
      +x.L.map(function(l){ return '<td><span class="lv '+lv(l)+'">'+l+'</span></td>'; }).join('')+'<td>'+(x.refl?'✔':'')+'</td><td><button class="small alt" data-open="'+i+'">자세히 ▸</button></td></tr>'; }).join('');
  dashShell('<div class="lbl pad mt"><div class="evtop"><label style="margin:0">범위</label><select id="evScope" style="width:auto">'+opts+'</select><span class="muted" style="font-size:12.5px">학생 '+recs.length+'명</span>'
    +'<span style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap"><button class="small" id="csvSum">⬇ 개인별 요약 CSV</button><button class="small alt" id="csvLog">⬇ 상세 활동 로그 CSV</button><button class="small alt" id="csvSet">⬇ 과세특 초안 CSV</button></span></div>'
    +'<details class="rub mt"><summary>📏 수준 산출 기준 (자동 참고값 — 교사 관찰로 보정하세요)</summary><ul>'
    +'<li><b>지식·이해</b>: 해결한 과제 중 오답·힌트 없이 첫 시도에 맞힌 비율 — 70% 이상 상, 40% 이상 중, 그 밖 하 (해결 3개 미만은 -)</li>'
    +'<li><b>문제 해결·끈기</b>: 맡은 과제 완료율과 탈출 여부 — 90% 이상 완료 또는 탈출하고 반송 1회 이하(또는 반송 후 완수) 상, 50% 이상 중, 그 밖 하</li>'
    +'<li><b>협력·소통</b>(모둠): 인수인계 메모 2개 이상이고 최종 게임 기여가 모둠 평균의 80% 이상이면 상, 메모 1개 이상 또는 게임 참여 중, 그 밖 하</li>'
    +'<li><b>성찰·실천 의지</b>: 다짐 세 칸 합계 90자 이상 상, 45자 이상 중, 그 밖 하, 안 쓰면 미제출</li></ul></details>'
    +'<div class="tblwrap mt"><table class="evtbl"><thead><tr><th>반</th><th>모둠</th><th>이름</th><th>맡은 물건 R1→R4</th><th>해결/맡은 과제</th><th>첫 시도 정답률</th><th>오답</th><th>힌트</th><th>반송</th><th>과제당 평균</th><th>메모</th><th>게임 분류</th><th>보너스 슛</th><th>지식·이해</th><th>문제해결</th><th>협력</th><th>성찰</th><th>다짐</th><th></th></tr></thead><tbody>'
    +(body||'<tr><td colspan="19" class="muted" style="padding:30px">아직 기록이 없어요.</td></tr>')+'</tbody></table></div><div id="evDetail"></div></div>');
  $('evScope').onchange=function(){ LOCAL.evalScope=this.value; viewEval(); };
  qa('[data-open]').forEach(function(b){ b.onclick=function(){ var i=+b.dataset.open, box=$('evDetail'); qa('.evtbl tr.on').forEach(function(r){ r.classList.remove('on'); });
    if(LOCAL.evOpen===i && box.innerHTML){ box.innerHTML=''; LOCAL.evOpen=null; return; } LOCAL.evOpen=i; b.closest('tr').classList.add('on'); var x=recs[i];
    box.innerHTML='<div class="evcard mt"><div class="evhead"><b>'+esc(x.cls)+' · '+esc(x.team)+' · '+esc(x.name)+'</b><span>'+x.L.map(function(l,k){ return ['지식·이해','문제해결','협력','성찰'][k]+' <span class="lv '+lv(l)+'">'+l+'</span>'; }).join(' ')+'</span><button class="small alt" id="evX">닫기 ✕</button></div>'+evalDetail(x,i)+'</div>';
    bindDetail(x,i); $('evX').onclick=function(){ box.innerHTML=''; LOCAL.evOpen=null; b.closest('tr').classList.remove('on'); }; box.scrollIntoView({behavior:'smooth',block:'start'}); }; });
  $('csvSum').onclick=function(){ dlCsv('TAG_개인별요약_'+(scope==='*'?'전체':scope)+'.csv', [['반','모둠','이름','R1 물건','R2 물건','R3 물건','R4 물건','해결 과제','맡은 과제','첫 시도 정답률(%)','오답','힌트','반송','과제당 평균(초)','인수인계 메모','게임 정분류','게임 오분류','보너스 최고점','보너스 정분류','보너스 오분류','지식·이해','문제해결·끈기','협력·소통','성찰·실천','알게 된 점','깨달은 점','실천할 점','교사 메모','모둠 결과']].concat(recs.map(function(x){ return [x.cls,x.team,x.name].concat(x.rounds.map(function(os){ return os.map(function(o){return OBJ[o].name;}).join('+'); })).concat([x.solved,x.exp,x.okn?Math.round(x.acc*100):'',x.wrong,x.hints,x.dies.length,x.avg,x.solo?'':x.memos.length,x.gc.ok||0,x.gc.ng||0,x.bonus?x.bonus.score:'',x.bonus?x.bonus.ok:'',x.bonus?x.bonus.ng:'']).concat(x.L).concat([x.refl?x.refl.learn:'',x.refl?x.refl.realize:'',x.refl?x.refl.act:'',x.tnote,{done:'탈출',final:'최종 단계',play:'진행 중',lobby:'대기'}[x.status]||x.status]); }))); };
  $('csvLog').onclick=function(){ var rows=[['반','모둠','이름','시각','라운드','물건','과제','유형','결과','걸린 시간(초)','오답','힌트','비고']]; recs.forEach(function(x){ x.log.forEach(function(e){ rows.push([x.cls,x.team,x.name,new Date(e.at).toLocaleString('ko-KR'),e.r!=null?'R'+(e.r+1)+' '+ROUNDS[e.r].name:'',e.o?OBJ[e.o].name:'',logLabel(e),e.ty||'',e.die?'반송('+(ENDINGS[e.die]||{}).name+')':e.ok?'통과':e.ty==='memo'?'메모':e.ty==='far'?'힌트 열기':'',e.sec||'',e.w||0,e.h||0,e.txt||'']); }); }); dlCsv('TAG_상세로그_'+(scope==='*'?'전체':scope)+'.csv',rows); };
  $('csvSet').onclick=function(){ dlCsv('TAG_과세특초안_'+(scope==='*'?'전체':scope)+'.csv',[['반','모둠','이름','과세특 초안','글자 수','NEIS 바이트(추정)']].concat(recs.map(function(x){ var d=(LOCAL.setDraft||{})[x.cls+'|'+x.teamId+'|'+x.seat]||seteukDraft(x); return [x.cls,x.team,x.name,d,d.length,bytesNeis(d)]; }))); }; }
function logLabel(e){ if(e.ty==='memo') return '인수인계 메모'; if(e.ty==='bonus') return '보너스 슛 '+e.sc+'점 (정 '+e.ok+' / 오 '+e.ng+' / 콤보 '+e.cb+')'; if(e.ty==='far') return '단톡방 [멀리서 보기] 힌트'; return stepLabel(e.s||''); }
function evalDetail(x,i){ var rows=x.log.map(function(e){ var res=e.die?'<span class="lv lo">반송</span>':e.ok?(!e.w&&!e.h?'<span class="lv hi">첫 시도 통과</span>':'<span class="lv mid">통과</span>'):e.ty==='memo'?'📝':e.ty==='far'?'💡':'';
      return '<tr><td>'+new Date(e.at).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})+'</td><td>'+(e.r!=null?'R'+(e.r+1)+' '+ROUNDS[e.r].name:'')+'</td><td class="l">'+esc(logLabel(e))+(e.txt?'<br><small>“'+esc(e.txt)+'”</small>':'')+'</td><td>'+res+'</td><td>'+(e.sec?fmt(e.sec):'')+'</td><td>'+(e.w||'')+'</td><td>'+(e.h||'')+'</td></tr>'; }).join('');
  var key=x.cls+'|'+x.teamId+'|'+x.seat, d=(LOCAL.setDraft||{})[key]||seteukDraft(x);
  return '<div class="edbox"><div class="edcol"><h4>🕒 활동 타임라인</h4><div class="tblwrap" style="max-height:300px"><table class="mini"><thead><tr><th>시각</th><th>라운드</th><th>과제</th><th>결과</th><th>시간</th><th>오답</th><th>힌트</th></tr></thead><tbody>'+(rows||'<tr><td colspan="7" class="muted">기록 없음</td></tr>')+'</tbody></table></div>'
   +(x.refl?'<h4 class="mt">📮 다짐 택배</h4><div class="rq"><b>📘 알게 된 점</b> '+esc(x.refl.learn)+'</div><div class="rq"><b>💡 깨달은 점</b> '+esc(x.refl.realize)+'</div><div class="rq"><b>✊ 실천할 점</b> '+esc(x.refl.act)+'</div>':'<p class="muted mt">다짐 미제출</p>')+'</div>'
   +'<div class="edcol"><h4>👀 교사 관찰 메모</h4><textarea id="tn'+i+'" rows="3" placeholder="수업 중 관찰한 모습(예: 모둠원에게 분리배출 표시를 설명해 줌)">'+esc(x.tnote)+'</textarea><button class="small mt" id="tns'+i+'">메모 저장</button>'
   +'<h4 class="mt">✍️ 과세특 초안 <span class="muted" style="font-size:12px">(자동 생성 · 고쳐서 쓰세요)</span></h4><textarea id="sd'+i+'" rows="8">'+esc(d)+'</textarea><div class="sdc" id="sc'+i+'"></div>'
   +'<div class="row mt" style="gap:6px"><button class="small alt" id="sr'+i+'">↺ 다시 생성</button><button class="small" id="sp'+i+'">📋 복사</button></div></div></div>'; }
function bindDetail(x,i){ var key=x.cls+'|'+x.teamId+'|'+x.seat, ta=$('sd'+i);
  function cnt(){ $('sc'+i).textContent=ta.value.length+'자 · NEIS 약 '+bytesNeis(ta.value)+'바이트 (한글 3바이트 기준)'; }
  ta.oninput=function(){ LOCAL.setDraft=LOCAL.setDraft||{}; LOCAL.setDraft[key]=ta.value; cnt(); }; cnt();
  $('sr'+i).onclick=function(){ x.tnote=$('tn'+i).value.trim(); ta.value=seteukDraft(x); LOCAL.setDraft=LOCAL.setDraft||{}; LOCAL.setDraft[key]=ta.value; cnt(); };
  $('sp'+i).onclick=function(){ (navigator.clipboard?navigator.clipboard.writeText(ta.value):Promise.reject()).then(function(){ toast('📋 복사했어요'); },function(){ ta.select(); }); };
  $('tns'+i).onclick=function(){ var v=$('tn'+i).value.trim(); S.updateTeam(x.cls,x.teamId,function(t){ if(!t) return undefined; t.tnote=t.tnote||{}; t.tnote[x.seat]=v; return t; }).then(function(){ x.tnote=v; toast('👀 관찰 메모를 저장했어요'); }); }; }
function dlCsv(name,rows){ var csv='﻿'+rows.map(function(r){ return r.map(function(v){ return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'; }).join(','); }).join('\r\n');
  var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(function(){ a.remove(); },500); }

/* ============================== 시작 ============================== */
(function boot(){ ROUGH=''; bindFooter();
  var useFb = CONFIG.firebase && CONFIG.firebase.apiKey && CONFIG.firebase.projectId; S = useFb ? FireStore : LocalStore;
  $('modebar').textContent = useFb ? '' : '로컬 테스트 모드 — 같은 브라우저의 탭끼리만 연결돼요. 실제 수업은 index.html의 CONFIG.firebase를 채워 주세요.';
  function tryInit(n){ return S.init().catch(function(e){ if(useFb && n<2){ return new Promise(function(r){ setTimeout(r,1500); }).then(function(){ return tryInit(n+1); }); } throw e; }); }
  tryInit(0).catch(function(e){ console.warn('Firebase 실패, 로컬 모드', e); S=LocalStore; window.FB_FAIL=!!useFb; $('modebar').textContent='⚠️ 서버(Firebase)에 연결하지 못해 로컬 모드로 실행 중 — 인터넷 연결을 확인하고 새로고침해 주세요.'; return S.init(); }).then(function(){
    if(hasQ('tv')) return viewTV(); if(hasQ('teacher')) return viewTeacher(); var sv=loadMe(); if(sv&&sv.at&&Date.now()-sv.at<3*3600*1000&&sv.cls&&sv.team){ try{ sessionStorage.setItem('tag_intro','1'); }catch(e){} ME=sv; enterTeam(); setTimeout(function(){ toast('↩ 하던 곳으로 다시 들어왔어요'); },600); return; } viewHome(); var seen=false; try{ seen=sessionStorage.getItem('tag_intro')==='1'; }catch(e){} if(!seen&&!hasQ('nointro')) playIntro(); });
})();


