# 히스토리아(Historia)

중학교 3학년 역사② '삼국 시대' 원격 학습 플랫폼 프로토타입이다. 정적 사이트(빌드 없음)이며 GitHub Pages가 `main` 브랜치 루트를 그대로 공개한다.

- 공개 주소: https://sanghyen-18.github.io/historia-gwanggaeto/
- 첫 화면: `index.html` (역사 친구들 소개 · 학생/교사 로그인으로 이동)
- 학습 사이트: `prototype/index.html#화면코드` (예: `#H-00` 로그인, `#H-01` 홈)
- 캐릭터: `prototype/buddies.js`

## 로컬에서 보기
```
python3 -m http.server 8080
```
브라우저에서 http://localhost:8080 을 연다.

작업 규칙(화면 코드, 디자인 규칙, PR 절차)은 `AGENTS.md`를 따른다.
