
/* ============================== 데이터 ============================== */
var OBJ = {
  pet:   {name:'페트병', emoji:'🥤', area:'식생활 · 일회용품', gauge:'내구도', buddy:'라벨', av:'LABEL', josa:'이'},
  shirt: {name:'티셔츠', emoji:'👕', area:'의생활', gauge:'섬유', buddy:'택(TAG)', av:'TAG', josa:'가'},
  chair: {name:'의자',   emoji:'🪑', area:'주생활 · 가구', gauge:'내구도', buddy:'제품 라벨', av:'KC', josa:'가'},
  apple: {name:'사과',   emoji:'🍎', area:'식생활 · 음식', gauge:'신선도', buddy:'원산지 스티커', av:'국산', josa:'가'}
};
var OBJ_BY_N = {1:['pet','shirt','chair','apple'], 2:['pet','shirt'], 3:['pet','shirt','chair'], 4:['pet','shirt','chair','apple']};
var SEATS = ['A','B','C','D'];
var ROUNDS = [{name:'생산', sub:'태어나다'}, {name:'구매', sub:'선택받다'}, {name:'사용', sub:'살아남다'}, {name:'폐기', sub:'집게가 온다'}];
var LETTERS = {1:['LOOP'], 2:['LO','OP'], 3:['L','OO','P'], 4:['L','O','O','P']};
var GAUGE_DEATH = {pet:'sea', shirt:'sea', chair:'dump', apple:'fridge'};

var ENDINGS = {
  fast:   {name:'패스트 패션 엔딩', art:'🐇🗑️', text:'빨리, 싸게 만들어진 티셔츠는 일곱 번 입고 버려졌다. 표백제와 염료가 섞인 폐수는 강으로 흘러갔다.', lesson:'생산 단계 — 화학 물질·폐수, 짧은 수명'},
  closet: {name:'옷장 구석 엔딩', art:'🚪🕸️', text:'한 번도 입히지 못한 채 옷장 구석에서 잊혀졌다.', lesson:'자원은 쓸모 있게 쓰여야 가치가 있다 (효용성)'},
  sea:    {name:'바다 엔딩', art:'🌊🐟', text:'몸이 조금씩 부서져 미세 플라스틱이 되었다. 하수구를 타고 바다로 흘러갔다.', lesson:'사용 단계 — 잦은 세탁·미세 플라스틱'},
  fridge: {name:'냉장고 구석 엔딩', art:'🧊🦠', text:'아무도 꺼내 주지 않았다. 냉장고 맨 뒤에서 조용히 썩어 갔다.', lesson:'먹을 만큼 사고, 있는 것부터 먹기'},
  fire:   {name:'소각로 엔딩', art:'🔥🔥', text:'더럽고, 다른 쓰레기와 엉킨 채로는 선별될 수 없었다. 벨트 끝 소각로의 불길 속으로… 유독 가스가 하늘로 올라갔다.', lesson:'분리배출이 안 되면 자원도 쓰레기가 된다'},
  dump:   {name:'쓰레기산 엔딩', art:'⛰️🗑️', text:'일반 쓰레기 봉투에 섞여 매립지로 갔다. 쓰레기산 꼭대기에 묻혔다.', lesson:'버려진 것은 사라지지 않는다 — 선형 사용의 끝'},
  illegal:{name:'무단 투기 엔딩', art:'🌙🚧', text:'밤사이 골목에 몰래 버려졌다. 결국 다른 쓰레기와 섞여 매립되었고 빗물에 땅과 물이 오염되었다.', lesson:'대형 폐기물은 신고하고, 고치거나 분해해 선별'},
  true:   {name:'진엔딩 — LOOP', art:'♻️', text:'', lesson:''}
};
var MEMORIES = {
  pet_order: '🥤 페트병의 기억 — "라벨이 붙은 채로, 음료가 남은 채로는 안 돼. 라벨부터 벗겨야 해."',
  cal0906:   '📅 선별장 벽 달력의 기억 — "9월 6일에 빨간 동그라미. 자원 순환의 날 · 크레인 특별 점검"',
  apple_soil:'🍎 사과의 기억 — 매립지 입구 표지판: "음식물은 썩혀서 흙으로! 퇴비함 비밀번호는 흙 속에…"'
};

/* 장면 SCN[물건][라운드] — 퍼즐 type: info choice multi word num order gate wash lens pipes route scale trade flash lights slide scratch pieces disasm */
var SCN = {
pet:[
 {place:'플라스틱 공장', addr:'FROM · 석유 정제 공장 3번 라인',
  intro:'…깼어? 난 네 몸에 붙을 라벨이야. 여긴 플라스틱 공장. 넌 석유로 방금 만들어졌어. 출고 전에 네 몸에 찍힐 표시부터 찾아야 해.',
  steps:[
   {type:'lens', id:'pet-mark', q:'출고 대기 중인 제품들. 표시가 너무 작아! <b>돋보기</b>로 비춰서 <b>내 몸(투명 생수병)</b>에 찍혀야 할 분리배출 표시를 찾아 눌러.',
    prods:[{sil:'🧴',mk:'플라스틱<br>PP'},{sil:'🥫',mk:'캔류<br>철'},{sil:'🍶',mk:'투명<br>페트',ok:1},{sil:'🥛',mk:'종이팩'},{sil:'🍿',mk:'비닐류<br>OTHER'},
           {sil:'🍾',mk:'유리병'},{sil:'🥤',mk:'플라스틱<br>PS'},{sil:'📦',mk:'종이'},{sil:'🧃',mk:'멸균팩'},{sil:'🫙',mk:'유리병'}],
    hint:'돋보기를 천천히 움직여 봐. 투명 페트병은 따로 모으는 표시가 있어.',
    fb:'<b>투명 페트</b> 표시! 투명 페트병은 따로 모아야 옷(섬유)으로 다시 태어날 수 있어.'},
   {type:'choice', id:'pet-kind', q:'라벨이 묻는다. "형태가 있고, 쓰면 줄어드는 너는 어떤 자원일까?"',
    hint:'손에 잡히는 자원 vs 사람 안에 있는 자원.',
    opts:[{t:'📦 물적 자원 — 형태가 있어 양을 잴 수 있고, 쓰면 줄어든다', ok:true, fb:'맞아, 나는 <b>물적 자원</b>. 그런데 전광판을 봐 — 내 앞길은 <b>채취→생산→사용→폐기</b> 일직선(LINE)이래.'},
          {t:'🧠 인적 자원 — 사람 안에 있고, 노력하면 계발된다', fb:'그건 지식·체력 같은 자원이야.'}]}
  ]},
 {place:'편의점 계산대', addr:'TO · 진우네 동네 편의점',
  intro:'진우가 날 골랐어! 계산대 앞이야. 직원이 뭘 더 챙겨 주려나 봐…',
  steps:[
   {type:'choice', id:'pet-refuse', q:'직원: <b>"빨대랑 비닐봉지 드릴까요?"</b> 진우 손이 멈칫한다. 라벨을 번쩍여 신호를 보내자!',
    hint:'필요 없는 건 처음부터 받지 않기. 5R의 첫 번째 R!',
    opts:[{t:'"네, 다 주세요"', fb:'빨대와 비닐봉지는 쓰고 바로 버려지는 일회용품이야.'},
          {t:'"괜찮아요!" — 거절하기', ok:true, fb:'<b>Refuse</b>! 필요 없는 일회용품은 처음부터 거절.'}]},
   {type:'num', id:'pet-0703', answer:'0703',
    q:'계산대 화면의 <b>[봉투 필요 없음]</b> 버튼이 잠겨 있다. 벽 포스터의 날짜 4자리를 넣어야 눌린다. 그런데 포스터가 반쯤 찢겼다…',
    pre:'<div class="poster torn-r">🌍 세계 일회용 비닐봉지 없는 날<br><span style="font-size:24px">7월 ▒▒일</span><small>나머지 반쪽은 어디에…?</small></div>',
    hint:'포스터 나머지 반쪽은 다른 친구 화면에 붙어 있어. "네 화면에 포스터 있어?"',
    fb:'7월 3일, 세계 일회용 비닐봉지 없는 날! 봉투 없이 진우 손에 들려 나왔다.'}
  ]},
 {place:'불 꺼진 부엌', addr:'AT · 진우네 집 싱크대',
  intro:'다 마셨대… 이제 버려지는 걸까? 부엌 불이 꺼졌어. 진우가 놓고 간 손전등이 있어!',
  steps:[
   {type:'flash', id:'pet-flash', word:'REUSE',
    q:'<b>손전등</b>으로 불 꺼진 부엌을 비춰 봐. 부엌 물건들 사이에 <b>영어 글자 5개</b>가 숨은그림처럼 섞여 있어. 찾아서 눌러!',
    kitchen:true,
    letters:[{ch:'R',x:8,y:33},{ch:'E',x:65.5,y:53},{ch:'U',x:89,y:40.5},{ch:'S',x:53.5,y:32.5},{ch:'E',x:13,y:70.5}],
    hint:'글자는 빛나지 않아! 물건 무늬처럼 숨어 있어. 선반 위 상자, 벽 타일, 냉장고 자석, 조리도구 고리, 오븐에 걸린 수건을 잘 봐.',
    fb:'<b>REUSE</b> — 다시 쓰기!'},
   {type:'choice', id:'pet-reuse', q:'REUSE의 뜻대로, 다 마신 나를 어떻게 하게 만들까?',
    hint:'버리기 전에 한 번 더.',
    opts:[{t:'그대로 일반 쓰레기통으로', fb:'아직 쓸 수 있는데 바로 버리면 선형 사용 그대로야.'},
          {t:'깨끗이 씻어서 화분·물병으로 한 번 더 쓰기', ok:true, fb:'<b>Reuse</b>! 깨끗한 일회용기는 씻어서 다시 쓸 수 있어.'}]}
  ]},
 {place:'선별장 컨베이어', addr:'TO · 자원 선별장 (최종 목적지?)', claw:true,
  intro:'결국 버려졌어. 벨트 위야… 저 끝에 소각로가 붉게 타고 있어. 위에선 집게가 내려와. 도망쳐!',
  steps:[
   {type:'gate', id:'pet-gate', need:'pet_order',
    locked:'어떻게 해야 살아남는지 아무것도 기억나지 않는다. 몸에는 라벨이 그대로, 안에는 음료가 조금 남아 있다. 벨트가 소각로 쪽으로 움직인다…',
    fatal:'그대로 벨트를 타고 간다', ending:'fire', give:['pet_order','cal0906'],
    wrong:'음료가 남은 채로 압축기 속으로 뛰어든다',
    right:'몸을 흔들어 남은 음료를 비우고, 라벨을 떼러 간다',
    rightFb:'맞아! 비우고 · 헹구고 · 라벨 떼기. 고개를 드니 벽 달력에 <b>9월 6일</b> 빨간 동그라미가 보인다.',
    after:'기억이 떠올랐다! 라벨부터 벗겨야 해. 화면을 문질러!'},
   {type:'scratch', id:'pet-scratch', kind:'label', need:.6,
    q:'라벨을 <b>손가락으로 문질러</b> 벗겨 내자! (통째 접착 라벨이면 더 세게…)',
    hint:'화면 위를 문지르듯 쓱쓱! 라벨이 다 벗겨질 때까지.',
    fb:'라벨이 벗겨졌다! 라벨: "…잘 가, 페트병. 날 떼어 줘서 고마워."'},
   {type:'order', id:'pet-order', q:'이제 선별 크레인이 집어 갈 수 있게 몸을 준비하자. <b>순서대로</b> 눌러!',
    items:['🚿 내용물 비우고 헹구기','🫳 납작하게 찌그러뜨리기','🧢 뚜껑 닫기'], answer:[0,1,2],
    hint:'비우고 → 줄이고 → 닫고.', fb:'깨끗하게 준비 완료!'},
   {type:'choice', id:'pet-robot', q:'눈앞에 두 갈래 길. 어디로 들어갈까?',
    hint:'투명 페트병만 따로 모으는 곳이 있어.',
    opts:[{t:'🤖 AI 순환 자원 회수 로봇 — 투명 페트병 전용', ok:true, fb:'로봇이 날 분류하고 압착했다. 이제 섬유로 다시 태어날 차례!'},
          {t:'🗑️ 이것저것 섞인 일반 쓰레기 더미', fb:'섞이면 선별이 안 돼!'}]}
  ]}
],
shirt:[
 {place:'염색 공장', addr:'FROM · 섬유 염색 공장 B동',
  intro:'…또 깼구나. 난 네 목 뒤의 택(TAG). 염색 공장 폐수가 강으로 새고 있어! 파이프를 고쳐야 출고 게이트가 열려.',
  steps:[
   {type:'pipes', id:'shirt-pipes',
    q:'파이프 칸을 <b>눌러서 돌려</b>, 왼쪽 염색 폐수가 <b>강이 아니라 정화조</b>로 흐르게 연결해. 물이 지나간 칸의 글자를 기억해!',
    hint:'왼쪽 폐수에서 출발해 정화조까지 물길을 이어 봐. 물이 닿은 칸은 파랗게 변해.',
    fb:'폐수가 정화조로! 물이 지나간 칸에 글자가 떠올랐다.'},
   {type:'word', id:'shirt-slow', answer:'SLOW', deaths:{FAST:'fast'},
    q:'출고 게이트 전광판: <b>"물이 지나간 길의 글자를 순서대로"</b>. 4글자를 입력하라.',
    pre:'<div class="info">🏭 FAST FASHION ✕ &nbsp;/&nbsp; ____ FASHION ○ <span class="muted">(공장 벽 포스터)</span></div>',
    hint:'아래 [📜 앞 문제 다시 보기]를 눌러 파이프를 다시 봐. 물이 지나간 칸의 글자를 물길 순서대로! 다른 칸 글자는 함정일지도…',
    fb:'SLOW! 천천히, 오래 입도록 만든 옷. 게이트가 열렸다.'}
  ]},
 {place:'옷 매장', addr:'TO · 시내 옷 매장',
  intro:'옷걸이에 걸렸어. 진우가 다가온다. 손에는 용돈 3만 원. 진우 머릿속 저울이 흔들리는 게 보여!',
  steps:[
   {type:'scale', id:'shirt-scale', budget:30000,
    q:'진우의 3만 원 저울. 물건을 올려 <b>3만 원을 넘지 않으면서 만족 점수가 가장 큰</b> 조합을 만들어!',
    items:[{e:'👕',n:'반티용 검은 티셔츠',p:25000,s:8},{e:'🍗',n:'치킨 한 마리',p:20000,s:6},{e:'👕👕',n:'1+1 티셔츠 (한 장은 안 입을 듯)',p:28000,s:3},{e:'🧦',n:'양말',p:5000,s:2}],
    hint:'가격 합이 30,000원 이하가 되도록, 만족 점수 합이 가장 큰 걸 찾아.',
    fb:'반티 티셔츠 + 양말 = 만족 10점! 1+1은 싸 보여도 안 입으면 가치가 없어.'},
   {type:'choice', id:'shirt-oc', q:'이 선택으로 진우가 <b>포기한 치킨(만족 6점)의 가치</b>를 뭐라고 할까?',
    hint:'선택하느라 포기한 것 중 가장 가치 있는 것.',
    opts:[{t:'효용성'},{t:'기회비용', ok:true, fb:'<b>기회비용</b>! 고른 것의 가치(10)가 포기한 것(6)보다 커야 현명한 선택이야.'},{t:'상호 교환성'},{t:'업사이클링'}]}
  ]},
 {place:'진우의 방', addr:'AT · 진우네 집 세탁기 앞',
  intro:'세탁기 소리… 또야?! 오늘만 세 번째야. 섬유가 떨어져 나가고 있어!',
  steps:[
   {type:'wash', id:'shirt-wash'},
   {type:'info', html:'<div class="info">💥 <b>소매가 찢어졌다!</b><br>진우가 나를 쓰레기통 쪽으로 가져간다. 그때 책상 아래 <b>할머니의 반짇고리</b>가 보인다. 4글자 영문 자물쇠가 걸려 있다.</div>', btn:'반짇고리 살펴보기'},
   {type:'word', id:'shirt-hole', answer:'HOLE', gaugePlus:30,
    q:'반짇고리 자물쇠. 할머니는 비밀번호를 <b>가족 단톡방</b>에 남겼다는데…',
    hint:'진우 휴대폰 단톡방은 다른 친구 화면에 있어. 뒤섞인 대화 카드 4장을 <b>날짜순으로 이어 놓고</b> 말풍선이 쌓인 모양을 봐! 자물쇠를 2번 틀리면 [멀리서 보기]가 열려.',
    fb:'HOLE! 구멍 난 소매를 할머니가 꿰매 주셨다. 바느질 솜씨 = <b>인적 자원</b>, 잘 관리하면 수명이 늘어나는 <b>관리 가능성</b>. 섬유 +30'}
  ]},
 {place:'의류 수거함 앞', addr:'TO · 아파트 분리수거장', claw:true,
  intro:'작아져서 못 입게 됐대. 진우가 날 들고 나간다. 저기… 집게 그림자가 보여!',
  steps:[
   {type:'choice', id:'shirt-bin', q:'진우가 두 곳 앞에서 멈췄다. 어디로 가게 만들까?',
    hint:'아직 누군가는 입을 수 있어.',
    opts:[{t:'일반 쓰레기 봉투에 넣는다', ending:'fire'},
          {t:'의류 수거함에 넣는다 / 필요한 사람에게 나눈다', ok:true, fb:'<b>Reuse</b>! 내가 못 입으면 다른 사람이 입는다.'}]},
   {type:'pieces', id:'shirt-bag',
    q:'수거함 옆 업사이클 공방! 버려진 <b>청바지 조각</b>을 골라 가방의 알맞은 자리에 붙여 <b>새 가방</b>을 완성해. (조각을 누르고 → 자리를 눌러)',
    slots:[{id:'handle',l:'손잡이',x:30,y:4,w:40,h:18},{id:'body',l:'몸통',x:12,y:26,w:76,h:70},{id:'pocket',l:'앞주머니',x:54,y:42,w:28,h:30},{id:'patch',l:'장식',x:18,y:74,w:28,h:16}],
    pieces:[{id:'p1',e:'👖',l:'청바지 다리 통',s:'body'},{id:'p2',e:'🔲',l:'청바지 뒷주머니',s:'pocket'},{id:'p3',e:'➰',l:'허리 벨트 고리',s:'handle'},{id:'p4',e:'🏷️',l:'가죽 브랜드 패치',s:'patch'}],
    hint:'넓은 다리 통은 몸통으로, 고리는 손에 잡는 곳으로!',
    fb:'청바지가 가방으로! 디자인과 활용성을 더해 가치를 높이는 <b>업사이클링</b>.'}
  ]}
],
chair:[
 {place:'가구 공장 배송 지도', addr:'FROM · 원료 출발지를 정하라',
  intro:'삐걱… 난 네 밑면의 제품 라벨. 넌 이제 막 만들어질 진우의 공부 의자야. 원료를 어디서 가져올지부터 정해야 해.',
  steps:[
   {type:'route', id:'chair-route', unit:'kg CO₂',
    q:'원료 출발지에서 <b>가구 공장</b>까지 <b>노드를 차례로 눌러</b> 배송 경로를 그려. 숫자는 탄소 배출량! <b>가장 적은 경로</b>를 찾아.',
    nodes:[{id:'F',x:50,y:56,e:'🌲',l:'원시림 벌목장',start:1},{id:'R',x:50,y:170,e:'♻️',l:'재활용 목재 센터',start:1},{id:'P',x:170,y:52,e:'⚓',l:'항구'},{id:'W',x:170,y:160,e:'🏬',l:'물류 창고'},{id:'X',x:290,y:100,e:'🏭',l:'가구 공장',end:1}],
    edges:[['F','P',30],['P','X',40],['F','W',45],['R','W',12],['W','X',10],['R','P',25],['P','W',8]],
    badStart:{F:'숲을 베면 자연이 훼손되고 운송 거리도 길어 탄소가 많이 나와.'},
    hint:'출발지를 두 곳 다 비교해 봐. 숫자를 더해서 가장 작은 길!',
    fb:'재활용 목재 → 물류 창고 → 공장, 탄소 22kg! 버려진 자원이 다시 원료가 됐어.'},
   {type:'choice', id:'chair-def', q:'라벨이 묻는다. "넌 진우가 공부라는 목표를 이루도록 돕지. 그럼 <b>생활 자원</b>이란 뭘까?"',
    hint:'물건만이 아니라 방법까지 포함해.',
    opts:[{t:'돈으로 살 수 있는 물건만'},{t:'생활의 요구와 목표를 달성하기 위해 사용하는 모든 방법과 도구', ok:true, fb:'정답! 의자 같은 물건도, 공부하는 능력도 모두 생활 자원이야.'},{t:'자연에서 얻은 천연자원만'}]}
  ]},
 {place:'중고 거래 앱', addr:'TO · 동네 중고 거래 게시판',
  intro:'진우가 공부 의자가 필요하대. 그런데 돈 대신 안 쓰는 게임기로 의자를 구해 보겠대! 게시판을 잘 엮어 봐.',
  steps:[
   {type:'trade', id:'chair-trade', start:'🎮 안 쓰는 게임기', goal:'🪑 공부 의자',
    q:'게시글을 눌러 <b>물물교환</b>을 이어 가자. 진우의 <b>게임기</b>로 시작해 <b>공부 의자</b>까지! (수상한 글 조심)',
    posts:[{who:'준호',give:'🔊 블루투스 스피커',want:'🎮 안 쓰는 게임기'},{who:'하은',give:'🪑 공부 의자',want:'🎲 보드게임'},
           {who:'??? (오늘 가입)',give:'🪑 공부 의자 무료 나눔!',want:'집 주소·전화번호 먼저',trap:1},{who:'민서',give:'🎲 보드게임',want:'🔊 블루투스 스피커'},{who:'지민',give:'📚 문제집 세트',want:'🪑 공부 의자'}],
    hint:'각 사람이 "원하는 것"을 진우가 들고 있는지 봐. 게임기 → ? → ? → 의자.',
    fb:'게임기 → 스피커 → 보드게임 → 의자! 한 자원을 다른 자원으로 바꿔 쓰는 <b>상호 교환성</b>.'},
   {type:'multi', id:'chair-green', q:'새 책상도 보러 갔다. 상자에 붙은 표시 중 <b>진짜 녹색 제품 표시만</b> 켜자.',
    hint:'녹색 제품: 환경표지, 우수재활용(GR), 저탄소제품.',
    opts:[{t:'🌿 환경표지 (친환경 마크)', ok:true},{t:'♻️ 우수재활용(GR) 제품', ok:true},{t:'🌍 저탄소 제품', ok:true},{t:'🍃 "왠지 자연을 닮은" 초록 잎 그림 문구'}],
    fb:'제품의 전 과정에서 에너지·자원과 오염을 줄인 <b>녹색 제품</b>을 찾았어.'}
  ]},
 {place:'진우의 방 · 전력 과부하', addr:'AT · 진우 책상 앞',
  intro:'난 진우 책상 앞 의자. 하루 종일 이 방을 지켜봐. 에너지가 줄줄 새! 아, 진우가 내 위에 폰을 던져 놓고 나갔어.',
  steps:[
   {type:'lights', id:'chair-lights',
    q:'진우 책상 밑 <b>멀티탭</b>. 스위치는 줄로 엮여 있어서 <b>하나를 누르면 바로 양옆 플러그도 같이</b> 켜지거나 꺼진다. 플러그를 <b>전부 꺼서</b> 전력을 0W로!',
    devs:[['❄️','에어컨',1800],['🍕','오븐',1500],['🌀','세탁기',500],['♨️','전기장판',150],['📺','TV',120],['🔌','충전기',10]],
    hint:'맨 끝 스위치는 2개만, 가운데 스위치는 3개를 바꿔. 막히면 퍼즐 아래 [어디 누를지 콕!] 버튼을 눌러 봐.',
    fb:'전력 0W! 안 쓰는 플러그 뽑기, 데우기는 오븐 대신 전자레인지(약 50% 절약) — <b>사용 단계</b>의 에너지 아끼기.'}
  ]},
 {place:'대형 폐기물 수거장', addr:'TO · 선별장 (대형 폐기물)', claw:true,
  intro:'다리 하나가 흔들려. 진우가 날 버리려 해… 철컥, 철컥. 집게 소리가 가까워져.',
  steps:[
   {type:'choice', id:'chair-out', q:'진우 가족이 의자를 어떻게 하게 만들까?',
    hint:'고칠 수 있으면 고치고, 버린다면 규칙대로.',
    opts:[{t:'밤에 골목에 몰래 내놓는다', ending:'illegal'},
          {t:'대형 폐기물로 신고하고, 분해해서 재질별로 나눈다', ok:true, fb:'좋아, 분해 작업 시작!'}]},
   {type:'disasm', id:'chair-disasm',
    q:'<b>나사(🔩)를 눌러 풀고</b>, 떨어진 부품을 <b>재질별 통</b>에 넣어!',
    parts:[{e:'🪵',n:'등받이',s:3,m:'나무'},{e:'🪵',n:'앉는 판',s:2,m:'나무'},{e:'🦿',n:'다리 프레임',s:2,m:'금속'},{e:'⚫',n:'바퀴·발 캡',s:1,m:'플라스틱'}],
    hint:'나무는 나무끼리, 쇠는 쇠끼리. 섞이면 재활용이 안 돼.',
    fb:'분해 완료! 재질별로 나뉜 부품은 다시 자원이 된다.'},
   {type:'num', id:'chair-0906', answer:'0906', memoryShow:'cal0906',
    q:'선별 크레인 전원이 꺼져 있다. 점검표: <b>"환경부가 2009년부터 정한 날 기념 특별 점검 — 날짜: ____"</b>',
    hint:'선별장 벽 달력을 본 물건이 있어. 페트병이 선별장에서 마지막으로 본 것… 그 기억이 필요해.',
    fb:'9월 6일 자원 순환의 날! 크레인 전원이 켜졌다. 위이잉—'}
  ]}
],
apple:[
 {place:'과수원 출하 지도', addr:'FROM · 사과가 출발할 과수원',
  intro:'햇살… 난 네 꼭지 옆 원산지 스티커. 넌 곧 수확될 사과야. 어느 과수원에서 출발할지가 네 운명을 바꿔.',
  steps:[
   {type:'route', id:'apple-route', unit:'km',
    q:'과수원에서 <b>진우네 마트</b>까지 노드를 눌러 경로를 그려. 숫자는 이동 거리! <b>푸드 마일리지가 가장 짧은</b> 길을 찾아.',
    nodes:[{id:'C',x:48,y:52,e:'🌎',l:'지구 반대편 과수원',start:1},{id:'K',x:48,y:172,e:'🍎',l:'가까운 지역 과수원',start:1},{id:'A',x:200,y:52,e:'✈️',l:'공항'},{id:'L',x:180,y:112,e:'🚚',l:'물류센터'},{id:'M',x:296,y:160,e:'🛒',l:'진우네 마트',end:1}],
    edges:[['C','A',19000],['A','L',80],['K','L',120],['L','M',30],['K','M',170]],
    badStart:{C:'식품 수입은 이동에 연료와 에너지가 엄청나게 들어.'},
    hint:'출발 과수원을 바꿔 비교해 봐. 물류센터를 거치는 게 더 짧을 수도!',
    fb:'가까운 과수원 → 물류센터 → 마트, 150km! 운송 연료를 아꼈어.'}
  ]},
 {place:'마트 과일 코너', addr:'TO · 진우네 동네 마트',
  intro:'진열대 위야. 진우 엄마가 장을 보러 왔어. 벽에 찢어진 포스터, 손에는 영수증!',
  steps:[
   {type:'num', id:'apple-calc', answer:'7', len:1,
    pre:'<div class="info" style="font-family:Jua;line-height:1.7">🧾 <b>할인 영수증</b><br>🍎 사과 10개 묶음 ······· 9,900원<br>🍎 사과 낱개 ················ 1,500원<br>📝 엄마 메모: "우리 집은 일주일에 사과 <b>3개</b> 먹음. 사과는 일주일 지나면 물러져서 버림"</div>',
    q:'10개 묶음을 사면 일주일 뒤 <b>버려지는 사과는 몇 개</b>일까? 계산기에 입력!',
    hint:'10개 중 일주일 동안 먹는 건 3개.',
    fb:'7개가 버려진다! 싸 보여도 버리는 만큼 손해야.'},
   {type:'choice', id:'apple-buy', q:'그럼 엄마는 어떻게 사야 할까?',
    hint:'먹을 만큼만.',
    opts:[{t:'할인이니까 10개 묶음', fb:'남은 7개는 음식물 쓰레기가 돼.'},
          {t:'먹을 만큼 3개만 산다', ok:true, fb:'<b>Reduce</b>! 먹을 만큼만 사면 음식물 쓰레기가 줄어.'}]}
  ]},
 {place:'냉장고 구석', addr:'AT · 진우네 냉장고 셋째 칸',
  intro:'깜깜해… 냉장고 맨 뒤 구석이야. 점점 시들어 가! 앞을 막은 반찬통들을 밀어서 문까지 나가야 해.',
  steps:[
   {type:'slide', id:'apple-slide',
    q:'칸을 <b>눌러 고른 뒤 화살표로 밀어</b> 길을 만들어. <b>🍎 나</b>를 오른쪽 <b>문</b>까지! 시간이 지날수록 신선도가 떨어진다.',
    hint:'싱크대 쪽 친구가 냉장고 문틈으로 본 메모를 물어봐. 우유가 내려가려면 버터가 비켜 줘야 해.',
    fb:'냉장고 문을 열고 나왔다! 진우가 사과를 꺼내 먹었다. 쓰이지 않는 자원은 가치가 없어 — <b>효용성</b>.'}
  ]},
 {place:'음식물 쓰레기 앞', addr:'TO · 아파트 화단 퇴비함 (?)', claw:true,
  intro:'남은 건 껍질과 씨뿐이야. 진우가 일반 쓰레기 봉투를 집어 들었어…',
  steps:[
   {type:'gate', id:'apple-gate', need:'apple_soil',
    locked:'어디로 가야 하는지 기억나지 않는다. 진우가 껍질을 비닐봉지째 일반 쓰레기 봉투에 넣으려 한다…',
    fatal:'일반 쓰레기 봉투에 섞여 버려진다', ending:'dump', give:['apple_soil'],
    wrong:'비닐봉지째 음식물 쓰레기통으로 굴러간다',
    right:'비닐은 빼고, 껍질과 씨만 퇴비함 쪽으로 굴러간다',
    rightFb:'맞아! 음식물은 이물질 없이 — 썩혀서 흙으로. 퇴비함 표지판: "비밀번호는 흙 속에…"',
    after:'기억이 떠올랐다! 퇴비함 비밀번호는 흙 속에…'},
   {type:'scratch', id:'apple-dig', kind:'soil', need:.55,
    q:'퇴비함 옆 흙을 <b>손가락으로 문질러 파 보자</b>. 흙 층마다 무언가 묻혀 있다!',
    hint:'위에서 아래로, 넓게 파 봐.',
    fb:'흙 속에서 글자 4개를 찾았다!'},
   {type:'word', id:'apple-soil', answer:'SOIL',
    q:'퇴비함 자물쇠: <b>"음식물은 썩혀서 ____(흙)으로"</b> — 흙 속 글자를 위에서부터!',
    hint:'아래 [📜 앞 문제 다시 보기]를 눌러 파낸 흙을 다시 봐. 글자를 위에서 아래 순서로!',
    fb:'<b>Rot</b>! 껍질과 씨는 퇴비가 되어 다시 흙으로. 과수원의 다음 사과를 키울 거야.'}
  ]}
]
};

/* 친구 화면에 보이는 단서 */
var CLUES = [
 {id:'poster', round:1, target:'pet', prefer:'apple', need:'pet-0703', use:'🥤 페트병의 [봉투 필요 없음] 숫자 자물쇠', title:'찢어진 포스터 반쪽',
  html:'<div class="poster torn-l">🌍 세계 일회용 비닐봉지 없는 날<br><span style="font-size:24px">▒▒월 3일</span><small>왼쪽 반이 찢겨 나갔다</small></div>'},
 {id:'fridge', round:2, target:'apple', prefer:'pet', need:'apple-slide', use:'🍎 사과의 냉장고 탈출 (반찬통 밀기)', title:'냉장고 문틈으로 본 것',
  html:'<div class="info">🧊 싱크대에서 냉장고 문틈으로 셋째 칸을 들여다봤다. 사과가 나오려면 이 순서로 밀어야 길이 열린다!<ol class="steps"><li>🧈 <b>버터</b>를 ◀ 왼쪽으로</li><li>🥛 <b>우유</b>를 ▼ 아래로</li><li>🫙 <b>김치통</b>을 ▼ 아래로</li><li>🍎 <b>사과</b>를 ▶ 문까지!</li></ol></div>'},
 {id:'chat', round:2, target:'shirt', prefer:'chair', need:'shirt-hole', use:'👕 티셔츠의 반짇고리 영문 자물쇠', title:'진우의 휴대폰 — 가족 단톡방', chat:true}
];
/* 단톡방: 한 줄 = 3칸 픽셀(1=말풍선). 날짜 하나 = 글자 하나 → H O L E */
var CHAT = [
 {day:'10월 3일', rows:[
  ['101',[['L','티셔츠'],['R','네?']]],
  ['101',[['L','구멍 났대서'],['R','소매요']]],
  ['111',[['L','버리지 말고 가져오너라 할미가 금방 꿰매 주마']]],
  ['101',[['L','새로 사게?'],['R','네…']]],
  ['101',[['L','아까워라'],['R','ㅠㅠ']]]]},
 {day:'10월 4일', rows:[
  ['111',[['L','오늘 또 세탁기 돌렸니? 하루에 세 번은 물이랑 전기 낭비야']]],
  ['101',[['L','빨래는 모아서'],['R','왜요']]],
  ['101',[['L','빨 때마다'],['R','?']]],
  ['101',[['L','섬유 조각이'],['R','헐']]],
  ['111',[['L','옷에서 빠진 미세 플라스틱이 바다로 간대 세제도 적정량만 넣으렴']]]]},
 {day:'10월 5일', rows:[
  ['100',[['L','3만 원으로']]],
  ['100',[['L','새 옷 사면']]],
  ['100',[['L','치킨은 못 먹지']]],
  ['100',[['L','그게 기회비용']]],
  ['111',[['R','알았어요 할머니 그럼 고쳐 입을게요 실이랑 바늘 있죠?']]]]},
 {day:'10월 6일', rows:[
  ['111',[['L','옷도 잘 관리하면 몇 년은 더 입는단다 할미 손재주도 자원이야']]],
  ['100',[['L','내일']]],
  ['111',[['L','새 옷 하나 만드는 데 공장에서 물이랑 염료가 얼마나 드는지 아니']]],
  ['100',[['L','반짇고리']]],
  ['111',[['R','네 할머니 내일 갈게요 그런데 그 상자 비밀번호 뭐였죠?']]]]}
];
var MEMO_OPTS = ['✅ 이번 단계는 무사히 넘겼어. 다음도 부탁해!','⚠️ 한 번 죽었어. 서두르지 말고 잘 읽어 봐.','🔎 단서가 친구 화면에 있었어. 꼭 물어봐!'];
var NEXT_LIFE = {
  pet:  ['👕','투명 페트병 12개가 실이 되어 새 티셔츠로 — <b>Made from: 페트병 12개</b>'],
  shirt:['👜','수거된 티셔츠와 청바지는 가방으로 — 업사이클링'],
  chair:['🪵','분해된 의자는 재생 목재가 되어 새 책상으로'],
  apple:['🌳','껍질과 씨는 퇴비가 되어 과수원의 흙으로']
};

/* ============================== 퍼즐 ============================== */
/* 각 퍼즐: PZ[type] = { html(st,ctx) -> 문자열, bind(st,ctx,api) }
   api: ok(msg, extra), bad(msg, el), die(ending, give), hurt(n), fb(okk,msg), next() */
function q(s,root){ return (root||document).querySelector(s); }
function qa(s,root){ return Array.prototype.slice.call((root||document).querySelectorAll(s)); }
var PZ = {};

PZ.info = { html:function(st){ return st.html+'<button class="wide" id="bInfo">'+st.btn+' ▶</button>'; },
  bind:function(st,c,api){ q('#bInfo').onclick=function(){ api.next(); }; } };

PZ.choice = { html:function(st){ return '<div class="opts">'+st.opts.map(function(o,i){ return '<button class="opt" data-i="'+i+'">'+o.t+'</button>'; }).join('')+'</div>'; },
  bind:function(st,c,api){ qa('#puz .opt').forEach(function(b){ b.onclick=function(){ if(api.locked()) return; var o=st.opts[+b.dataset.i];
    if(o.ending) return api.die(o.ending,[]);
    if(o.ok){ b.classList.add('okk'); api.ok(o.fb); } else { b.classList.add('bad'); b.disabled=true; api.bad(o.fb); } }; }); } };

PZ.multi = { html:function(st){ return '<div class="opts">'+shuffleIdx(st.opts.length,st.id).map(function(i){ return '<button class="opt" data-i="'+i+'">'+st.opts[i].t+'</button>'; }).join('')+'</div><button class="wide mt" id="bChk">확인</button>'; },
  bind:function(st,c,api){ qa('#puz .opt').forEach(function(b){ b.onclick=function(){ b.classList.toggle('sel'); }; });
    q('#bChk').onclick=function(){ if(api.locked()) return; var good=true,cnt=0; qa('#puz .opt').forEach(function(b){ var o=st.opts[+b.dataset.i]; if(!!o.ok!==b.classList.contains('sel')) good=false; else cnt++; });
      if(good) api.ok(st.fb); else api.bad('아직이야! '+st.opts.length+'개 중 '+cnt+'개만 맞았어.', q('#puz')); }; } };

PZ.word = { html:function(st){ return '<div class="lock"><div class="wheels">'+[0,1,2,3].map(function(i){ return '<input maxlength="1" data-i="'+i+'" autocomplete="off" autocapitalize="characters">'; }).join('')+'</div><button class="wide" id="bOpen">🔓 열기</button></div>'; },
  bind:function(st,c,api){ var ins=qa('.wheels input');
    ins.forEach(function(inp,i){ inp.oninput=function(){ inp.value=inp.value.replace(/[^a-zA-Z]/g,'').toUpperCase().slice(-1); if(inp.value&&ins[i+1]) ins[i+1].focus(); };
      inp.onkeydown=function(e){ if(e.key==='Backspace'&&!inp.value&&ins[i-1]) ins[i-1].focus(); if(e.key==='Enter') q('#bOpen').click(); }; });
    q('#bOpen').onclick=function(){ if(api.locked()) return; var w=ins.map(function(x){return x.value;}).join('').toUpperCase(); if(w.length<4) return;
      if(w===st.answer){ tone([440,660,880],.09); api.ok(st.fb, st.gaugePlus?{gaugePlus:st.gaugePlus}:null); }
      else if(st.deaths&&st.deaths[w]) api.die(st.deaths[w],[]);
      else { api.bad('철컥! 열리지 않는다.', q('.lock')); ins.forEach(function(x){x.value='';}); ins[0].focus(); } }; } };

PZ.num = { html:function(st,c){ var h=''; if(st.memoryShow && c.team.memories[st.memoryShow]) h+='<div class="memory">'+MEMORIES[st.memoryShow]+'</div>';
    var n=(st.len||4); return h+'<div class="lock"><div class="screen" id="scr">'+'_'.repeat(n)+'</div><div class="keys">'+[1,2,3,4,5,6,7,8,9].map(function(x){return '<button data-n="'+x+'">'+x+'</button>';}).join('')+'<button data-n="del">⌫</button><button data-n="0">0</button><button class="ent" data-n="ok">OK</button></div></div>'; },
  bind:function(st,c,api){ var val='', n=(st.len||4), scr=q('#scr'); qa('.keys button').forEach(function(b){ b.onclick=function(){ if(api.locked()) return; var k=b.dataset.n;
      if(k==='del') val=val.slice(0,-1); else if(k==='ok'){ if(val.length<n) return; if(val===st.answer){ scr.textContent='OPEN'; api.ok(st.fb); return; } api.bad('삐빅! 틀렸다.', q('.lock')); val=''; }
      else if(val.length<n){ val+=k; tone([520],.04); } scr.textContent=(val+'_'.repeat(n)).slice(0,n); }; }); } };

PZ.order = { html:function(st){ return '<div class="seq" id="seq"></div><div class="opts">'+shuffleIdx(st.items.length,st.id).map(function(i){ return '<button class="opt" data-i="'+i+'">'+st.items[i]+'</button>'; }).join('')+'</div>'; },
  bind:function(st,c,api){ var seq=[]; qa('#puz .opt').forEach(function(b){ b.onclick=function(){ if(api.locked()) return; var i=+b.dataset.i;
      if(st.answer[seq.length]===i){ seq.push(i); b.disabled=true; b.classList.add('okk'); q('#seq').innerHTML=seq.map(function(k){return '<span>'+st.items[k]+'</span>';}).join(''); tone([500+seq.length*80],.05); if(seq.length===st.answer.length) api.ok(st.fb); }
      else { seq=[]; qa('#puz .opt').forEach(function(x){ x.disabled=false; x.classList.remove('okk'); }); q('#seq').innerHTML=''; api.bad('순서가 틀렸다. 처음부터!', q('#puz')); } }; }); } };

PZ.gate = { html:function(st,c){ if(c.team.memories[st.need]) return '<div class="memory">'+MEMORIES[st.need]+'</div><button class="wide" id="bGate">기억을 따라간다 ▶</button>';
    var ops=[['bFatal',st.fatal],['bWrong',st.wrong],['bRight',st.right]].filter(function(o){ return o[1]; }); var ix=shuffleIdx(ops.length,st.id);
    return '<div class="info">'+st.locked+'</div><div class="opts">'+ix.map(function(i){ return '<button class="opt" id="'+ops[i][0]+'">'+ops[i][1]+'</button>'; }).join('')+'</div><p class="muted mt" style="font-size:13px">⚠️ 잘못 고르면 그대로 반송된다. 대신 그 기억은 남는다…</p>'; },
  bind:function(st,c,api){ if(q('#bGate')) q('#bGate').onclick=function(){ api.next(); };
    if(q('#bFatal')) q('#bFatal').onclick=function(){ api.die(st.ending, st.give||[]); };
    if(q('#bWrong')) q('#bWrong').onclick=function(){ api.die(st.ending, st.give||[]); };
    if(q('#bRight')) q('#bRight').onclick=function(){ if(api.locked()) return; S.updateTeam(ME.cls,ME.team,function(t){ if(!t) return undefined; (st.give||[]).forEach(function(m){ t.memories[m]=true; }); return t; }).then(function(){ api.ok(st.rightFb); }); }; } };

PZ.wash = { html:function(){ return '<div class="q">세탁기가 돌아간다! 섬유가 떨어져 나가는 중… <b>진우의 세탁 습관</b>을 바꿔야 멈춘다.</div><div class="washer"><div class="drum spin" id="drum"><span>'+objArt('shirt','scared',60)+'</span></div></div>'
    +'<div class="opts"><button class="opt" data-i="0">냄새날까 봐 한 번 더 돌린다</button><button class="opt" data-i="1">세제를 두 배로 넣어 더 깨끗하게!</button><button class="opt" data-i="2">빨래는 모아서 한 번에, 세제는 적정량만</button></div>'; },
  bind:function(st,c,api){ var speed=1, stopped=false; vignette(true);
    var timer=setInterval(function(){ if(stopped||q('.modal')||q('.ending')) return; api.hurt(2*speed,'wash'); },1000); api.timer(timer);
    qa('#puz .opt').forEach(function(b){ b.onclick=function(){ if(stopped) return; var i=+b.dataset.i;
      if(i===2){ stopped=true; clearInterval(timer); vignette(false); q('#drum').classList.remove('spin','fast'); b.classList.add('okk'); api.ok('세탁기가 멈췄다! 빨래는 모아서, 세제는 적정량. 물·전기·미세 플라스틱을 모두 줄였어.'); }
      else { speed++; q('#drum').classList.add('fast'); b.classList.add('bad'); b.disabled=true; api.bad(i===0?'세탁 횟수가 늘수록 섬유가 더 빨리 부서져!':'세제가 많으면 물이 오염되고 헹굼도 늘어나!'); } }; }); } };

/* 돋보기 */
PZ.lens = { html:function(st){ var g='<div class="prods">'+st.prods.map(function(p,i){ return '<div class="prod" data-i="'+i+'"><div class="sil">'+p.sil+'</div><div class="mk">♲<br>'+p.mk+'</div></div>'; }).join('')+'</div>';
    return '<div class="lensbox" id="lb"><div class="lensbase">'+g+'</div><div class="lens" id="lens"><div class="lensin" id="lensin"><div class="lensbase">'+g+'</div></div></div></div><p class="muted" style="font-size:12px;margin-top:6px">🔍 손가락(마우스)을 움직이면 돋보기가 따라와요.</p>'; },
  bind:function(st,c,api){ var lb=q('#lb'), lens=q('#lens'), inner=q('#lensin'), Z=3, R=65;
    inner.style.width=lb.clientWidth+'px';
    function mv(e){ var r=lb.getBoundingClientRect(); var x=e.clientX-r.left, y=e.clientY-r.top; lens.style.left=(x-R)+'px'; lens.style.top=(y-R)+'px'; inner.style.transform='translate('+(R-x*Z)+'px,'+(R-y*Z)+'px) scale('+Z+')'; }
    lb.addEventListener('pointermove',mv); lb.addEventListener('pointerdown',mv);
    qa('#lb > .lensbase .prod').forEach(function(d){ d.onclick=function(){ if(api.locked()) return; var p=st.prods[+d.dataset.i];
      if(p.ok){ d.classList.add('pick'); api.ok(st.fb); } else api.bad('그건 「'+p.mk.replace('<br>',' ')+'」 표시야. 나랑은 달라!', d); }; }); } };

/* 파이프 */
var PIPE_BASE={I:[0,2],L:[0,1],T:[0,1,2]};
function pipeDirs(t){ return PIPE_BASE[t.t].map(function(d){ return (d+t.rot)%4; }); }
function pipeSvg(t){ var p={I:'M50 0V100',L:'M50 0V50H100',T:'M50 0V100M50 50H100'}[t.t];
  return '<svg viewBox="0 0 100 100" style="transform:rotate('+(t.rot*90)+'deg)"><path d="'+p+'" stroke="#2b1d12" stroke-width="30" fill="none" stroke-linecap="square"/><path d="'+p+'" class="water" stroke="'+(t.wet?'#4aa3df':'#bba88e')+'" stroke-width="18" fill="none" stroke-linecap="square"/></svg>'; }
function newPipes(){ var G=[], types='ILTILTLITLIT', k=0, ch={'1,1':'S','2,1':'L','2,2':'O','2,3':'W','0,0':'F','0,2':'A','3,1':'S','3,3':'T'};
  for(var r=0;r<4;r++){ G.push([]); for(var c=0;c<4;c++){ G[r].push({t:types[(r*4+c+3)%types.length], rot:Math.floor(Math.random()*4), ch:ch[r+','+c]||''}); } }
  G[1][0].t='I'; G[1][1].t='L'; G[2][1].t='L'; G[2][2].t='I'; G[2][3].t='I';
  if(pipeFlow(G).ok){ G[2][2].rot=0; G[1][1].rot=1; } return G; }
function pipeFlow(G){ var D=[[-1,0],[0,1],[1,0],[0,-1]]; G.forEach(function(row){ row.forEach(function(t){ t.wet=false; }); });
  var start=G[1][0]; if(pipeDirs(start).indexOf(3)<0) return {ok:false};
  var st=[[1,0]], seen={'1,0':1}; start.wet=true; var ok=false;
  while(st.length){ var cur=st.pop(), t=G[cur[0]][cur[1]];
    pipeDirs(t).forEach(function(d){ var nr=cur[0]+D[d][0], nc=cur[1]+D[d][1];
      if(cur[0]===2&&cur[1]===3&&d===1) ok=true;
      if(nr<0||nr>3||nc<0||nc>3) return; var n=G[nr][nc]; if(pipeDirs(n).indexOf((d+2)%4)<0) return;
      if(!seen[nr+','+nc]){ seen[nr+','+nc]=1; n.wet=true; st.push([nr,nc]); } }); }
  return {ok:ok}; }
PZ.pipes = { html:function(st,c){ c.L.pipes=c.L.pipes||newPipes(); pipeFlow(c.L.pipes);
    return '<div class="pipewrap"><div class="side">'+[0,1,2,3].map(function(r){ return r===1?'<div class="src">염색<br>폐수 ▶</div>':'<div></div>'; }).join('')+'</div><div class="pipes" id="pp"></div><div class="side">'+[0,1,2,3].map(function(r){ return r===0?'<div class="river">🐟<br>강</div>':(r===2?'<div class="tank">정화조</div>':'<div></div>'); }).join('')+'</div></div>'; },
  bind:function(st,c,api){ var G=c.L.pipes;
    function draw(){ q('#pp').innerHTML=G.map(function(row,r){ return row.map(function(t,cc){ return '<div class="tile '+(t.wet?'wet':'')+'" data-r="'+r+'" data-c="'+cc+'">'+pipeSvg(t)+'<span class="ch">'+t.ch+'</span></div>'; }).join(''); }).join('');
      qa('#pp .tile').forEach(function(el){ el.onclick=function(){ if(api.locked()) return; var t=G[+el.dataset.r][+el.dataset.c]; t.rot=(t.rot+1)%4; tone([300+Math.random()*80],.03); var f=pipeFlow(G); draw(); if(f.ok){ api.ok(st.fb); } }; }); }
    draw(); c.L.cheat=function(){ G[1][0].rot=1; G[1][1].rot=2; G[2][1].rot=0; G[2][2].rot=1; G[2][3].rot=1; pipeFlow(G); draw(); api.ok(st.fb); }; } };

/* 지도 경로 */
function routeBest(st){ var best=Infinity; var adj={}; st.edges.forEach(function(e){ (adj[e[0]]=adj[e[0]]||[]).push([e[1],e[2]]); (adj[e[1]]=adj[e[1]]||[]).push([e[0],e[2]]); });
  var end=st.nodes.filter(function(n){return n.end;})[0].id;
  function dfs(n,d,seen){ if(d>=best) return; if(n===end){ best=d; return; } (adj[n]||[]).forEach(function(x){ if(!seen[x[0]]){ seen[x[0]]=1; dfs(x[0],d+x[1],seen); delete seen[x[0]]; } }); }
  st.nodes.filter(function(n){return n.start;}).forEach(function(s){ var seen={}; seen[s.id]=1; dfs(s.id,0,seen); }); return best; }
function edgeW(st,a,b){ var w=null; st.edges.forEach(function(e){ if((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a)) w=e[2]; }); return w; }
PZ.route = { html:function(st){ return '<div class="mapbox"><svg viewBox="0 0 340 215" id="map"></svg></div><div class="pathbar" id="pbar"></div><div class="row"><button class="alt small" id="bRst">↺ 다시 긋기</button><button class="small" id="bGo">🚚 이 경로로 배송</button></div>'; },
  bind:function(st,c,api){ var path=[]; var N={}; st.nodes.forEach(function(n){ N[n.id]=n; }); var best=routeBest(st);
    function tot(){ var s=0; for(var i=1;i<path.length;i++) s+=edgeW(st,path[i-1],path[i]); return s; }
    function inPath(a,b){ for(var i=1;i<path.length;i++){ if((path[i-1]===a&&path[i]===b)||(path[i-1]===b&&path[i]===a)) return true; } return false; }
    function draw(){ var s='<rect width="340" height="215" fill="#eef6e9"/><path d="M0 190Q90 160 170 190T340 180V215H0Z" fill="#dcebcf"/>';
      st.edges.forEach(function(e){ var a=N[e[0]], b=N[e[1]], on=inPath(e[0],e[1]); s+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+(on?'#ff5a3c':'#2b1d12')+'" stroke-width="'+(on?6:2.5)+'" stroke-dasharray="'+(on?'':'6 5')+'"/>';
        var mx=(a.x+b.x)/2, my=(a.y+b.y)/2; var lab=e[2].toLocaleString(); s+='<rect x="'+(mx-lab.length*4-6)+'" y="'+(my-10)+'" width="'+(lab.length*8+12)+'" height="19" rx="4" fill="#fffdf7" stroke="#2b1d12" stroke-width="1.5"/><text x="'+mx+'" y="'+(my+4)+'" text-anchor="middle" font-family="Jua" font-size="12" fill="#2b1d12">'+lab+'</text>'; });
      st.nodes.forEach(function(n){ var on=path.indexOf(n.id)>=0; s+='<g class="node" data-id="'+n.id+'"><circle cx="'+n.x+'" cy="'+n.y+'" r="22" fill="'+(on?'#fff3b0':(n.end?'#d7ecf7':'#fffdf7'))+'" stroke="#2b1d12" stroke-width="'+(on?4:2.5)+'"/><text x="'+n.x+'" y="'+(n.y+7)+'" text-anchor="middle" font-size="20">'+n.e+'</text><text x="'+n.x+'" y="'+(n.y<90?n.y-28:n.y+38)+'" text-anchor="middle" font-family="Jua" font-size="11" fill="#2b1d12">'+n.l+'</text></g>'; });
      q('#map').innerHTML=s; q('#pbar').innerHTML=path.length? path.map(function(id){ return '<span>'+N[id].e+' '+N[id].l+'</span>'; }).join(' → ')+' <b style="margin-left:auto">합계 '+tot().toLocaleString()+' '+st.unit+'</b>' : '<span class="muted" style="background:none;border:none">출발지를 눌러 시작!</span>';
      qa('#map .node').forEach(function(g){ g.onclick=function(){ if(api.locked()) return; var id=g.dataset.id;
        if(path.length && path[path.length-1]===id){ path.pop(); return draw(); }
        if(!path.length){ if(!N[id].start){ fb(false,'출발지(맨 왼쪽)부터 눌러!'); return; } path=[id]; return draw(); }
        if(path.indexOf(id)>=0) return; if(edgeW(st,path[path.length-1],id)==null){ fb(false,'길이 이어져 있지 않아!'); return; } path.push(id); tone([440+path.length*40],.04); draw(); }; }); }
    draw(); q('#bRst').onclick=function(){ path=[]; draw(); };
    q('#bGo').onclick=function(){ if(api.locked()) return; if(!path.length||!N[path[path.length-1]].end){ fb(false,'도착지까지 경로를 이어 줘!'); return; }
      if(tot()===best) api.ok(st.fb); else api.bad((st.badStart&&st.badStart[path[0]]||'더 적은 길이 있어!')+' (지금 '+tot().toLocaleString()+' '+st.unit+')', q('.mapbox')); };
    c.L.cheat=function(){ path=st.solve||[]; api.ok(st.fb); }; } };

/* 저울 */
PZ.scale = { html:function(st){ return '<div class="scale"><div class="post"></div><div class="base"></div><div class="beam" id="beam"><div class="pan l" id="panL"></div><div class="pan r">💰<br>'+st.budget.toLocaleString()+'원</div></div></div>'
    +'<div class="sum"><span id="sP">합계 0원</span><span id="sS">만족 0점</span></div><div class="items">'+st.items.map(function(it,i){ return '<div class="item" data-i="'+i+'">'+it.e+' '+it.n+'<small>'+it.p.toLocaleString()+'원 · 만족 '+it.s+'점</small></div>'; }).join('')+'</div><button class="wide mt" id="bDec">⚖️ 이 조합으로 결정</button>'; },
  bind:function(st,c,api){ var on={}; var best=0; var n=st.items.length;
    for(var m=1;m<(1<<n);m++){ var p=0,s=0; for(var i=0;i<n;i++) if(m&(1<<i)){ p+=st.items[i].p; s+=st.items[i].s; } if(p<=st.budget&&s>best) best=s; }
    function upd(){ var p=0,s=0,em=''; st.items.forEach(function(it,i){ if(on[i]){ p+=it.p; s+=it.s; em+=it.e; } });
      q('#panL').innerHTML=em; var ang=Math.max(-16,Math.min(16,(st.budget-p)/st.budget*-30)); if(!p) ang=12; q('#beam').style.transform='rotate('+(-ang)+'deg)';
      q('#sP').innerHTML='합계 '+(p>st.budget?'<b class="over">'+p.toLocaleString()+'원 (초과!)</b>':p.toLocaleString()+'원'); q('#sS').textContent='만족 '+s+'점'; return {p:p,s:s}; }
    qa('.item').forEach(function(d){ d.onclick=function(){ var i=+d.dataset.i; on[i]=!on[i]; d.classList.toggle('on',!!on[i]); tone([380],.04); upd(); }; });
    upd(); q('#bDec').onclick=function(){ if(api.locked()) return; var r=upd(); if(r.p>st.budget) return api.bad('3만 원을 넘었어!', q('.scale'));
      if(r.s===best) api.ok(st.fb); else api.bad('만족 '+r.s+'점… 더 만족스러운 조합이 있어!', q('.items')); }; } };

/* 물물교환 */
PZ.trade = { html:function(st){ return '<div class="hand"><span>진우 손에:</span><span id="hold">'+st.start+'</span><span class="chain" id="chain"></span></div><div class="posts">'
    +shuffleIdx(st.posts.length,st.id).map(function(i){ var p=st.posts[i]; return '<div class="post-card" data-i="'+i+'"><div class="who">📌 '+p.who+'</div><b>드려요</b> '+p.give+' &nbsp;·&nbsp; <b>원해요</b> '+p.want+'</div>'; }).join('')+'</div>'; },
  bind:function(st,c,api){ var hold=st.start, chain=[st.start];
    qa('.post-card').forEach(function(d){ d.onclick=function(){ if(api.locked()||d.classList.contains('used')) return; var p=st.posts[+d.dataset.i];
      if(p.trap) return api.bad('🚨 공짜라며 <b>개인 정보</b>부터 달라는 글은 위험해! 중고 거래에서 개인 정보는 최소한만.', d);
      if(p.want!==hold) { fb(false,p.who+'은(는) '+p.want+'을(를) 원해. 진우는 지금 '+hold+'을(를) 들고 있어.'); d.classList.add('shake'); setTimeout(function(){ d.classList.remove('shake'); },400); return; }
      hold=p.give; chain.push(p.give); d.classList.add('used'); tone([500,700],.06); q('#hold').textContent=hold; q('#chain').textContent=chain.length-1+'번 교환';
      if(hold===st.goal) api.ok(st.fb); else fb(true,'교환 성공! 이제 '+hold+'을(를) 원하는 사람을 찾아.'); }; }); } };

/* 손전등 */
var KITCHEN='<svg viewBox="0 0 400 300" class="ksvg"><rect width="400" height="300" fill="#e9dcc4"/><g stroke="#6b4f2e" stroke-width="3"><rect x="18" y="10" width="90" height="62" fill="#2c3e66"/><path d="M63 10V72M18 41H108"/></g><circle cx="38" cy="26" r="8" fill="#f5e9a8"/><circle cx="85" cy="56" r="1.5" fill="#fff"/><circle cx="95" cy="22" r="1.2" fill="#fff"/><path d="M14 6h12v70h-12z" fill="#d86a5a"/><path d="M100 6h12v70h-12z" fill="#d86a5a"/><rect x="10" y="4" width="106" height="4" rx="2" fill="#6b4f2e"/><g stroke="#6b4f2e" stroke-width="2.5" fill="#c98f5a"><rect x="130" y="8" width="60" height="66"/><rect x="190" y="8" width="60" height="66"/><rect x="250" y="8" width="60" height="66"/></g><g fill="#6b4f2e"><circle cx="182" cy="60" r="3"/><circle cx="198" cy="60" r="3"/><circle cx="258" cy="60" r="3"/></g><rect x="96" y="104" width="222" height="66" fill="#f3ede2"/><g stroke="#d8ccb6" stroke-width="1.5"><path d="M96 126H318M96 148H318"/><path d="M118 104V170M140 104V170M162 104V170M184 104V170M206 104V170M228 104V170M250 104V170M272 104V170M294 104V170"/></g><rect x="12" y="118" width="80" height="6" fill="#8a5a33"/><rect x="18" y="80" width="28" height="38" fill="#f2c94c" stroke="#8a5a33" stroke-width="2"/><rect x="21" y="84" width="22" height="8" fill="#e8743b"/><circle cx="32" cy="110" r="4" fill="#e8743b"/><text id="kl0" class="kl" x="32" y="106" text-anchor="middle" font-size="15" fill="#c9792c">R</text><g stroke="#5c4a36" stroke-width="1.5"><rect x="50" y="100" width="10" height="18" fill="#c85a3a"/><rect x="62" y="96" width="10" height="22" fill="#e6d29a"/><rect x="74" y="102" width="10" height="16" fill="#7aa35a"/></g><g fill="#5c4a36"><rect x="50" y="97" width="10" height="4"/><rect x="62" y="93" width="10" height="4"/><rect x="74" y="99" width="10" height="4"/></g><rect x="140" y="88" width="160" height="4" rx="2" fill="#8b8f94"/><g stroke="#8b8f94" stroke-width="2.5" fill="none"><path d="M160 92q-5 6 0 10"/><path d="M250 92q-5 6 0 10"/><path d="M280 92q-5 6 0 10"/></g><g stroke="#5f656b" stroke-width="3" fill="#9aa3aa"><path d="M160 102v26" fill="none"/><ellipse cx="160" cy="132" rx="8" ry="5"/><path d="M250 102v22" fill="none"/><rect x="243" y="124" width="14" height="12" rx="2"/><path d="M280 102v18" fill="none"/><path d="M274 120q6 22 12 0" /></g><text id="kl3" class="kl" x="214" y="104" text-anchor="middle" font-size="19" fill="#8b8f94">S</text><g stroke="#5f656b" stroke-width="3" fill="#b07a48"><path d="M214 106v20" fill="none"/><rect x="207" y="126" width="14" height="16" rx="3"/></g><text id="kl1" class="kl" x="262" y="164" text-anchor="middle" font-size="14" fill="#c9b99c">E</text><rect x="0" y="168" width="318" height="10" fill="#7a5a3c"/><rect x="0" y="178" width="318" height="76" fill="#b07a48"/><g stroke="#7a5a3c" stroke-width="2.5" fill="none"><rect x="104" y="184" width="64" height="64"/><rect x="172" y="184" width="64" height="64"/><rect x="240" y="184" width="72" height="64"/></g><g fill="#7a5a3c"><rect x="130" y="196" width="12" height="3"/><rect x="198" y="196" width="12" height="3"/><rect x="270" y="196" width="12" height="3"/></g><rect x="122" y="166" width="78" height="6" rx="2" fill="#6c7a84"/><path d="M164 168V146q0-10 10-10t10 10v6" fill="none" stroke="#9aa3aa" stroke-width="5" stroke-linecap="round"/><rect x="156" y="162" width="16" height="6" fill="#9aa3aa"/><rect x="210" y="156" width="48" height="12" fill="none" stroke="#8b8f94" stroke-width="2"/><g fill="#fffdf7" stroke="#b9c2c8" stroke-width="1.5"><ellipse cx="220" cy="150" rx="5" ry="14"/><ellipse cx="232" cy="150" rx="5" ry="14"/><ellipse cx="244" cy="150" rx="5" ry="14"/></g><rect x="280" y="148" width="18" height="20" fill="#c85a3a" stroke="#7a3a2a" stroke-width="2"/><path d="M289 148c-10-14-14-20-4-26M289 148c4-16 12-22 18-20M289 148c0-12-2-22 0-28" stroke="#3f8a4e" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="10" y="178" width="88" height="74" fill="#3d3f45"/><rect x="20" y="198" width="68" height="44" fill="#22252a" stroke="#6c7a84" stroke-width="2"/><rect x="20" y="188" width="68" height="4" rx="2" fill="#9aa3aa"/><g fill="#9aa3aa"><circle cx="24" cy="183" r="2.5"/><circle cx="36" cy="183" r="2.5"/><circle cx="72" cy="183" r="2.5"/><circle cx="84" cy="183" r="2.5"/></g><rect x="28" y="148" width="44" height="20" rx="3" fill="#6c7a84" stroke="#3d3f45" stroke-width="2"/><rect x="24" y="144" width="52" height="5" rx="2" fill="#3d3f45"/><rect x="46" y="138" width="8" height="6" rx="2" fill="#3d3f45"/><path d="M40 190h24v38h-24z" fill="#e86a5a"/><g stroke="#f6c7bf" stroke-width="2"><path d="M40 200h24M40 222h24"/></g><text id="kl4" class="kl" x="52" y="217" text-anchor="middle" font-size="13" fill="#f3a89c">E</text><rect x="322" y="78" width="72" height="174" rx="5" fill="#dfe6ea" stroke="#8a9aa4" stroke-width="2.5"/><path d="M322 138H394" stroke="#8a9aa4" stroke-width="2.5"/><g fill="#8a9aa4"><rect x="384" y="100" width="4" height="26" rx="2"/><rect x="384" y="150" width="4" height="40" rx="2"/></g><circle cx="372" cy="96" r="5" fill="#d23a2a"/><rect x="334" y="152" width="22" height="26" fill="#fffdf7" stroke="#b9c2c8" transform="rotate(-6 345 165)"/><path d="M338 160h14M338 166h12M338 172h10" stroke="#b9c2c8" stroke-width="1.5"/><rect x="360" y="200" width="10" height="10" fill="#f2c94c"/><circle cx="340" cy="104" r="4" fill="#3f9d5d"/><text id="kl2" class="kl" x="356" y="128" text-anchor="middle" font-size="17" fill="#3f7fd0">U</text><rect x="0" y="252" width="400" height="48" fill="#a7794c"/><g stroke="#8a6238" stroke-width="2"><path d="M0 268H400M0 284H400M60 252v16M160 268v16M260 252v16M340 268v16M100 284v16M220 284v16"/></g><rect x="300" y="226" width="18" height="26" rx="2" fill="#6c7a84"/><rect x="298" y="222" width="22" height="5" rx="2" fill="#4a5258"/></svg>';
PZ.flash = { html:function(st){ if(st.kitchen) return '<div class="dark kitchen" id="dk">'+KITCHEN+st.letters.map(function(l,i){ return '<span class="hl hit" data-i="'+i+'" style="left:'+l.x+'%;top:'+l.y+'%"></span>'; }).join('')+'<div class="shade"></div></div>'
      +'<div class="found" id="fd">'+st.word.split('').map(function(){ return '<span></span>'; }).join('')+'</div>';
    return '<div class="dark" id="dk">'+st.deco.map(function(d){ return '<span class="it" style="left:'+d.x+'%;top:'+d.y+'%">'+d.e+'</span>'; }).join('')
    +st.letters.map(function(l,i){ return '<span class="hl" data-i="'+i+'" style="left:'+l.x+'%;top:'+l.y+'%">'+l.ch+'</span>'; }).join('')+'<div class="shade"></div></div>'
    +'<div class="found" id="fd">'+st.word.split('').map(function(){ return '<span></span>'; }).join('')+'</div>'; },
  bind:function(st,c,api){ var dk=q('#dk'); var got={};
    function mv(e){ var r=dk.getBoundingClientRect(); dk.style.setProperty('--x',(e.clientX-r.left)+'px'); dk.style.setProperty('--y',(e.clientY-r.top)+'px'); }
    dk.addEventListener('pointermove',mv); dk.addEventListener('pointerdown',mv);
    function paint(){ var slots=qa('#fd span'); var pool=Object.keys(got).map(function(i){ return st.letters[i].ch; });
      st.word.split('').forEach(function(ch,k){ var j=pool.indexOf(ch); if(j>=0){ slots[k].textContent=ch; slots[k].classList.add('g'); pool.splice(j,1); } else { slots[k].textContent=''; slots[k].classList.remove('g'); } }); }
    qa('.hl').forEach(function(h){ h.onclick=function(){ if(api.locked()||got[h.dataset.i]) return; got[h.dataset.i]=1; h.classList.add('got'); var kl=document.getElementById('kl'+h.dataset.i); if(kl) kl.classList.add('got'); SFX.pop(); paint();
      if(Object.keys(got).length===st.letters.length){ if(st.kitchen){ setTimeout(function(){ dk.classList.add('lit'); noise(.05,2500,.35); tone([1200],.03,'square'); },350); setTimeout(function(){ api.ok('💡 딸깍! 정전이 풀리고 부엌 불이 켜졌다. '+st.fb); },1100); } else api.ok(st.fb); } }; }); } };

/* 멀티탭 (1줄, 누르면 양옆도 같이) */
PZ.lights = { html:function(st){ return '<div class="strip"><div class="plug">🔌</div><div class="socks" id="g3"></div></div><div class="watt"><span>현재 사용 전력</span><b id="wt">0W</b></div><div class="wbar"><b id="wb"></b></div>'
    +'<div class="row mt" style="gap:8px"><button class="alt small" id="lReset">↺ 처음 상태로</button><button class="alt small" id="lTip">👉 어디 누를지 콕!</button></div>'; },
  bind:function(st,c,api){ var N=st.devs.length, on=c.L.lights;
    function press(s,i){ [i-1,i,i+1].forEach(function(k){ if(k>=0&&k<N) s[k]=!s[k]; }); }
    function startState(){ var a=[]; for(var i=0;i<N;i++) a.push(false); c.L.lightsStart.forEach(function(k){ press(a,k); }); return a; }
    if(!on){ var picks; do{ picks=shuffle([0,1,2,3,4,5].slice(0,N)).slice(0,2).sort(); }while(picks[1]-picks[0]<2);
      c.L.lightsStart=picks; c.L.pressed=[]; on=c.L.lights=startState(); }
    c.L.pressed=c.L.pressed||[];
    var max=st.devs.reduce(function(a,d){return a+d[2];},0), tip=-1;
    function need(){ var n={}; c.L.lightsStart.forEach(function(k){ n[k]=!n[k]; }); c.L.pressed.forEach(function(k){ n[k]=!n[k]; }); return Object.keys(n).filter(function(k){return n[k];}).map(Number); }
    function done(){ return on.every(function(x){return !x;}); }
    function draw(flash){ q('#g3').innerHTML=st.devs.map(function(d,i){ return '<button class="sk '+(on[i]?'on ':'')+(i===tip?'tip ':'')+(flash&&flash.indexOf(i)>=0?'fl':'')+'" data-i="'+i+'"><i></i><em>'+d[0]+'</em><span>'+d[1]+'</span></button>'; }).join('');
      var w=0; st.devs.forEach(function(d,i){ if(on[i]) w+=d[2]; }); q('#wt').textContent=w.toLocaleString()+'W'; q('#wb').style.width=(w/max*100)+'%';
      qa('#g3 .sk').forEach(function(b){ b.onclick=function(){ if(api.locked()) return; var i=+b.dataset.i; press(on,i); c.L.pressed.push(i); tip=-1; tone([on[i]?700:350],.04); draw([i-1,i,i+1]); if(done()) api.ok(st.fb); }; }); }
    q('#lReset').onclick=function(){ if(api.locked()) return; c.L.pressed=[]; on=c.L.lights=startState(); tip=-1; draw(); };
    q('#lTip').onclick=function(){ if(api.locked()) return; var n=need(); if(!n.length) return; tip=n[0]; draw(); tone([523,784],.06); };
    draw(); c.L.cheat=function(){ need().forEach(function(k){ press(on,k); c.L.pressed.push(k); }); draw(); if(done()) api.ok(st.fb); }; } };

/* 냉장고 슬라이딩 */
function slideInit(){ return [
  {id:'apple',l:'🍎 나',r:1,c:0,n:2,d:'h',bg:'#ffcfd2',me:1},{id:'milk',l:'🥛',r:0,c:2,n:2,d:'v',bg:'#fff3b0'},{id:'kimchi',l:'🫙',r:1,c:3,n:2,d:'v',bg:'#d7e3ff'},
  {id:'banchan',l:'🍱 반찬통',r:0,c:3,n:2,d:'h',bg:'#cdeccf'},{id:'ketchup',l:'🥫 케첩',r:2,c:0,n:2,d:'h',bg:'#fde2c4'},{id:'butter',l:'🧈 버터',r:3,c:1,n:2,d:'h',bg:'#e8dcff'}]; }
