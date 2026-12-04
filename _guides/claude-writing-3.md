---
주소: claude-writing-3
제목: AI 냄새 빼는 클로드 글쓰기 세팅 3가지
AI: Claude, Claude Code
주제: 글쓰기
문제: 클로드 글에 내 얘기가 빠지거나 말투가 어색할 때
해결: 클로드에 글을 맡겼더니 내가 평소에 안 쓰는 말부터 나오나요? 글쓰기 전에 내 얘기를 묻고, 다 쓴 뒤에는 어색한 표현과 맞춤법을 짚어 주는 스킬 세 가지를 설치해 볼게요.
검색어: 그릴미, 아임낫AI, 코리안 스킬즈, grill-me, humanize-korean, grammar-checker
업데이트: 2026-12-04
상단날짜표시: false
공식: https://github.com/epoko77-ai/im-not-ai
본문형식: HTML 섹션
단계수: 2
---
## 클로드 코드에 붙여넣어 세 스킬 설치하기
<p>저는 클로드 코드에 맡겨 세 플러그인을 GitHub에서 한 번에 내려받았어요.</p>
<p><strong>준비물</strong> · 클로드 코드에 로그인한 맥, 클로드 Pro 이상 유료 플랜. 휴대폰에서 보고 있다면 설치할 때 이 페이지를 맥에서 열어 주세요.</p>
<p>클로드 코드를 열고 아래 요청을 <strong>대화 입력창</strong>에 붙여넣으세요.</p>
<div class="cmd"><code>내 클로드 코드에 글쓰기 스킬 세 가지를 설치해 줘. 아래 GitHub 저장소에서 Claude Code용 플러그인을 확인하고 설치 명령을 직접 실행해 줘.

1. https://github.com/mattpocock/skills → mattpocock-skills (grill-me)
2. https://github.com/epoko77-ai/im-not-ai → humanize-korean
3. https://github.com/daleseo/korean-skills → korean-skills (grammar-checker)

이미 설치돼 있으면 다시 받지 말고 켜져 있는지 확인해 줘. 끝나면 세 플러그인 각각의 설치 상태와 바로 쓸 수 있는 명령을 알려줘.</code><button class="copy" type="button" data-copy>설치 요청 복사</button></div>
<p><strong>설치 확인</strong> · 같은 폴더에서 클로드 코드를 다시 여세요. <code>/plugin</code>을 입력하고 <strong>Installed</strong> 탭을 보세요. <code>mattpocock-skills</code>, <code>humanize-korean</code>, <code>korean-skills</code>가 모두 켜져 있으면 준비됐어요.</p>
<details class="install-option"><summary>자동 설치가 멈췄다면 · 맥 터미널 명령어 보기</summary><p>‘터미널’ 앱을 여세요. 설치가 필요한 도구의 두 줄을 위에서부터 한 줄씩 실행하세요. 마켓플레이스가 이미 등록돼 있으면 두 번째 줄만 실행하세요.</p>
<h3>grill-me</h3>
<div class="cmd"><code>claude plugin marketplace add mattpocock/skills</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>claude plugin install mattpocock-skills@mattpocock</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>humanize-korean</h3>
<div class="cmd"><code>claude plugin marketplace add epoko77-ai/im-not-ai</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>claude plugin install humanize-korean@im-not-ai</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>grammar-checker</h3>
<div class="cmd"><code>claude plugin marketplace add daleseo/korean-skills</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>claude plugin install korean-skills@korean-skills</code><button class="copy" type="button" data-copy>복사</button></div>
</details>
<p>영상 속 이름 → 공식 이름 · 그릴미 = grill-me · 아임낫AI = im-not-ai의 humanize-korean · 코리안 스킬즈 맞춤법 검사기 = korean-skills의 grammar-checker</p>

## 글감만 있다면 · grill-me로 첫 문장 꺼내기
<p>글을 쓰기 전에 클로드가 나에게 질문하게 해 보세요. 대괄호에 오늘 쓰고 싶은 주제 한 줄을 넣어요.</p>
<div class="cmd"><code>/grill-me [내 글감 한 줄]로 짧은 글을 쓰고 싶어. 나를 인터뷰해 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
<p>질문을 받으면 내가 본 장면이나 그때 한 선택을 답하세요. 글에 담을 이야기가 모이면 “초안 써 줘”라고 보내세요. 내가 말한 장면이 초안에 들어갔는지 읽어 보세요.</p>
<p>실제 결과 예시는 곧 추가할게요.</p>

## 초안이 있다면 · humanize-korean으로 AI 말투 다듬기
<p>“개선하는 작업을 진행했습니다”를 평소 말처럼 “개선했습니다”로 줄이고 싶을 때 써요. 제작자가 정리한 85개 세부 패턴을 참고해 번역투와 반복되는 표현을 살펴봐요. 아래 마지막 줄에 내 초안을 붙여넣으세요.</p>
<div class="cmd"><code>/humanize-korean 내가 한 말, 숫자, 순서는 살려 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<p><strong>케이크 가게 공지로 돌려본 결과</strong></p>
<p><strong>전</strong> 저희 가게는 고객 여러분의 편의성 향상을 위해 케이크 픽업 절차를 개선하는 작업을 진행했습니다. (…) 이에 따라 예약표의 위치를 계산대 옆으로 변경하는 조치를 취하였습니다. 결론적으로, 이번 개선은 단순한 위치 변경을 넘어 고객 만족도를 높이는 중요한 첫걸음이 될 것입니다.</p>
<p><strong>후</strong> 저희 가게가 고객 여러분의 편의를 위해 케이크 픽업 절차를 개선했습니다. (…) 그래서 예약표 위치를 계산대 옆으로 옮겼습니다. 이번 개선은 위치를 바꾼 데서 그치지 않고 고객 만족도를 높이는 첫걸음이 될 것입니다.</p>
<p>‘변경하는 조치를 취하였습니다’가 ‘옮겼습니다’로 줄었어요. 반면 마지막 문장의 ‘첫걸음’은 남았어요. 고친 글에서도 내 입으로는 안 쓸 표현이 있는지 읽어 보세요.</p>

## 올리기 직전이라면 · grammar-checker로 마지막 교정하기
<p>내용이 마음에 들면 맞춤법과 띄어쓰기를 확인해요. 아래 마지막 줄에 게시할 글을 넣으세요.</p>
<div class="cmd"><code>/korean-skills:grammar-checker 맞춤법, 띄어쓰기, 문장부호를 확인해 줘. 맨 아래에 최종본을 적어 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<p><strong>케이크 픽업 안내문의 표기를 고친 결과</strong></p>
<p><strong>전</strong> 이제 이름은 한번만 말씀하시면 되요. 케이크 받으실때 기다리지 않으셔도 될꺼에요. 혹시 헷갈리시면 언제든지 물어봐주세요!!</p>
<p><strong>후</strong> 이제 이름은 한 번만 말씀하시면 돼요. 케이크 받으실 때 기다리지 않으셔도 될 거예요. 혹시 헷갈리시면 언제든지 물어봐 주세요!</p>

## 클로드 채팅에서 먼저 써보기
<p>지금 휴대폰으로 읽고 있다면 아래 프롬프트를 클로드 채팅에 붙여넣어 보세요. 원본 스킬의 지침을 짧게 줄인 버전이에요.</p>
<details class="install-option"><summary>글쓰기 프롬프트 3개 펼치기</summary>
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
</details>
<a class="cta" href="../../assets/claude-writing-prompts.txt" download>프롬프트 3개 한 번에 받기</a>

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
