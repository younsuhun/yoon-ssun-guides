---
주소: token-3
제목: 클로드 코드 토큰 아끼는 도구 3개
AI: Claude Code
주제: 토큰 절약
검색어: 케이브맨, 케이브 맨, 포니테일, 그래피파이, 그래피파이랩스
문제: 긴 답변, 길어진 코드, 반복해서 읽는 파일
해결: 토큰을 쓰는 상황에 맞춰 도구를 골라 설치하고 사용해 보세요.
업데이트:
읽는시간:
---
## 공통 주의
명령어는 한 줄씩 보내기
데스크톱 앱에서 /plugin을 치면 플러그인 창만 열림 → 맥 터미널에서 앞에 claude를 붙여서
앱 플러그인 검색에 이름만 같은 가짜가 있으니 출처(깃허브 주소) 확인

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
## 설치
맥 터미널에서 한 줄씩 실행하세요.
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
앱 검색에 같은 이름이 나옴 | 제공된 기록에서 akramsystems, petrovicistefan 2개 발견 | 공식 GitHub 주소 JuliusBrussee/caveman과 대조하기

## 제작자 숫자
개발 질문 10개 출력 토큰 6,983 → /caveman 4,119 → /ultracave 2,693 (재측정 안 된 수치).
효과의 상당 부분은 '간결하게 답하라'는 기본 지시에서 온다고 제작자가 밝힘.

## 내가 재 본 결과
측정 후 추가 예정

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
## 설치
클로드 코드 입력창에 한 줄씩 보내세요. 앱에서 안 되면 맥 터미널에서 앞에 claude를 붙이세요.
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

## 내가 재 본 결과
측정 후 추가 예정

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
graphify-out/graph.html로 지도 확인.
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

## 내가 재 본 결과
측정 후 추가 예정

## 쓰기 전에 꼭 볼 것
문서·PDF·이미지는 지금 쓰는 AI 모델로 보내짐(코드만 쓰려면 --code-only).
질문 내용이 ~/.cache/graphify-queries.log에 남음(끄기: GRAPHIFY_QUERY_LOG_DISABLE=1).
호스팅 MCP(api.graphify.com)를 연결하면 질문이 외부 서버로 감.
