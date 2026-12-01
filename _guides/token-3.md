---
주소: token-3
제목: 클로드 코드 토큰 아끼는 도구 3개
AI: Claude Code
주제: 토큰 절약
검색어: 케이브맨, 케이브 맨, 포니테일, 그래피파이, 그래피파이랩스
문제: 긴 답변, 길어진 코드, 반복해서 읽는 파일
해결: 클로드 코드 토큰이 금방 닳는다면, 어디서 아낄 수 있을까요? 답이 너무 길면 Caveman, 코드가 길어지면 Ponytail, 같은 파일을 자꾸 다시 읽으면 Graphify부터 보세요.
묶음설치프롬프트: |
  클로드 코드에서 토큰을 아끼려고 Caveman, Ponytail, Graphify를 설치하고 싶어. 나는 터미널이 익숙하지 않아. 먼저 지금 환경에서 명령을 직접 실행할 수 있는지 확인해 줘.

  이미 설치된 도구는 건너뛰고, 아래 공식 출처와 현재 설치 안내를 확인한 다음 하나씩 설치해 줘.

  1. Caveman — https://github.com/JuliusBrussee/caveman
  2. Ponytail — https://github.com/DietrichGebert/ponytail
  3. Graphify — https://github.com/Graphify-Labs/graphify

  Graphify는 먼저 Python 버전과 uv 또는 pipx 설치 여부를 확인해 줘. 준비물이 부족하면 무엇이 필요한지 쉽게 설명하고, 추가 설치 전에 나에게 물어봐.

  이번에는 설치와 설치 여부 확인까지만 해 줘. 클라우드 연결, 파일 전송, 프로젝트 지도 생성은 내가 나중에 선택할게.

  명령을 직접 실행할 수 없는 단계에서는 내가 어느 창에 무엇을 입력해야 하는지 한 줄씩 알려줘. 내 실행 결과를 보기 전에는 성공으로 표시하지 마.

  마지막에는 도구별로 ‘이미 설치됨 / 설치 완료 / 추가 작업 필요’ 중 하나를 표시하고, 추가 작업이 있으면 내가 다음에 할 일 한 가지만 알려줘.
업데이트: 2026-12-01
읽는시간:
---
## 공통 주의
명령어는 한 줄씩 보내기
데스크톱 앱에서 /plugin을 치면 플러그인 창만 열림 → 맥 터미널에서 앞에 claude를 붙여서
이름이 비슷한 도구가 보이면 설치 전에 공식 GitHub 주소를 확인해 주세요.

# 도구별 안내
---
주소: caveman
제목: Caveman
AI: Claude Code
주제: 토큰 절약
문제: 답이 쓸데없이 길다면
해결: 답을 짧게 줄여 줌
업데이트:
읽는시간:
설치시간:
사용시간:
공식: https://github.com/JuliusBrussee/caveman
원리: 말풍선
원리전: 긴 설명
원리후: 짧은 답
용어: 토큰은 AI가 읽고 쓰는 텍스트를 나누어 세는 단위입니다.
---
## 원리가 뭐냐면요?
케이브맨을 켜면 클로드가 답을 쓸 때 적용하는 규칙이 생겨요. 인사나 같은 말의 반복은 덜고, 명령어와 파일 이름처럼 따라 하는 데 필요한 정보는 남겨요. 그래서 한 번 답할 때 쓰는 토큰이 줄어들 수 있어요.
예를 들어 “어떤 파일을 열어요?”라고 물었다고 해볼게요. “네, 설정을 바꾸고 싶으시다면 먼저 config.json 파일을 열어 주시면 됩니다”가 “config.json을 여세요”가 되는 식이에요.

## 설치
맥에서 ⌘ + 스페이스를 누르고 ‘터미널’을 검색해서 열어주세요. 첫 줄을 보내고 끝나면 다음 줄을 보내세요.
```
claude plugin marketplace add JuliusBrussee/caveman
claude plugin install caveman@caveman
```

## 쓰는 법
데스크톱 앱에서 켜기
```
/caveman:caveman
```
터미널 클로드 코드에서 켜기
```
/caveman
```
더 짧게 답하도록 설정하기. 아래에서 하나를 선택하세요.
```
/ultracave
/megacave
```
끄기
```
stop caveman
```

## 막히는 곳과 푼 방법
증상 | 원인 | 해결
--- | --- | ---
앱 입력창에서 오류 | 두 줄을 한 번에 넣음 | 맥 터미널에서 한 줄씩 보내기
터미널에서 zsh 오류 | 맥 터미널에 /plugin만 입력함 | 설치에 적힌 대로 앞에 claude 붙이기
앱 검색에 같은 이름이 나옴 | 이름만으로는 제작자를 구분하기 어려움 | 공식 GitHub 주소 JuliusBrussee/caveman과 대조하기

## 제작자 숫자
개발 질문 10개 출력 토큰 6,983 → /caveman 4,119 → /ultracave 2,693 (재측정 안 된 수치).
효과의 상당 부분은 '간결하게 답하라'는 기본 지시에서 온다고 제작자가 밝힘.

## 쓰기 전에 꼭 볼 것
caveman login 후 Auto를 켜면 요청·첨부 파일이 Caveman Cloud로 감.
npx로 CLI를 깔았다면
```
caveman telemetry off
```

# 도구별 안내
---
주소: ponytail
제목: Ponytail
AI: Claude Code
주제: 토큰 절약
문제: 코드를 너무 길게 쓴다면
해결: 꼭 필요한 코드만 쓰게 함
업데이트:
읽는시간:
설치시간:
사용시간:
공식: https://github.com/DietrichGebert/ponytail
원리: 코드
원리전: 길어진 코드
원리후: 필요한 줄
용어: 벤치마크는 정해 둔 작업을 수행해 결과를 비교하는 시험입니다.
---
## 원리가 뭐냐면요?
포니테일은 클로드가 코드를 쓰기 전에 한 가지를 먼저 보게 해요. “이미 있는 기능으로 이 부탁을 해결할 수 있을까?” 여기서 쓸 만한 걸 찾으면 새로 작성할 코드가 줄어요.
예를 들어 “닉네임은 10자까지만 입력하게 해줘”라고 부탁했다고 해볼게요. 웹 입력칸에는 원래 글자 수를 제한하는 기능이 있어요. 글자를 칠 때마다 길이를 세는 코드를 따로 짤 필요 없이, 입력칸에 maxlength="10"을 붙이면 돼요.

## 설치
이번엔 평소 클로드 코드에 부탁을 쓰던 대화창에 한 줄씩 보내주세요. 앱에서 안 되면 맥 터미널에서 앞에 claude를 붙이세요.
```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

## 쓰는 법
강도 선택
/ponytail lite · full · ultra
끄기
```
/ponytail off
```
점검
```
/ponytail-review
```
효과 보기
```
/ponytail-gain
```

## 막히는 곳과 푼 방법
증상 | 원인 | 해결
--- | --- | ---
앱에서 설치가 안 됨 | | 맥 터미널에서 앞에 claude를 붙여 한 줄씩 실행

## 제작자 숫자
스킬 없음 대비 코드량 -53%, 시간 -41%, 비용 -26%, 토큰 -45% (제작자 자체 벤치마크, 39개 작업 × 5회, Opus 5.5).

## 쓰기 전에 꼭 볼 것
설치는 GitHub DietrichGebert/ponytail 또는 npm @dietrichgebert/ponytail에서만.
코드에 shortcut: 주석이 남을 수 있음.

# 도구별 안내
---
주소: graphify
제목: Graphify
AI: Claude Code
주제: 토큰 절약
문제: 파일을 매번 다시 읽는다면
해결: 폴더를 지도로 만들어 두고 지도에서 찾게 함
업데이트:
읽는시간:
설치시간:
사용시간:
공식: https://github.com/Graphify-Labs/graphify
원리: 지도
원리전: 파일마다 열기
원리후: 지도에서 찾기
용어: 여기서 지도는 파일과 코드 사이의 연결을 점과 선으로 나타낸 그림입니다.
---
## 원리가 뭐냐면요?
그래피파이는 먼저 코드에서 파일과 함수가 어떻게 연결되는지 읽고, 그 관계를 검색할 수 있는 지도로 저장해요. 다음에 질문하면 이 지도로 살펴볼 코드의 범위를 먼저 좁힐 수 있어요.
예를 들어 “주문을 취소하면 환불도 돼?”라고 물었다고 해볼게요. 지도에서 ‘주문 취소’가 ‘환불 요청’을 부르는 관계를 찾으면, 그 두 곳의 코드를 열어서 어떤 조건일 때 환불하는지 확인할 수 있어요.

## 설치
준비물은 Python 3.11.5~3.14, uv(또는 pipx)입니다.
맥 터미널에서 한 줄씩 실행하세요.
```
uv tool install graphifyy
graphify install
```

## 쓰는 법
클로드 코드에서 지도 만들기
```
/graphify .
```
프로젝트의 graphify-out 폴더에서 graph.html을 열어보세요. 점과 선으로 연결된 지도가 보이면 첫 단계는 끝이에요.
질문하기
```
/graphify query "질문"
```
바뀐 파일만 반영하기
```
/graphify . --update
```

## 막히는 곳과 푼 방법
증상 | 원인 | 해결
--- | --- | ---

## 제작자 숫자
README에 토큰 절감률은 없음. 코드 파일로 지도를 만들 땐 AI 크레딧 0.

## 쓰기 전에 꼭 볼 것
문서·PDF·이미지는 지금 쓰는 AI 모델로 보내짐(코드만 쓰려면 --code-only).
질문 내용이 ~/.cache/graphify-queries.log에 남음(끄기: GRAPHIFY_QUERY_LOG_DISABLE=1).
호스팅 MCP(api.graphify.com)를 연결하면 질문이 외부 서버로 감.
