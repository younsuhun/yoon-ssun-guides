---
주소: claude-writing-3
제목: AI 냄새 빼는 클로드 글쓰기 세팅 3가지
AI: Claude, Claude Code
주제: 글쓰기
문제: 클로드 글에 내 얘기가 빠지거나 말투가 어색할 때
해결: 글감 한 줄로 인터뷰를 시작하고, 내 답으로 만든 초안의 말투와 맞춤법을 다듬어요. 평소 글을 쓰는 화면을 골라 시작하세요.
검색어: 그릴미, 아임낫AI, 코리안 스킬즈, grill-me, humanize-korean, grammar-checker
업데이트: 2026-12-04
상단날짜표시: false
공식: https://github.com/epoko77-ai/im-not-ai
본문형식: HTML 섹션
단계수: 2
---
## 어디에서 글을 쓰세요?
<nav class="writing-routes" aria-label="설치할 환경"><a href="#s2">A · 일반 클로드 채팅 <span aria-hidden="true">→</span></a><a href="#s3">B · 클로드 코드 <span aria-hidden="true">→</span></a></nav>
<p>설치는 컴퓨터에서 진행해요. 세 스킬이 이미 준비돼 있다면 <a href="#s4">글감으로 첫 질문 받기</a>로 가세요.</p>

## A. 클로드 웹에서 설치하기
<p>컴퓨터에서 ZIP 세 개를 받으세요. 압축은 풀지 마세요.</p>
<ul class="writing-files">
<li><a href="../../assets/claude-writing-skills/grilling.zip" download><span><strong>글감 인터뷰</strong><small>grilling.zip</small></span><span class="file-action">받기 ↓</span></a></li>
<li><a href="../../assets/claude-writing-skills/humanize-scan.zip" download><span><strong>AI 말투 점검</strong><small>humanize-scan.zip</small></span><span class="file-action">받기 ↓</span></a></li>
<li><a href="../../assets/claude-writing-skills/grammar-checker.zip" download><span><strong>맞춤법 교정</strong><small>grammar-checker.zip</small></span><span class="file-action">받기 ↓</span></a></li>
</ul>
<h3>클로드 웹에 업로드하기</h3>
<ol>
<li>브라우저에서 <a href="https://claude.ai/plugins">클로드의 플러그인 페이지</a>를 여세요.</li>
<li><strong>추가 → 플러그인 업로드</strong>를 누르세요.</li>
<li>내려받은 ZIP 세 개를 파일 선택 칸에 함께 끌어다 놓으세요.</li>
<li><strong>업로드</strong>를 누르세요.</li>
</ol>
<aside class="writing-check"><strong>설치 확인</strong><p>내 플러그인에 Grilling, Humanize scan, Grammar checker가 보이면 등록됐어요.</p><a href="#s4">첫 글감으로 써보기 →</a></aside>
<details class="install-option"><summary>클로드에 GitHub 원본을 받아 달라고 하려면</summary>
<p>웹에서 새 채팅을 열고 아래 요청을 보내세요. 저장 버튼이나 ZIP 파일이 나오지 않으면 위의 다운로드 버튼으로 받으세요.</p>
<div class="cmd"><code>아래 세 스킬을 GitHub에서 내려받아 내 클로드 채팅에 각각 저장할 수 있는 스킬 파일로 만들어 줘. 원본 파일 내용과 폴더 구조는 그대로 유지해 줘.

1. grilling
https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md
2. humanize-scan
https://github.com/epoko77-ai/im-not-ai/blob/main/skills/humanize-scan/SKILL.md
3. grammar-checker
https://github.com/DaleSeo/korean-skills/tree/main/skills/grammar-checker
이 폴더 안의 파일과 하위 폴더를 모두 포함해 줘.

각 스킬 폴더에 해당 저장소의 LICENSE 원문을 함께 넣어 줘.
세 스킬을 하나씩 저장할 수 있게 보여 줘. 채팅에서 바로 저장할 수 없으면 각각 업로드할 수 있는 ZIP 파일로 줘.
마지막에 각 스킬을 부르는 말을 한 줄씩 알려 줘. 원본을 가져오지 못한 파일이 있으면 어떤 파일인지 알려 줘.</code><button class="copy" type="button" data-copy>채팅용 설치 요청 복사</button></div>
</details>

## B. 클로드 코드에서 설치하기
<p>맥에서 진행한 방법이에요. 이미 설치했다면 <a href="#writing-code-check">설치 확인</a>으로 가세요.</p>
<p><strong>클로드 코드 대화 입력창</strong>에 아래 명령을 한 줄씩 붙여넣으세요. 한 줄을 넣을 때마다 엔터를 누르세요.</p>
<h3>grill-me</h3>
<div class="cmd"><code>/plugin marketplace add mattpocock/skills</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>/plugin install mattpocock-skills@mattpocock</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>humanize-korean</h3>
<div class="cmd"><code>/plugin marketplace add epoko77-ai/im-not-ai</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>/plugin install humanize-korean@im-not-ai</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>grammar-checker</h3>
<div class="cmd"><code>/plugin marketplace add daleseo/korean-skills</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>/plugin install korean-skills@korean-skills</code><button class="copy" type="button" data-copy>복사</button></div>
<p>설치가 끝나면 같은 폴더에서 클로드 코드를 다시 여세요.</p>
<aside class="writing-check" id="writing-code-check"><strong>설치 확인</strong><p>입력창에 <code>/plugin</code>을 입력하고 <strong>Installed</strong> 탭을 여세요. 아래 세 항목이 모두 켜져 있으면 준비됐어요.</p><ul><li>mattpocock-skills</li><li>humanize-korean</li><li>korean-skills</li></ul></aside>

## ① 글감만 있을 때 · 내 얘기 꺼내기
<p>영상 속 ‘그릴미’예요. 채팅에서는 <code>grilling</code>을 부르고, 클로드 코드에서는 <code>/grill-me</code>로 시작해요. 대괄호 안에 오늘 쓰고 싶은 글감을 한 줄 넣으세요.</p>
<h3>A · 클로드 채팅</h3>
<div class="cmd"><code>grilling 스킬로 [글감 한 줄]에 대해 나를 인터뷰해 줘</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>B · 클로드 코드</h3>
<div class="cmd"><code>/grill-me [내 글감 한 줄]로 짧은 글을 쓰고 싶어. 나를 인터뷰해 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
<p>클로드가 지금 물을 수 있는 질문을 묶어서 보내고, 질문마다 추천 답을 제시해요. 내가 본 장면이나 직접 한 선택을 답하세요.</p>
<p>쓸 이야기가 모이면 같은 대화에 <strong>“지금까지 내가 한 말로 초안 써 줘”</strong>라고 보내세요. 이 초안을 복사해서 ②에 넣어요.</p>
<p>[예시 준비 중]</p>

## ② 초안이 있을 때 · AI 말투 다듬기
<p>영상 속 ‘아임낫AI’예요. 대괄호 자리에 방금 만든 초안이나 따로 써 둔 글을 넣으세요.</p>
<h3>A · 클로드 채팅</h3>
<p><code>humanize-scan</code>은 6개 패턴을 살펴봐요. 손볼 곳이 많으면 먼저 표와 고친 문장 예시를 보여 줘요.</p>
<div class="cmd"><code>humanize-scan 스킬로 이 글 AI 티 빼 줘
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<p>표와 예시만 받았다면 “방금 고친 부분을 반영한 글 전체를 보여 줘”라고 보내세요. 그 글을 ③에서 교정해요.</p>
<h3>B · 클로드 코드</h3>
<p><code>humanize-korean</code>은 제작자가 정리한 85개 패턴을 기준으로 글 전체를 다듬어요.</p>
<div class="cmd"><code>/humanize-korean 내가 한 말, 숫자, 순서는 살려 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>케이크 가게 공지 전후 비교</h3>
<p>설명용으로 만든 공지를 클로드 코드의 <code>humanize-korean</code>으로 다듬은 결과예요.</p>
<dl class="writing-example"><div><dt>고치기 전</dt><dd>저희 가게는 고객 여러분의 편의성 향상을 위해 케이크 픽업 절차를 개선하는 작업을 진행했습니다. (…) 이에 따라 예약표의 위치를 계산대 옆으로 변경하는 조치를 취하였습니다. 결론적으로, 이번 개선은 단순한 위치 변경을 넘어 고객 만족도를 높이는 중요한 첫걸음이 될 것입니다.</dd></div><div><dt>고친 후</dt><dd>저희 가게가 고객 여러분의 편의를 위해 케이크 픽업 절차를 개선했습니다. (…) 그래서 예약표 위치를 계산대 옆으로 옮겼습니다. 이번 개선은 위치를 바꾼 데서 그치지 않고 고객 만족도를 높이는 첫걸음이 될 것입니다.</dd></div></dl>
<p>‘변경하는 조치를 취하였습니다’가 ‘옮겼습니다’로 줄었어요. 마지막 문장의 ‘첫걸음’은 남았어요. 내 말투에 맞는지 한 번 읽어 보세요.</p>

## ③ 올리기 직전 · 맞춤법 확인하기
<p>영상 속 ‘코리안 스킬즈 맞춤법 검사기’예요. <code>grammar-checker</code>에 게시할 글을 넣으면 맞춤법, 띄어쓰기, 문장부호를 살펴보고 확실한 오류와 권장 사항을 구분해 줘요.</p>
<h3>A · 클로드 채팅</h3>
<div class="cmd"><code>grammar-checker 스킬로 맞춤법 검사해 줘
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>B · 클로드 코드</h3>
<div class="cmd"><code>/korean-skills:grammar-checker 맞춤법, 띄어쓰기, 문장부호를 확인해 줘. 맨 아래에 최종본을 적어 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<h3>케이크 픽업 안내문 전후 비교</h3>
<dl class="writing-example"><div><dt>고치기 전</dt><dd>이제 이름은 한번만 말씀하시면 되요. 케이크 받으실때 기다리지 않으셔도 될꺼에요. 혹시 헷갈리시면 언제든지 물어봐주세요!!</dd></div><div><dt>고친 후</dt><dd>이제 이름은 한 번만 말씀하시면 돼요. 케이크 받으실 때 기다리지 않으셔도 될 거예요. 혹시 헷갈리시면 언제든지 물어봐 주세요!</dd></div></dl>

## 스킬이 보이지 않을 때
<h3>채팅에서 스킬이 작동하지 않을 때</h3>
<p>브라우저에서 <strong>플러그인 → 내 플러그인</strong>을 열고 해당 스킬이 목록에 있는지 확인하세요. 그런 다음 위의 A 요청문처럼 스킬 이름을 넣어 다시 보내세요.</p>
<h3>클로드 코드에서 명령이 보이지 않을 때</h3>
<p>같은 폴더에서 클로드 코드를 다시 여세요. <code>/plugin</code>의 <strong>Installed</strong> 탭에서 설치 상태를 확인할 수 있어요.</p>

## 설치 없이 써보는 글쓰기 프롬프트
<p>휴대폰에서 바로 글을 써보고 싶다면 아래에서 필요한 프롬프트를 하나 골라 일반 클로드 채팅창에 붙여넣으세요. 윤 쑨이 원본 지침을 짧게 줄인 버전이에요.</p>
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

## 출처
<p>세 스킬 모두 MIT 라이선스예요. 원작자 표시를 지켜 함께 보내 드려요.</p>
<ul>
<li><a href="https://github.com/mattpocock/skills">grill-me / grilling</a> · Matt Pocock</li>
<li><a href="https://github.com/epoko77-ai/im-not-ai">humanize-korean / humanize-scan</a> · epoko77-ai</li>
<li><a href="https://github.com/DaleSeo/korean-skills">grammar-checker</a> · DaleSeo</li>
</ul>
<p><a href="https://support.claude.com/en/articles/12512180-use-skills-in-claude">클로드 채팅에서 스킬 추가·관리하기</a> · <a href="https://code.claude.com/docs/en/plugins/install">클로드 코드에서 플러그인 설치하기</a></p>
