---
주소: claude-writing-3
제목: AI 냄새 빼는 클로드 글쓰기 세팅 3가지
AI: Claude, Claude Code
주제: 글쓰기
문제: 클로드 글에 내 얘기가 빠지거나 말투가 어색할 때
해결: 릴스에서 본 글쓰기 스킬 세 가지를 클로드에 추가해요. grill-me로 내 얘기를 꺼내요. humanize-korean으로 어색한 표현을 다듬어요. 마지막에 grammar-checker로 맞춤법을 확인해요.
검색어: 그릴미, 아임낫AI, 코리안 스킬즈, grill-me, humanize-korean, humanize-scan, grammar-checker
업데이트: 2026-12-04
공식: https://support.claude.com/en/articles/12512180-use-skills-in-claude
본문형식: HTML 섹션
단계수: 2
---
## 시작하기
<p>2026년 12월 4일 기준으로 쓴 가이드예요. 클로드 화면이나 스킬이 업데이트되면 메뉴 이름과 결과가 조금 다를 수 있어요.</p>
<p><strong>영상 속 이름 → 공식 이름</strong> · 그릴미 = grill-me · 아임낫AI = im-not-ai(humanize-korean / humanize-scan) · 코리안 스킬즈 맞춤법 검사기 = korean-skills의 grammar-checker</p>
<p><strong>준비물</strong> · 컴퓨터, 클로드 계정, 글감 한 줄. 휴대폰으로 들어왔다면 설치는 컴퓨터에서 해 주세요.</p>

## 어디서 쓸지 먼저 고르세요
<div class="scroll"><table>
<tr><th></th><th>A. claude.ai에서 쓰기</th><th>B. 클로드 코드에서 쓰기</th></tr>
<tr><td>이런 분</td><td>평소 claude.ai 채팅으로 글을 쓰는 분 (대부분)</td><td>클로드 코드를 이미 쓰는 분 (Pro 이상 유료 플랜)</td></tr>
<tr><td>설치</td><td>바뀐 화면 기준 확인 중(곧 업데이트)</td><td>명령어 여섯 줄</td></tr>
<tr><td>im-not-ai</td><td>판별력 높은 6개 패턴만 보고, AI 티 정도와 고친 표본 문장을 보여 줘요</td><td>85개 세부 패턴을 다 보고 글 전체를 고쳐 줘요</td></tr>
</table></div>
<p>스킬은 설치한 곳에서만 보여요. 두 곳에서 쓰려면 각각 설치해 주세요.</p>

## 바꾸면 이렇게 달라져요
<h3>① grill-me · 뻔한 글에 내 얘기가 들어가요</h3>
<p>쓰기 전에 질문을 던져서, 내가 겪은 장면과 내 판단을 꺼내 줘요. 실제 결과 예시는 곧 추가할게요.</p>
<h3>② humanize-korean · AI 말투가 빠져요</h3>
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

## A. claude.ai에서 쓰기 (추천)
<h3>설치</h3>
<p>claude.ai 화면이 최근 바뀌어서, 바뀐 화면 기준 설치법을 확인하고 있어요. 확인되는 대로 이 자리에 업데이트할게요. 지금 바로 쓰고 싶다면 아래 B(클로드 코드)로 설치하세요.</p>
<h3>쓰기 (새 채팅에서)</h3>
<div class="cmd"><code>grill me. [내 글감 한 줄]로 짧은 글을 쓰고 싶어. 나를 인터뷰해 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
<p>질문에 답하세요. 글에 담을 이야기가 모이면 "초안 써 줘"라고 보내세요.</p>
<div class="cmd"><code>이 글 AI 티 있나 봐줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>이 글 맞춤법 검사해 줘. 내 말투는 살리고, 맨 아래에 최종본을 적어 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>

## B. 클로드 코드에서 쓰기
<details class="install-option"><summary>클로드 코드 설치 방법</summary>
<p>클로드 코드 입력창에 아래 여섯 줄을 붙여넣어요.</p>
<div class="cmd"><code>/plugin marketplace add mattpocock/skills
/plugin install mattpocock-skills@mattpocock
/plugin marketplace add epoko77-ai/im-not-ai
/plugin install humanize-korean@im-not-ai
/plugin marketplace add daleseo/korean-skills
/plugin install korean-skills@korean-skills</code><button class="copy" type="button" data-copy>복사</button></div>
<p>맥 데스크톱 앱에서 <code>/plugin</code>이 실행되지 않으면 ‘터미널’ 앱을 여세요. 각 줄의 <code>/plugin</code>을 <code>claude plugin</code>으로 바꾸세요. 여섯 줄을 순서대로 입력하세요.</p>
<p>설치가 끝나면 클로드 코드를 새로 여세요.</p>
</details>
<h3>쓰기</h3>
<div class="cmd"><code>/grill-me [내 글감 한 줄]로 짧은 글을 쓰고 싶어. 나를 인터뷰해 줘.</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>/humanize-korean 내가 한 말, 숫자, 순서는 살려 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>
<div class="cmd"><code>/korean-skills:grammar-checker 맞춤법, 띄어쓰기, 문장부호를 확인해 줘. 맨 아래에 최종본을 적어 줘.
[글 붙여넣기]</code><button class="copy" type="button" data-copy>복사</button></div>

## 막혔다면
<ul>
<li><strong>"Missing required skill.md file"</strong> → ZIP을 풀었다가 다시 묶은 경우예요. 받은 ZIP을 그대로 올려요.</li>
<li><strong>스킬이 안 불리고 그냥 답이 나와요</strong> → 이름을 불러요. 예: "humanize-scan 스킬로 이 글 봐 줘"</li>
<li><strong>클로드 코드에서 스킬을 못 찾아요</strong> → 클로드 코드를 새로 열어요.</li>
<li><strong>command not found: claude</strong> → 터미널용 클로드 코드가 없는 상태예요. A로 하세요.</li>
</ul>

## 이 가이드의 기준
<ul>
<li>작성일: 2026년 12월 4일</li>
<li>grill-me: mattpocock-skills 1.3.2</li>
<li>humanize-korean 2.4.8 (claude.ai용 humanize-scan도 같은 버전)</li>
<li>grammar-checker 1.0.1</li>
<li>세 스킬은 각 제작자가 만들고 관리해요. 윤 쑨이 만든 도구가 아니고, Anthropic 공식 기능도 아니에요.</li>
<li>화면이 다르면 제작자 저장소의 설명이 가장 정확해요.</li>
</ul>

## 만든 사람
<p>세 스킬 모두 MIT 라이선스예요. 원작자 표시를 지켜 함께 보내 드려요.</p>
<ul>
<li>grill-me / grilling (저장소: Skills For Real Engineers): Matt Pocock · <a href="https://github.com/mattpocock/skills">https://github.com/mattpocock/skills</a></li>
<li>humanize-korean / humanize-scan (저장소: im-not-ai · Humanize KR — 한글 AI 티 제거기): epoko77-ai · <a href="https://github.com/epoko77-ai/im-not-ai">https://github.com/epoko77-ai/im-not-ai</a></li>
<li>grammar-checker (저장소: korean-skills · 한국어 스킬): DaleSeo · <a href="https://github.com/DaleSeo/korean-skills">https://github.com/DaleSeo/korean-skills</a></li>
<li>스킬 올리는 법 (공식 도움말): <a href="https://support.claude.com/en/articles/12512180-use-skills-in-claude">https://support.claude.com/en/articles/12512180-use-skills-in-claude</a></li>
</ul>
