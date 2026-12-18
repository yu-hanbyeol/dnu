# DNU Studio — 샘플 홈페이지

React + Vite로 만든 1인 디자인 스튜디오 소개 페이지 샘플입니다.

## 구성

- **Header** — 스크롤 시 배경이 생기는 고정 헤더, 모바일 햄버거 메뉴
- **Hero** — 메인 카피, 떠다니는 도형, 흐르는 키워드 띠
- **Services** — 키비주얼·브랜딩·웹디자인·편집 4개 분야
- **Works** — 카테고리 필터가 있는 작업물 그리드
- **About** — 소개와 숫자 지표
- **Contact** — 문의 폼 (샘플이라 실제 전송은 안 됨)

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # dist/ 폴더에 배포용 빌드
```

## 내용 바꾸기

문구와 작업물 목록은 `src/data.js` 한 파일에 모여 있습니다.
색상은 `src/index.css` 맨 위 `:root`의 `--accent` 값을 바꾸면 전체가 바뀝니다.
