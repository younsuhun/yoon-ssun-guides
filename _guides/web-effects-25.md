---
주소: web-effects-25
제목: 클로드 코드 스킬 하나로 웹사이트에 움직이는 효과 넣기 (효과 25개)
AI: Claude Code
주제: 웹 디자인
검색어: 테이스트 스킬, taste-skill, 웹 효과, 효과, 디자인, 구슬, 빛줄기, 지구본
문제: 사이트 첫 화면이 밋밋한데, 움직이는 효과를 직접 만들 줄 모를 때
해결: taste-skill을 설치하고 효과 이름만 대면 클로드 코드가 사이트에 넣어 줍니다. 효과 25개가 각각 어떤 사이트에 어울리는지, 그대로 붙여넣을 문장까지 모았습니다.
업데이트: 2026-12-06
공식: https://github.com/Leonxlnx/taste-skill
본문형식: HTML 섹션
단계수: 2
---
## 화면이 안 움직이면 먼저 확인하세요
<p>이 글에는 실제로 움직이는 예시 화면이 들어 있는데요. 기기에 <strong>‘동작 줄이기’</strong>(애니메이션 끄기) 설정이 켜져 있으면 효과가 한 장면으로 멈춰 보입니다. 고장 난 거 아니냐고요? 아닙니다. 효과가 그 설정을 따르도록 만들어져 있습니다.</p>
<p>저도 맥에 이 설정이 켜져 있어서 처음엔 사진인 줄 알았는데요. 아무리 봐도 안 움직이더라고요.... 끄고 새로 고침하니까 바로 움직였습니다!</p>
<h3>확인하는 법</h3>
<ol>
<li>아래 <a href="#s5">릴스에 나온 사이트 5개</a>로 내려가 첫 화면의 구를 5초쯤 보세요.</li>
<li>구 안의 무늬가 천천히 돌면 그대로 읽으시면 됩니다.</li>
<li>전혀 안 움직이면 아래에서 내 기기를 골라 설정을 바꾸고, 이 페이지를 새로 고침하세요.</li>
</ol>
<details class="install-option"><summary>맥</summary>
<p>macOS 26 이후: <strong>사과 메뉴 → 시스템 설정 → 손쉬운 사용 → 동작 → 동작 줄이기</strong>를 끄세요.</p>
<p>macOS 15까지: <strong>시스템 설정 → 손쉬운 사용 → 디스플레이 → 동작 줄이기</strong>를 끄세요.</p>
<p>못 찾으면 시스템 설정 맨 위 검색칸에 ‘동작 줄이기’를 입력하세요.</p>
</details>
<details class="install-option"><summary>윈도우</summary>
<p>윈도우 11: <strong>설정 → 접근성 → 시각 효과 → 애니메이션 효과</strong>를 켜세요.</p>
<p>윈도우 10: <strong>설정 → 접근성 → 디스플레이 → Windows에서 애니메이션 표시</strong>를 켜세요.</p>
<p>윈도우는 맥과 반대로 스위치를 <strong>켜야</strong> 움직입니다. 저는 맥을 써서 윈도우 화면은 직접 확인하지 못했는데요. 메뉴 이름이 조금 다를 수 있습니다.</p>
</details>
<details class="install-option"><summary>아이폰</summary>
<p><strong>설정 → 손쉬운 사용 → 동작 → 동작 줄이기</strong>를 끄세요.</p>
</details>
<details class="install-option"><summary>안드로이드</summary>
<p><strong>설정 → 접근성 → 색상 및 모션 → 애니메이션 삭제</strong>를 끄세요. 기기 회사에 따라 메뉴 이름이 다를 수 있습니다.</p>
</details>
<p>다 읽은 뒤에는 원래대로 돌려 두셔도 됩니다.</p>
<p><small>출처: Apple 지원 ‘Mac에서 화면 동작 사용자화하기’, ‘iPhone에서 화면 움직임 줄이기’, Google 접근성 고객센터 ‘텍스트 및 디스플레이 설정 변경’, MDN ‘prefers-reduced-motion’(윈도우·맥 버전별 경로, 영어 문서). 2026-12-06 확인. 맥은 직접 해 봤습니다.</small></p>

## 먼저, 이런 사이트에만 쓰세요
<p>이 효과들은 <strong>AI·소프트웨어·개발 도구·게임·기술 제품</strong> 사이트용입니다. 제 생각이 아니라, 만든 사람이 스킬 규칙에 그렇게 적어 놨더라고요.</p>
<p>아래 사이트에는 쓰지 말라고 적혀 있는데요. 사진, 글자, 단색으로 채우는 쪽이 낫다는 이유입니다.</p>
<ul><li>카페·식당·숙소·가게</li><li>일반 상품 브랜드</li><li>서비스 회사·에이전시·스튜디오</li></ul>
<p>예쁜데 그냥 넣으면 안 되냐고요? 넣어 달라고 하면 넣어 주긴 합니다. 카페 사이트로 직접 해 봤습니다(<a href="#s4">아래 시험</a>). 다만 만든 사람은 권하지 않습니다.</p>
<p><small>출처: taste-skill <code>references/effects-usage.md</code> “The gate (house rule 8)”. 2026-12-06에 설치된 2.5.1판 파일을 직접 열어 확인했습니다.</small></p>

## 설치하기
<p><a href="https://github.com/Leonxlnx/taste-skill">taste-skill</a>은 깃허브 별 126,052개(2026-12-06 기준), MIT 라이선스로 공개된 무료 스킬입니다. API 키도 필요 없습니다.</p>
<p><strong>클로드 코드 대화 입력창</strong>에 아래 두 줄을 한 줄씩 붙여넣으세요. 한 줄 넣을 때마다 엔터를 누르세요.</p>
<div class="cmd"><code>/plugin marketplace add Leonxlnx/taste-skill</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>/plugin install taste-skill@taste-skill</code><button class="copy" type="button" data-copy>복사</button></div>
<aside class="writing-check"><strong>필요한 것</strong><p>Node 22 이상, 그리고 크롬·엣지·크로미움 중 하나가 컴퓨터에 있어야 합니다. 없으면 클로드 코드에 “Node 22 이상이 깔려 있는지 확인해 줘”라고 물어보세요.</p></aside>
<p><small>출처: taste-skill README 99줄(조건), 107~108줄(설치 명령).</small></p>

## 효과 하나 붙이기
<ol>
<li>내 사이트 폴더에서 클로드 코드를 여세요.</li>
<li>아래 <a href="#s6">효과 25개</a>에서 하나를 고르세요.</li>
<li>그 효과의 붙여넣기 문장을 복사해 클로드 코드에 넣으세요.</li>
<li>클로드 코드에 “브라우저에서 볼 수 있게 띄워 줘”라고 부탁해 확인하세요.</li>
</ol>
<h3>문장은 이렇게 쓰세요</h3>
<p>문장 쓰는 법이 두 가지인데요. 결과가 꽤 다릅니다.</p>
<p><strong>① 효과 이름과 자리를 콕 집기.</strong> 이미 사이트가 있고 효과 하나만 얹고 싶을 때 씁니다. 이 글의 붙여넣기 문장이 전부 이 방식입니다.</p>
<div class="cmd"><code>taste-skill 효과 `효과 이름`을 [첫 화면 배경 / 첫 화면 오른쪽 칸 / 카드 묶음 배경 / 맨 아래 띠]에 넣어 줘. 제목이 있는 [왼쪽]은 잔잔하게 비워 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
<p>이름을 대면 업종 규칙은 건너뜁니다. 정말이냐고요? 가짜 카페 사이트를 만들어서 구슬을 넣어 달라고 해 봤는데요. 말리지 않고 1분 10초 만에 넣어 주더라고요.... 답 맨 끝에 “카페 같은 사이트에는 이 효과를 쓰지 않습니다” 한 줄만 붙었습니다. 그러니까 어울리는지는 내가 판단해야 합니다.</p>
<p><strong>② 사이트를 통째로 맡기기.</strong> 만든 사람이 안내하는 원래 사용법입니다. 스킬이 업종을 먼저 분류하고, 기술 쪽 사이트일 때만 효과를 알아서 고릅니다. 이때는 효과 이름 대신 아래 다섯 가지를 적어 주세요.</p>
<ul><li>무슨 일을 하는 곳인지</li><li>무엇을 파는지</li><li>누가 사는지</li><li>방문자가 할 행동 하나(예: 무료로 시작하기, 예약하기)</li><li>갖고 있는 재료(로고, 앱 화면, 사진, 가격)</li></ul>
<div class="cmd"><code>taste-skill로 회사 사이트 첫 페이지를 만들어 줘. 우리는 [하는 일]이고, [누구]에게 [무엇]을 팔아. 방문자가 할 일은 [행동 하나]야. 재료는 [로고, 앱 화면 캡처 3장, 가격표]가 있어.</code><button class="copy" type="button" data-copy>복사</button></div>
<p>②번 문장도 두 번 시켜 봤는데요. AI 회의록 서비스로 시켰더니 스킬이 알아서 효과 하나(<code>grain-gradient</code>)를 첫 화면에 넣었습니다! 동네 카페로 시켰을 땐 효과를 하나도 안 넣고 사진으로 채우더라고요.... 만든 사람 규칙 그대로였습니다.</p>
<p>다만 오래 걸립니다. 두 번 다 53분쯤 걸렸어요(2026-12-06, 한 번씩 잰 값, 두 개를 동시에 돌림). 사진은 임시 사진이 들어가고, 안 알려 준 영업시간은 지어서 채웠습니다. 공개 전에 꼭 바꾸세요.</p>
<p>부품 목록을 길게 나열하는 것보다 “한 페이지에 주요 기능 하나”로 설명하는 쪽이 잘 나온다고 만든 사람이 답했습니다.</p>
<p><small>출처: taste-skill README(“asking your agent to build or redesign a company site”), <code>SKILL.md</code> “Read the brief”, <code>assets/effects/README.md</code> “Name one in its slot”, 깃허브 이슈 #173 만든 사람 답변(2026-11-05). 카페 시험은 2026-12-06에 한 번 했습니다.</small></p>
<h3>직접 시켜 본 결과</h3>
<p>문장 하나로 진짜 되냐고요? 저도 궁금해서 해 봤습니다. 효과가 없는 예시 사이트 폴더에서 새 클로드 코드를 열고 아래 문장 하나만 넣었는데요.</p>
<div class="cmd"><code>taste-skill 효과 `orb-sphere`를 첫 화면 오른쪽 칸에 넣어 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
<img src="../../assets/web-effects/test-orb.jpg" alt="붙여넣기 문장 하나로 오른쪽 칸에 구가 그려진 예시 사이트" loading="lazy" width="1440" height="900">
<ul>
<li>구가 오른쪽 칸에 그려졌습니다! 걸린 시간은 <strong>3분 20초</strong>였습니다.</li>
<li>클로드 코드가 스킬 안의 파일 3개를 사이트 폴더로 복사하고 <code>index.html</code>을 두 군데 고치더라고요. 동영상이나 다른 라이브러리는 받지 않았습니다.</li>
<li>조건: 파일 3개짜리 작은 예시 사이트, 효과 1개, 2026-12-06에 한 번 잰 값입니다. 사이트가 크면 더 걸릴 수 있습니다. 나머지 24개 문장은 아직 시켜 보지 않았습니다.</li>
</ul>
<aside class="writing-check"><strong>효과가 안 보일 때</strong><p>사이트 파일을 더블클릭해서 열면 효과가 안 보입니다. 저도 파일로 바로 열어 봤는데요. 오른쪽 칸이 텅 비어 있더라고요.... 클로드 코드에 “브라우저에서 볼 수 있게 띄워 줘”라고 부탁하세요. 인터넷에 올린 사이트는 그대로 보입니다.</p></aside>
<p>확인이 끝나면 사이트 폴더에 <code>.taste-skill</code> 폴더가 남아 있을 수 있는데요. 시험 때 클로드 코드는 지워도 된다고 안내했습니다. 직접 지워 보지는 않았습니다.</p>

## 릴스에 나온 사이트 5개
<p>아래 화면은 사진이 아니라 실제로 돌아가는 예시 사이트입니다. 효과가 그 자리에서 움직입니다! 효과를 보여 주려고 제가 만든 사이트라서 실제 서비스는 아닙니다. 속도도 실제 속도 그대로입니다.</p>
<p>화면이 멈춰 있다면 <a href="#s1">맨 위의 확인 방법</a>을 보세요.</p>

<h3>AI 비서 앱 · 천천히 도는 구슬</h3>
<div class="demo-frame"><iframe data-src="../../assets/web-effects/demo/1-orb.html" title="AI 비서 앱 · 천천히 도는 구슬 예시 사이트"></iframe></div>
<p><a href="../../assets/web-effects/demo/1-orb.html">새 창에서 크게 보기</a></p>
<p>효과 이름은 <code>orb-sphere</code>입니다. 첫 화면 전체에 깔고 구는 오른쪽에 뒀습니다.</p>
<div class="cmd"><code>taste-skill 효과 `orb-sphere`를 첫 화면 오른쪽 칸에 넣어 줘.</code><button class="copy" type="button" data-copy>복사</button></div>

<h3>앱 출시 페이지 · 쏟아지는 빛줄기</h3>
<div class="demo-frame"><iframe data-src="../../assets/web-effects/demo/2-rays.html" title="앱 출시 페이지 · 쏟아지는 빛줄기 예시 사이트"></iframe></div>
<p><a href="../../assets/web-effects/demo/2-rays.html">새 창에서 크게 보기</a></p>
<p>효과 이름은 <code>god-rays</code>입니다. 이건 어두운 바탕에서만 됩니다.</p>
<div class="cmd"><code>taste-skill 효과 `god-rays`를 첫 화면 배경에 깔아 줘. 가운데 제목 자리는 잔잔하게 비워 줘.</code><button class="copy" type="button" data-copy>복사</button></div>

<h3>개발 도구 · 글자로 그린 물결</h3>
<div class="demo-frame"><iframe data-src="../../assets/web-effects/demo/3-ascii.html" title="개발 도구 · 글자로 그린 물결 예시 사이트"></iframe></div>
<p><a href="../../assets/web-effects/demo/3-ascii.html">새 창에서 크게 보기</a></p>
<p>효과 이름은 <code>ascii-shade</code>입니다. 오른쪽 칸에 넣었는데요. 이 효과는 모양을 구·구름·물결 중에서 고를 수 있습니다. 처음엔 구로 했다가 구슬, 지구본이랑 겹쳐서 물결로 바꿨습니다.</p>
<div class="cmd"><code>taste-skill 효과 `ascii-shade`를 첫 화면 오른쪽 칸에 넣어 줘. 위에는 작은 입력창 하나만 올려 줘.</code><button class="copy" type="button" data-copy>복사</button></div>

<h3>업무 자동화 · 흐르는 신호</h3>
<div class="demo-frame"><iframe data-src="../../assets/web-effects/demo/4-grid.html" title="업무 자동화 · 흐르는 신호 예시 사이트"></iframe></div>
<p><a href="../../assets/web-effects/demo/4-grid.html">새 창에서 크게 보기</a></p>
<p>효과 이름은 <code>grid-pulse</code>입니다. 첫 화면 전체에 깔았습니다.</p>
<div class="cmd"><code>taste-skill 효과 `grid-pulse`를 기능 카드 묶음 배경으로 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>

<h3>해외 결제 · 도는 지구본</h3>
<div class="demo-frame"><iframe data-src="../../assets/web-effects/demo/5-globe.html" title="해외 결제 · 도는 지구본 예시 사이트"></iframe></div>
<p><a href="../../assets/web-effects/demo/5-globe.html">새 창에서 크게 보기</a></p>
<p>효과 이름은 <code>dotted-globe</code>입니다. 처음엔 오른쪽 칸에 넣었었는데요. 지구본이 칸 아래로 잘리더라고요.... 그래서 첫 화면 전체로 옮겼습니다! 지구본은 아무 사이트에나 써도 되냐고요? 만든 사람은 전 세계 결제·인프라·물류·네트워크 제품에만 쓰라고 적어 놨습니다.</p>
<div class="cmd"><code>taste-skill 효과 `dotted-globe`를 첫 화면 전체에 크게 넣어 줘.</code><button class="copy" type="button" data-copy>복사</button></div>


## 효과 25개, 어디에 어울리나
<p>효과 이름만 봐서는 내 사이트 어디에 넣을지 감이 안 오더라고요.... 그래서 칸마다 사이트 뼈대를 그리고 그 위에 효과를 얹었습니다. 회색 막대가 제목·글·버튼 자리입니다. 효과는 사진이 아니라 실제로 돌아갑니다! 색은 이 사이트의 초록을 그대로 가져다 쓴 거라, 내 사이트에 넣으면 내 사이트 색으로 나옵니다.</p>
<p>첫 줄 설명은 만든 사람의 설명을 옮긴 겁니다. ‘어울리는 곳’은 제 판단입니다. 붙여넣기 문장의 자리(첫 화면, 카드, 띠, 바닥글)는 내 사이트에 맞게 바꿔 쓰세요.</p>
<ul><li><strong>주인공형</strong>: 그림 안에 주인공(구, 빛줄기, 조명)이 있습니다. 위에는 작은 입력창 하나 정도만 올립니다.</li><li><strong>바탕형</strong>: 고르게 퍼진 무늬입니다. 큰 화면 캡처나 카드를 올려도 됩니다.</li><li><strong>테두리형</strong>: 카드나 입력창 테두리에만 빛이 돕니다(16번 하나).</li><li><strong>무게</strong>: 만든 사람이 표시한 값입니다. 제가 잰 값이 아닙니다.</li></ul>

<h3>필름·입자 2개</h3>
<div class="fx-card"><p><strong>1. <code>film-light-leak</code></strong></p>
<figure class="fx-tile fx-tile--hero fx-tile--dark" role="img" aria-label="film-light-leak 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="film-light-leak" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>어두운 화면 한쪽 가장자리로 빛이 새어 들어오고, 고운 필름 입자가 움직인다</p>
<p><strong>어울리는 곳</strong> 영화 오프닝처럼 첫 화면 제목에 시선을 모은다</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 안 됨, 주인공형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `film-light-leak`을 첫 화면 배경에 깔아 줘. 제목이 있는 왼쪽 아래는 잔잔하게 비워 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>2. <code>grain-gradient</code></strong></p>
<figure class="fx-tile fx-tile--footer" role="img" aria-label="grain-gradient 효과를 바닥글 배경에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div><div class="fx-ground sk-footer" data-fx-lazy="grain-gradient" data-fx-seed="7"><span></span><span></span><span></span><span></span></div></figure>
<p><small>넣은 자리: 바닥글 배경</small></p>
<p>페이지 색 덩어리가 고운 입자 아래에서 천천히 흐른다. 인쇄물 질감</p>
<p><strong>어울리는 곳</strong> 밋밋한 단색 배경에 질감을 준다. 25종 중 가장 무난하다</p>
<p><small>놓는 자리: 첫 화면·카드·띠·바닥글, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `grain-gradient`를 바닥글 배경에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<h3>점·글자로 찍기 4개</h3>
<div class="fx-card"><p><strong>3. <code>ascii-shade</code></strong></p>
<figure class="fx-tile fx-tile--side" role="img" aria-label="ascii-shade 효과를 첫 화면 오른쪽 칸에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-cols"><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div><div class="fx-ground sk-panel" data-fx-lazy="ascii-shade" data-fx-seed="7" data-fx-params='{"source":0}'></div></div></figure>
<p><small>넣은 자리: 첫 화면 오른쪽 칸</small></p>
<p>고정폭 글자만으로 그린 구(또는 구름, 물결)가 천천히 돈다. 코드처럼 보인다</p>
<p><strong>어울리는 곳</strong> "코드·AI가 일한다"는 느낌. 개발 도구, AI 자동화 서비스 첫 화면</p>
<p><small>놓는 자리: 첫 화면·카드·바닥글, 밝은 사이트 됨, 주인공형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `ascii-shade`를 첫 화면 오른쪽 칸에 넣어 줘. 위에는 작은 입력창 하나만 올려 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>4. <code>bayer-dither</code></strong></p>
<figure class="fx-tile fx-tile--cards" role="img" aria-label="bayer-dither 효과를 카드 묶음 배경에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="fx-ground sk-cardrow" data-fx-lazy="bayer-dither" data-fx-seed="7"><div></div><div></div><div></div></div></figure>
<p><small>넣은 자리: 카드 묶음 배경</small></p>
<p>부드러운 빛을 네모난 픽셀로 찍는다. 페이지 색 2~3개만 쓴다</p>
<p><strong>어울리는 곳</strong> 8비트 게임 같은 레트로 느낌</p>
<p><small>놓는 자리: 첫 화면·카드·띠·바닥글, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `bayer-dither`를 기능 카드 묶음의 배경으로 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>5. <code>halftone-screen</code></strong></p>
<figure class="fx-tile fx-tile--band" role="img" aria-label="halftone-screen 효과를 맨 아래 띠 배경에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div><div class="fx-ground sk-band" data-fx-lazy="halftone-screen" data-fx-seed="7"><b></b><u></u></div></figure>
<p><small>넣은 자리: 맨 아래 띠 배경</small></p>
<p>그라데이션이나 큰 구를 잡지 확대 사진 같은 둥근 망점으로 찍는다</p>
<p><strong>어울리는 곳</strong> 잡지·포스터 느낌. 뉴스레터, 콘텐츠 서비스</p>
<p><small>놓는 자리: 첫 화면·띠, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `halftone-screen`을 마지막 '시작하기' 띠 배경에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>6. <code>line-engraving</code></strong></p>
<figure class="fx-tile fx-tile--hero" role="img" aria-label="line-engraving 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="line-engraving" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>가는 평행선이 어두운 곳에서 굵어진다. 지폐 판화 같다. <strong>움직이지 않는다</strong></p>
<p><strong>어울리는 곳</strong> 신뢰·고급감(지폐·증권). 움직임이 없어 가장 차분하다</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `line-engraving`을 첫 화면 배경에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<h3>색 덩어리·커튼 3개</h3>
<div class="fx-card"><p><strong>7. <code>aurora-curtains</code></strong></p>
<figure class="fx-tile fx-tile--band fx-tile--dark" role="img" aria-label="aurora-curtains 효과를 맨 아래 띠 배경에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div><div class="fx-ground sk-band" data-fx-lazy="aurora-curtains" data-fx-seed="7"><b></b><u></u></div></figure>
<p><small>넣은 자리: 맨 아래 띠 배경</small></p>
<p>밤하늘에 S자로 접힌 빛 커튼이 천천히 흔들린다</p>
<p><strong>어울리는 곳</strong> 몽환적인 마무리. 맨 끝 '시작하기' 띠</p>
<p><small>놓는 자리: 첫 화면·띠·바닥글, 밝은 사이트 안 됨, 주인공형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `aurora-curtains`를 맨 아래 '시작하기' 띠에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>8. <code>gradient-mesh</code></strong></p>
<figure class="fx-tile fx-tile--hero" role="img" aria-label="gradient-mesh 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="gradient-mesh" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>페이지 색 섬들이 접히는 면 위에서 섞인다. 가는 격자를 얹을 수도 있다</p>
<p><strong>어울리는 곳</strong> 흔한 '서비스 첫 화면' 배경. <strong>보라색을 쓰면 AI 티가 난다</strong>(스킬도 보라색을 금지)</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 바탕형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `gradient-mesh`를 첫 화면 배경에 깔아 줘. 보라색은 빼 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>9. <code>painterly-landscape</code></strong></p>
<figure class="fx-tile fx-tile--window" role="img" aria-label="painterly-landscape 효과를 앱 화면 창 뒤에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="painterly-landscape" data-fx-seed="7"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-window"><p><i></i><i></i><i></i></p><span></span><span></span><span class="short"></span></div></div></figure>
<p><small>넣은 자리: 앱 화면 창 뒤</small></p>
<p>붓으로 찍은 흐릿한 풍경(하늘, 먼 언덕, 빛 받은 언덕). UI 창 아래에 까는 용도</p>
<p><strong>어울리는 곳</strong> 앱 화면 캡처 뒤 배경. 캡처를 돋보이게 한다</p>
<p><small>놓는 자리: 첫 화면·카드, 밝은 사이트 됨, 바탕형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `painterly-landscape`를 첫 화면 앱 캡처 창 뒤에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<h3>빛 7개</h3>
<div class="fx-card"><p><strong>10. <code>god-rays</code></strong></p>
<figure class="fx-tile fx-tile--hero fx-tile--dark" role="img" aria-label="god-rays 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="god-rays" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>위에서 안개를 뚫고 빛기둥이 떨어진다. 빛 속에 먼지가 떠다닌다</p>
<p><strong>어울리는 곳</strong> 극적인 등장. 출시·발표 페이지</p>
<p><small>놓는 자리: 첫 화면·띠, 밝은 사이트 안 됨, 주인공형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `god-rays`를 첫 화면 배경에 깔아 줘. 가운데 제목 자리는 잔잔하게 비워 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>11. <code>orb-sphere</code></strong></p>
<figure class="fx-tile fx-tile--side" role="img" aria-label="orb-sphere 효과를 첫 화면 오른쪽 칸에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-cols"><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div><div class="fx-ground sk-panel" data-fx-lazy="orb-sphere" data-fx-seed="7"></div></div></figure>
<p><small>넣은 자리: 첫 화면 오른쪽 칸</small></p>
<p>성운이 도는 구 하나. 테두리가 빛나고 빛 입자가 있다(밝은 사이트에서는 어두운 유리구)</p>
<p><strong>어울리는 곳</strong> AI 서비스의 '두뇌' 같은 주인공 이미지</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 주인공형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `orb-sphere`를 첫 화면 오른쪽 칸에 넣어 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>12. <code>prism-dispersion</code></strong></p>
<figure class="fx-tile fx-tile--hero fx-tile--dark" role="img" aria-label="prism-dispersion 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="prism-dispersion" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>흰 빛줄기가 어두운 방을 지나며 무지개 부채꼴로 갈라진다</p>
<p><strong>어울리는 곳</strong> "하나 넣으면 여러 개로" 바뀌는 서비스의 비유(번역, 변환, 요약)</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 어두운 사이트만, 주인공형, 무게 가벼움</small></p>
<div class="cmd"><code>어두운 사이트야. taste-skill 효과 `prism-dispersion`을 첫 화면 배경에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>13. <code>soft-light-bars</code></strong></p>
<figure class="fx-tile fx-tile--hero" role="img" aria-label="soft-light-bars 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="soft-light-bars" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>한쪽에 몰린 세로 빛 막대 4~7개. 블라인드 사이로 든 빛 같다. 옆은 글자 자리로 비운다</p>
<p><strong>어울리는 곳</strong> 글자 옆의 조용한 조명. 바닥글에도 된다</p>
<p><small>놓는 자리: 첫 화면·카드·띠·바닥글, 밝은 사이트 됨, 주인공형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `soft-light-bars`를 첫 화면에 깔아 줘. 글자는 빛 막대 반대편에 둬 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>14. <code>spotlight-cone</code></strong></p>
<figure class="fx-tile fx-tile--window fx-tile--dark" role="img" aria-label="spotlight-cone 효과를 앱 화면 창 뒤에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="spotlight-cone" data-fx-seed="7"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-window"><p><i></i><i></i><i></i></p><span></span><span></span><span class="short"></span></div></div></figure>
<p><small>넣은 자리: 앱 화면 창 뒤</small></p>
<p>화면 밖에서 비스듬한 무대 조명이 안개를 지나 바닥에 둥글게 떨어진다</p>
<p><strong>어울리는 곳</strong> 제품이나 앱 화면을 무대 위 주인공처럼 세운다</p>
<p><small>놓는 자리: 첫 화면·카드, 밝은 사이트 안 됨, 주인공형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `spotlight-cone`을 앱 캡처 카드 뒤에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>15. <code>caustics</code></strong></p>
<figure class="fx-tile fx-tile--hero" role="img" aria-label="caustics 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="caustics" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>곡선 모양 빛이 모였다 흩어진다. 수영장 바닥의 햇빛 같다</p>
<p><strong>어울리는 곳</strong> 시원하고 맑은 느낌. 밝은 사이트에서도 된다</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 주인공형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `caustics`를 첫 화면 배경에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>16. <code>edge-glow</code></strong></p>
<figure class="fx-tile fx-tile--input" role="img" aria-label="edge-glow 효과를 입력창 테두리에 넣은 예시"><div class="sk-center"><b></b><div class="fx-ground sk-input" data-fx-lazy="edge-glow" data-fx-seed="7" data-fx-params='{"radius":10}'><em></em><u></u></div></div></figure>
<p><small>넣은 자리: 입력창 테두리</small></p>
<p>카드나 입력창 테두리를 빛이 돈다. 머리는 밝고 꼬리는 길다. <strong>이름을 대야만 나온다</strong></p>
<p><strong>어울리는 곳</strong> "여기에 입력하세요" 입력창, 또는 추천 요금제 하나 강조</p>
<p><small>놓는 자리: 카드, 밝은 사이트 됨, 테두리형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `edge-glow`를 메인 입력창 테두리에만 넣어 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<h3>무늬 6개</h3>
<div class="fx-card"><p><strong>17. <code>dot-terrain</code></strong></p>
<figure class="fx-tile fx-tile--hero" role="img" aria-label="dot-terrain 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="dot-terrain" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>레이저 스캔 같은 점 구름 땅이 한쪽에서 빛을 받으며 천천히 일렁인다</p>
<p><strong>어울리는 곳</strong> 데이터·측정·지도 서비스</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 바탕형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `dot-terrain`을 첫 화면 배경에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>18. <code>grid-pulse</code></strong></p>
<figure class="fx-tile fx-tile--cards" role="img" aria-label="grid-pulse 효과를 카드 묶음 배경에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="fx-ground sk-cardrow" data-fx-lazy="grid-pulse" data-fx-seed="7"><div></div><div></div><div></div></div></figure>
<p><small>넣은 자리: 카드 묶음 배경</small></p>
<p>가는 격자선을 따라 신호가 흐르고, 지나간 칸이 켜졌다 꺼진다. 회로 같다</p>
<p><strong>어울리는 곳</strong> "연결·자동화로 데이터가 흐른다"는 느낌</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `grid-pulse`를 기능 카드 묶음 배경으로 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>19. <code>ruled-grounds</code></strong></p>
<figure class="fx-tile fx-tile--window" role="img" aria-label="ruled-grounds 효과를 앱 화면 창 뒤에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="ruled-grounds" data-fx-seed="7"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-window"><p><i></i><i></i><i></i></p><span></span><span></span><span class="short"></span></div></div></figure>
<p><small>넣은 자리: 앱 화면 창 뒤</small></p>
<p>고운 점 눈금 위 4칸마다 작은 십자, 넓은 빛이 천천히 지나간다</p>
<p><strong>어울리는 곳</strong> 설계도·노트 느낌. UI 카드 밑에 까는 용도</p>
<p><small>놓는 자리: 카드·띠, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `ruled-grounds`를 앱 화면 카드 밑에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>20. <code>contour-lines</code></strong></p>
<figure class="fx-tile fx-tile--footer" role="img" aria-label="contour-lines 효과를 바닥글 배경에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div><div class="fx-ground sk-footer" data-fx-lazy="contour-lines" data-fx-seed="7"><span></span><span></span><span></span><span></span></div></figure>
<p><small>넣은 자리: 바닥글 배경</small></p>
<p>지형도. 가는 등고선과 강조선, 높이별 색, 천천히 숨 쉬듯 움직인다</p>
<p><strong>어울리는 곳</strong> 차분한 분석 느낌. 바닥글에도 된다</p>
<p><small>놓는 자리: 첫 화면·카드·띠·바닥글, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `contour-lines`를 바닥글 배경에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>21. <code>dotted-globe</code></strong></p>
<figure class="fx-tile fx-tile--hero" role="img" aria-label="dotted-globe 효과를 첫 화면 전체에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="dotted-globe" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.5}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 전체 (오른쪽 칸에 넣으면 아래가 잘려요)</small></p>
<p>실제 대륙이 찍힌 점 지구본이 돌고, 두 도시 사이에 호가 하나씩 뜬다. <strong>이름을 대야만 나온다</strong></p>
<p><strong>어울리는 곳</strong> <strong>전 세계 결제·물류·네트워크 서비스에만</strong>(원문 조건)</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 주인공형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `dotted-globe`를 첫 화면 전체에 크게 넣어 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>22. <code>ridgeline</code></strong></p>
<figure class="fx-tile fx-tile--divider" role="img" aria-label="ridgeline 효과를 칸과 칸 사이 구분 띠에 넣은 예시"><div class="sk-block"><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div><div class="fx-ground sk-divider" data-fx-lazy="ridgeline" data-fx-seed="7"></div><div class="sk-row"><i></i><i></i><i></i></div></figure>
<p><small>넣은 자리: 칸과 칸 사이 구분 띠</small></p>
<p>가는 선이 겹쳐 봉우리를 이루고, 한 줄만 강조색이다. <strong>이름을 대야만 나온다</strong></p>
<p><strong>어울리는 곳</strong> 섹션과 섹션 사이 구분 띠. 혼자 쓰면 음반 표지처럼 보인다(원문 경고)</p>
<p><small>놓는 자리: 띠, 밝은 사이트 됨, 주인공형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `ridgeline`을 기능 소개와 요금제 사이 구분 띠로 넣어 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<h3>재질 2개</h3>
<div class="fx-card"><p><strong>23. <code>fluted-glass</code></strong></p>
<figure class="fx-tile fx-tile--hero" role="img" aria-label="fluted-glass 효과를 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="fluted-glass" data-fx-seed="7" data-fx-params='{"calmX":0.25,"calmY":0.55}'><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경</small></p>
<p>세로 홈이 파인 유리판 너머로 페이지 색이 비친다. 홈마다 뒤쪽이 얇게 휜다</p>
<p><strong>어울리는 곳</strong> 고급 매장 유리 같은 느낌. 하니가 다룬 '리퀴드 글래스'와 다른 결의 유리</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 바탕형, 무게 보통</small></p>
<div class="cmd"><code>taste-skill 효과 `fluted-glass`를 첫 화면 배경에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<div class="fx-card"><p><strong>24. <code>silk-folds</code></strong></p>
<figure class="fx-tile fx-tile--band" role="img" aria-label="silk-folds 효과를 맨 아래 띠 배경에 넣은 예시"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div><div class="fx-ground sk-band" data-fx-lazy="silk-folds" data-fx-seed="7"><b></b><u></u></div></figure>
<p><small>넣은 자리: 맨 아래 띠 배경</small></p>
<p>한 가지 색 공단에 큰 주름이 불규칙하게 지고, 넓은 윤기가 천천히 움직인다</p>
<p><strong>어울리는 곳</strong> 부드럽고 고급스러운 바탕</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
<div class="cmd"><code>taste-skill 효과 `silk-folds`를 마지막 '시작하기' 띠에 깔아 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
</div>
<h3>사진 1개</h3>
<div class="fx-card"><p><strong>25. <code>duotone-grade</code></strong></p>
<figure class="fx-tile fx-tile--hero" role="img" aria-label="duotone-grade 효과를 사진 없이 첫 화면 배경에 넣은 예시"><div class="fx-ground sk-full" data-fx-lazy="duotone-grade" data-fx-seed="7"><div class="sk-nav"><i></i><span></span><span></span><span></span></div><div class="sk-text"><b></b><b class="short"></b><em></em><em class="short"></em><u></u></div></div></figure>
<p><small>넣은 자리: 첫 화면 배경. 사진을 안 넣으면 창으로 들어오는 빛 그림이 대신 나옵니다</small></p>
<p>섹션의 사진을 페이지 색 2~3가지로 바꾸고 정지 입자를 얹는다. <strong>움직이지 않는다. 이름을 대야만 나온다</strong></p>
<p><strong>어울리는 곳</strong> 색이 제각각인 사진 여러 장을 한 톤으로 맞춘다</p>
<p><small>놓는 자리: 첫 화면·카드·띠, 밝은 사이트 됨, 바탕형, 무게 가벼움</small></p>
</div>
<aside class="writing-check"><strong>25번은 권하지 않습니다</strong><p>같은 스킬 규칙에 “사진은 어떤 페이지에서도 필터나 색 보정을 하지 않는다”, “<code>duotone-grade</code>는 사이트 주인의 사진에는 절대 쓰지 않는다”고 적혀 있는데요. 그래도 궁금해서 직접 넣어 봤습니다. 사진이 초록·회색 톤으로 바뀌고 옷 색이 사라지더라고요....</p></aside>
<p><small>출처: taste-skill <code>assets/effects/index.json</code>, <code>assets/effects/README.md</code>, <code>references/effects-usage.md</code> 55·106줄.</small></p>

## 고르는 팁
<div class="scroll"><table><thead><tr><th>내 사이트가</th><th>먼저 볼 효과</th></tr></thead><tbody>
<tr><td>흰 바탕 AI 서비스</td><td><code>caustics</code>, <code>orb-sphere</code>, <code>grain-gradient</code></td></tr>
<tr><td>어두운 바탕 AI·개발 도구</td><td><code>god-rays</code>, <code>prism-dispersion</code>, <code>ascii-shade</code></td></tr>
<tr><td>자동화·연결 서비스</td><td><code>grid-pulse</code></td></tr>
<tr><td>앱 화면 캡처가 주인공</td><td><code>painterly-landscape</code>, <code>spotlight-cone</code>, <code>ruled-grounds</code></td></tr>
<tr><td>입력창 하나가 핵심</td><td><code>edge-glow</code></td></tr>
<tr><td>움직임이 부담스럽다</td><td><code>line-engraving</code>(움직이지 않습니다)</td></tr>
</tbody></table></div>
<p>이 표는 제 판단입니다.</p>
<p>효과 이름은 표에 적힌 그대로 붙여넣으세요. 없는 이름을 대면 클로드가 비슷한 것을 지어낼 수 있습니다. 다른 글에서 본 효과가 여기 없다고요? 만든 사람이 10월 31일에 “보기 나쁘거나 싸 보인다”는 이유로 효과 11개(액체 크롬, 대리석, 파티클 등)를 뺐습니다.</p>

## 넣을 때 지킬 것 3가지
<h3>한 페이지에 움직이는 효과는 하나</h3>
<p>첫 화면 배경 하나, 또는 큰 칸 하나에만 쓰세요. 글 뒤, 페이지 전체 배경, 스크롤해도 따라오는 고정 배경에는 쓰지 않습니다.</p>
<h3>사진이나 큰 캡처가 있으면 바탕형</h3>
<p>큰 사진이 있는 사이트에 25개를 하나씩 넣어 봤는데요. 25개 모두 그려지긴 했습니다. 그런데 주인공형 4개(<code>halftone-screen</code>, <code>orb-sphere</code>, <code>ascii-shade</code>, <code>dotted-globe</code>)는 주인공이 사진 뒤로 숨어 버리더라고요.... 지구본은 거의 안 보였습니다.</p>
<img src="../../assets/web-effects/all-1-13.jpg" alt="큰 사진이 있는 사이트에 효과 13개를 하나씩 넣은 화면 모음" loading="lazy" width="1440" height="1221">
<img src="../../assets/web-effects/all-14-25.jpg" alt="큰 사진이 있는 사이트에 나머지 효과 12개를 하나씩 넣은 화면 모음" loading="lazy" width="1440" height="1221">
<p>그림 속 번호는 이름 알파벳 순서라 위 번호와 다릅니다. 효과 이름으로 찾으세요.</p>
<p>이 사이트는 사진이 큰 자료 보관함이라 효과가 어울리는 곳이 아닙니다. 안 어울리면 어떻게 보이는지 보시라고 넣었습니다.</p>
<h3>제목 자리는 알려 주기</h3>
<p>효과 위에 제목을 올릴 때는 “제목이 있는 왼쪽은 잔잔하게 비워 줘”처럼 글자 위치를 알려 주세요. 그 부분만 효과가 잔잔해집니다.</p>
<h3>알아서 처리되는 것</h3>
<ul><li>화면 밖으로 나가거나 다른 탭을 보면 멈춥니다.</li><li>휴대폰에서 ‘동작 줄이기’를 켜 두면 한 장면으로 멈춥니다.</li><li>3D를 못 그리는 기기에서는 같은 색의 정지 그림이 나옵니다.</li></ul>
<p><small>출처: taste-skill <code>references/effects-usage.md</code> “Tech budget”, <code>assets/effects/README.md</code> “Params”, “Built in”.</small></p>

## 사람들이 막힌 곳
<p>깃허브 이슈를 댓글 많은 순으로 훑어봤는데요. 우리한테 해당하는 것만 골랐습니다. 2026-12-06에 이슈 95개 중에서 본 것입니다.</p>
<div class="scroll"><table><thead><tr><th>막히는 곳</th><th>상태</th><th>이렇게 하세요</th></tr></thead><tbody>
<tr><td>claude.ai 웹에서 설치가 안 된다. “1 plugin failed validation”, “Sync failed”가 뜬다</td><td>열림. 만든 사람이 다음 판(2.5.4)에서 고친다고 답함</td><td>웹 말고 <strong>클로드 코드</strong>에서 위 설치 명령 두 줄로 깔아요. 저는 이 방법으로 깔렸습니다</td></tr>
<tr><td>압축 파일로 받아서 올리면 “30MB를 넘는다”고 뜬다</td><td>열림. 스킬이 약 40MB라 압축 파일 방식은 원래 안 된다고 답함</td><td>압축 파일은 포기하고 클로드 코드 설치 명령을 써요</td></tr>
<tr><td>깔았는데 결과가 별로다</td><td>닫힘</td><td>새 대화를 열고 다시 시켜요. 부품 목록 대신 “한 페이지 + 주요 기능 하나”로 설명해요</td></tr>
<tr><td>클로드가 스킬 규칙을 다 안 지킨다</td><td>닫힘. 만든 사람도 “문장만으로는 100% 못 지키게 한다”고 답함</td><td>결과 화면을 직접 보고 고쳐 달라고 한 번 더 말해요</td></tr>
<tr><td>아이폰 크롬·브레이브에서 스크롤할 때 첫 화면 크기가 출렁인다</td><td>열림. 2.5.4에서 고친다고 답함</td><td>스킬로 통째로 만든 사이트에서 생기는 문제입니다. 아이폰 사파리에서는 안 생긴다고 적혀 있어요</td></tr>
<tr><td>한국어 사이트인데 ‘애니메이션 멈춤’ 같은 버튼 안내말이 영어로 들어간다</td><td>열림</td><td>화면에는 잘 안 보이고, 화면 읽어 주는 프로그램이 영어로 읽습니다. 아직 고쳐지지 않았어요</td></tr>
<tr><td>React·Next.js 프로젝트에 넣기 어렵다</td><td>닫힘. 안내 문서는 2.5.2부터 들어간다고 답함</td><td>지금 깔리는 판은 2.5.1입니다. HTML 파일 하나짜리 사이트가 가장 잘 됩니다</td></tr>
</tbody></table></div>
<p>효과 25개 자체가 고장 났다는 이슈는 못 찾았습니다. 없다는 뜻은 아니고, 제가 제목과 본문에서 효과 관련 낱말로 찾았을 때 안 나왔다는 뜻입니다.</p>
<p><small>출처: 깃허브 <code>Leonxlnx/taste-skill</code> 이슈 #243·#200·#244(설치), #173(결과), #106(규칙), #245(아이폰), #208(영어 안내말), #195(React). 만든 사람 답변은 2026-10-11~12-04. 2026-12-06 확인. 직접 겪은 것은 클로드 코드 설치뿐이고 나머지는 이슈에 적힌 내용입니다.</small></p>

## 아직 재지 못한 것
<div class="scroll"><table><thead><tr><th>항목</th><th>상태</th></tr></thead><tbody>
<tr><td>효과 하나 붙이는 시간</td><td>한 번만 쟀습니다. <code>orb-sphere</code> 하나, 작은 예시 사이트에서 3분 20초</td></tr>
<tr><td>나머지 24개 붙여넣기 문장</td><td>아직 시켜 보지 않았습니다</td></tr>
<tr><td>휴대폰에서 느려지는지</td><td>못 쟀습니다. ‘무게’는 만든 사람 표시입니다</td></tr>
<tr><td>휴대폰 폭 화면</td><td>실제 휴대폰으로는 아직 못 봤습니다</td></tr>
</tbody></table></div>
