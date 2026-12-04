---
주소: claude-writing-3
제목: AI 냄새 빼는 클로드 글쓰기 세팅 3가지
AI: Claude, Claude Code
주제: 글쓰기
문제: 클로드 글에 내 얘기가 빠지거나 말투가 어색할 때
해결: 릴스에서 본 글쓰기 스킬 세 가지를 클로드에 추가해요. grill-me로 내 얘기를 꺼내요. humanize-korean으로 어색한 표현을 다듬어요. 마지막에 grammar-checker로 맞춤법을 확인해요.
검색어: 그릴미, 아임낫AI, 코리안 스킬즈, grill-me, humanize-korean, grammar-checker
업데이트: 2026-12-04
공식: https://github.com/epoko77-ai/im-not-ai
본문형식: HTML 섹션
단계수: 2
---
## 시작하기
<p>2026년 12월 4일 기준으로 쓴 가이드예요. 클로드 화면이나 스킬이 업데이트되면 메뉴 이름과 결과가 조금 다를 수 있어요.</p>
<div class="quick-install"><h2>시간 없으면 이것부터 · 설치 없이 바로 쓰는 프롬프트 3개</h2>
<p>클로드 채팅창에 그대로 붙여 넣으세요. 스킬을 설치했을 때보다 덜 꼼꼼할 수 있어요.</p>
<h3>① 쓰기 전에 내 얘기 꺼내기 (grill-me 방식)</h3>
<div class="cmd"><code>[글감 한 줄]로 짧은 글을 쓰려고 해. 쓰기 전에 나를 인터뷰해 줘.
- 
지금 물을 수 있는 질문을 번호를 붙여 한 번에 묶어서 물어봐.
- 
질문마다 네가 추천하는 답을 같이 적어 줘. 내가 "응"이라고 하면 추천 답으로 정할게.
- 
내 답을 듣고 다음 질문을 정해. 더 물을 게 없을 때까지 계속해.
- 
내가 "초안 써 줘"라고 하기 전에는 글을 쓰지 마.
- 
초안에는 내가 말한 사실만 넣어. 없는 경험이나 숫자를 지어내지 마.</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>② AI 말투 빼기 (humanize-korean 방식)</h3>
<div class="cmd"><code>아래 글에서 AI가 쓴 티를 빼 줘. 내용은 바꾸지 말고 문체만 고쳐.
[지킬 것]
- 
사실, 숫자, 날짜, 이름, 인용은 한 글자도 바꾸지 마.
- 
"~해야 한다", "~일 수 있다"를 단정으로 바꾸지 마.
- 
원문이 존댓말이면 존댓말, 반말이면 반말 그대로.
- 
"기록적인", "괄목할 만한" 같은 새 상투구를 넣지 마.
[이런 곳만 고쳐]
- 
"A가 아니라 B" 같은 대구가 두 번 넘게 나오는 곳
- 
문장 길이가 다 비슷한 곳
- 
"-고," "-며," "-지만," 처럼 연결어미 뒤에 붙은 쉼표
- 
문단마다 "~해야 한다"로 끝나는 곳
- 
같은 끝맺음이 네 문장 넘게 이어지는 곳
- 
"전략적 함의", "실천적 기반" 같은 "~적" 표현이 이어지는 곳
- 
"~을 진행했습니다", "~하는 조치를 취했습니다"처럼 뜻 없이 늘린 동사
[결과]
고친 문장마다 전후를 나란히 보여 주고, 맨 아래에 고친 글 전체를 적어 줘.
[여기에 글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>③ 올리기 전 맞춤법 검사 (grammar-checker 방식)</h3>
<div class="cmd"><code>아래 글의 맞춤법, 띄어쓰기, 문법, 문장부호를 국립국어원 규정 기준으로 검사해 줘.
- 
틀린 곳마다 틀린 표현 → 고친 표현 → 이유를 적어 줘.
- 
"확실한 오류"와 "권장 사항"을 나눠 줘.
- 
내 말투와 일부러 쓴 구어체는 살려 줘.
- 
맨 아래에 복사해서 쓸 최종본을 적어 줘.
[여기에 글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<a class="cta" href="../../assets/claude-writing-prompts.txt" download>프롬프트 3개 한 번에 받기</a></div>
<p>영상 속 이름 → 공식 이름 · 그릴미 = grill-me · 아임낫AI = im-not-ai의 humanize-korean · 코리안 스킬즈 맞춤법 검사기 = korean-skills의 grammar-checker</p>
<p><strong>준비물</strong> · 컴퓨터, 클로드 계정, 글감 한 줄. 휴대폰으로 들어왔다면 설치는 컴퓨터에서 해 주세요.</p>

## 바꾸면 이렇게 달라져요
<h3>① grill-me · 뻔한 글에 내 얘기가 들어가요</h3>
<p>쓰기 전에 질문을 던져서, 내가 겪은 장면과 내 판단을 꺼내 줘요. 실제 결과 예시는 곧 추가할게요.</p>
<h3>② humanize-korean · AI 말투가 빠져요</h3>
<p>85개 세부 패턴을 다 보고 글 전체를 고쳐 줘요.</p>
<p><em>설명용 예시 글(케이크 가게 공지)로 실제로 돌린 결과예요.</em></p>
<p><strong>전</strong> 저희 가게는 고객 여러분의 편의성 향상을 위해 케이크 픽업 절차를 개선하는 작업을 진행했습니다. (…) 이에 따라 예약표의 위치를 계산대 옆으로 변경하는 조치를 취하였습니다. 결론적으로, 이번 개선은 단순한 위치 변경을 넘어 고객 만족도를 높이는 중요한 첫걸음이 될 것입니다.</p>
<p><strong>후</strong> 저희 가게가 고객 여러분의 편의를 위해 케이크 픽업 절차를 개선했습니다. (…) 그래서 예약표 위치를 계산대 옆으로 옮겼습니다. 이번 개선은 위치를 바꾼 데서 그치지 않고 고객 만족도를 높이는 첫걸음이 될 것입니다.</p>
<ul>
<li>개선하는 작업을 진행했습니다 → 개선했습니다</li>
<li>변경하는 조치를 취하였습니다 → 옮겼습니다</li>
<li>결론적으로 / 단순한 X를 넘어 / 중요한 → 빼거나 풀어 씀</li>
</ul>
<p>말투만 고치고 내용은 보태지 않아요. 그래서 고친 글도 여전히 밋밋하죠. 내 얘기를 넣는 건 ① grill-me가 해요.</p>
<h3>③ grammar-checker · 올리기 직전 실수를 잡아요</h3>
<p><em>설명용 예시 글로 실제로 돌린 결과예요.</em></p>
<p><strong>전</strong> 이제 이름은 한번만 말씀하시면 되요. 케이크 받으실때 기다리지 않으셔도 될꺼에요. 혹시 헷갈리시면 언제든지 물어봐주세요!!</p>
<p><strong>후</strong> 이제 이름은 한 번만 말씀하시면 돼요. 케이크 받으실 때 기다리지 않으셔도 될 거예요. 혹시 헷갈리시면 언제든지 물어봐 주세요!</p>

## 내 글은 어디부터 손볼까요?
<div class="scroll"><table>
<tr><th>지금 내 글</th><th>시작할 곳</th></tr>
<tr><td>누구나 할 법한 얘기만 있고 내가 겪은 일이 빠졌어요</td><td>① grill-me</td></tr>
<tr><td>할 말은 다 썼는데 '이를 통해', '~을 진행했습니다'가 반복돼요</td><td>② humanize-korean</td></tr>
<tr><td>문장은 마음에 드는데 '할수 있어요'처럼 띄어쓰기가 헷갈려요</td><td>③ grammar-checker</td></tr>
</table></div>

## 설치 (5분)
<p>준비물: 클로드 코드(클로드 Pro 이상 유료 플랜), 맥 컴퓨터</p>
<ol>
<li>맥에서 <strong>터미널</strong> 앱을 열어요.</li>
<li>아래 여섯 줄을 한 줄씩 붙여넣고 엔터를 눌러요.
<div class="cmd"><code>claude plugin marketplace add mattpocock/skills</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>claude plugin install mattpocock-skills@mattpocock</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>claude plugin marketplace add epoko77-ai/im-not-ai</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>claude plugin install humanize-korean@im-not-ai</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>claude plugin marketplace add daleseo/korean-skills</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>claude plugin install korean-skills@korean-skills</code><button class="copy" type="button" data-copy>복사</button></div>
</li>
<li>끝나면 클로드 코드를 새로 열어요. 새로 열어야 스킬이 보여요.</li>
</ol>

## 쓰기
<div class="cmd"><code>/grill-me [내 글감 한 줄]로 짧은 글을 쓰고 싶어. 나를 인터뷰해 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
<p>질문에 답하다가 "초안 써 줘"라고 보내요.</p>
<div class="cmd"><code>/humanize-korean 내가 한 말, 숫자, 순서는 살려 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>/korean-skills:grammar-checker 맞춤법, 띄어쓰기, 문장부호를 확인해 줘. 맨 아래에 최종본을 적어 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>

## 막혔다면
<ul>
<li><strong>클로드 코드에서 스킬을 못 찾아요</strong> → 클로드 코드를 새로 열어요.</li>
<li><strong>command not found: claude</strong> → 터미널용 클로드 코드가 없는 상태예요. 클로드 코드를 먼저 설치해요.</li>
</ul>

## 이 가이드의 기준
<ul>
<li>작성일: 2026년 12월 4일</li>
<li>grill-me: mattpocock-skills 1.3.2</li>
<li>humanize-korean 2.4.8</li>
<li>grammar-checker 1.0.1</li>
<li>세 스킬은 각 제작자가 만들고 관리해요. 윤 쑨이 만든 도구가 아니고, Anthropic 공식 기능도 아니에요.</li>
<li>화면이 다르면 제작자 저장소의 설명이 가장 정확해요.</li>
</ul>

## 만든 사람
<p>세 스킬 모두 MIT 라이선스예요. 원작자 표시를 지켜 함께 보내 드려요.</p>
<ul>
<li>grill-me / grilling (저장소: Skills For Real Engineers): Matt Pocock · <a href="https://github.com/mattpocock/skills">https://github.com/mattpocock/skills</a></li>
<li>humanize-korean (저장소: im-not-ai · Humanize KR — 한글 AI 티 제거기): epoko77-ai · <a href="https://github.com/epoko77-ai/im-not-ai">https://github.com/epoko77-ai/im-not-ai</a></li>
<li>grammar-checker (저장소: korean-skills · 한국어 스킬): DaleSeo · <a href="https://github.com/DaleSeo/korean-skills">https://github.com/DaleSeo/korean-skills</a></li>
</ul>
