export const site = {
  name: 'DNU Studio',
  email: 'hello@dnu.studio',
  instagram: 'https://www.instagram.com/dnu.studio',
  instagramHandle: '@dnu.studio',
  location: 'Seoul, Korea',
}

export const hero = {
  title: ['Design', 'You'],
  lead: ['디앤유는 브랜드와 사람을 연결하는', '그래픽 디자인 스튜디오입니다.'],
}

// 실제 의뢰 건은 concept을 false로 바꾸고 client에 공개할 의뢰처를 입력합니다.
// featured가 true인 프로젝트는 첫 화면에도 표시됩니다.
export const works = [
  {
    title: 'Summer Festival 2026',
    cat: '키비주얼',
    year: 2026,
    concept: true,
    featured: true,
    scope: '페스티벌 포스터 · 옥외 그래픽',
    summary: '야외 공연의 열기를 주홍색과 검은색의 대비로 담았습니다. 멀리서도 읽히는 굵은 글자와 소리의 파동을 닮은 패턴이 포스터 네 장을 하나의 장면으로 연결합니다.',
    image: '/works/summer-festival.webp',
    smallImage: '/works/summer-festival-960.webp',
    width: 2172,
    focus: '39%',
    alt: '회색 벽에 나란히 붙은 주홍색과 흑백의 서머 페스티벌 포스터 네 장',
  },
  {
    title: 'Bloom Cafe',
    cat: '브랜딩',
    year: 2026,
    concept: true,
    featured: true,
    scope: '로고 · 원두 패키지 · 테이크아웃 컵',
    summary: '이름 속 두 개의 o를 꽃잎처럼 이어 작은 카페의 로고를 만들었습니다. 크림색 컵과 올리브색 원두 봉투는 바탕색과 로고색을 서로 바꿔 한 쌍으로 보이게 했습니다.',
    image: '/works/bloom-cafe.webp',
    smallImage: '/works/bloom-cafe-960.webp',
    width: 1774,
    focus: '40%',
    alt: '꽃잎 모양의 심벌과 블룸 로고가 인쇄된 커피 컵과 올리브색 원두 봉투',
  },
  {
    title: 'Finance App Launch',
    cat: '웹디자인',
    year: 2025,
    concept: true,
    scope: '서비스 출시 랜딩 페이지',
    summary: '자산의 흐름을 끊김 없이 이어지는 유리 고리로 표현했습니다. 첫 화면에서 서비스 소개를 읽은 뒤 바로 앱 다운로드로 이어지도록 화면을 구성했습니다.',
    image: '/works/finance-app.webp',
    layout: 'finance',
    alt: '짙은 남색 화면에 푸른 유리 고리를 배치한 금융 서비스 웹디자인',
  },
  {
    title: 'MORU Pop-up Seoul',
    cat: '키비주얼',
    year: 2024,
    concept: true,
    featured: true,
    scope: '팝업 스토어 · 윈도 그래픽',
    summary: '성수동의 거친 콘크리트와 대비되는 연분홍 패브릭으로 쇼윈도를 채웠습니다. 깊이감 있는 주름 위에 흰색 워드마크를 얹어 거리에서 브랜드가 먼저 눈에 들어오게 했습니다.',
    image: '/works/popup-seoul.webp',
    smallImage: '/works/popup-seoul-960.webp',
    width: 1860,
    alt: '연분홍 패브릭 설치물 위에 흰색 모루 로고를 적용한 팝업 스토어 전면',
  },
  {
    title: 'Pharma Annual Report',
    cat: '편집',
    year: 2025,
    concept: true,
    scope: '연차보고서 · 표지 디자인',
    summary: '얇은 유리판이 겹쳐 하나의 곡선을 이루는 모습에서 연구가 쌓이는 시간을 떠올렸습니다. 청색 그래픽이 표지부터 책등까지 이어져 책을 꽂아도 한눈에 구별됩니다.',
    image: '/works/pharma-report.webp',
    alt: '파란 곡선 그래픽을 인쇄한 흰색 연차보고서 두 권',
  },
  {
    title: 'Edu Platform Renewal',
    cat: '웹디자인',
    year: 2024,
    concept: true,
    scope: '온라인 교육 플랫폼 · 메인 페이지',
    summary: '손으로 종이를 접고 쌓으며 배우는 과정을 입체 도형으로 옮겼습니다. 강의를 처음 찾는 사람도 탐색을 시작하기 쉽도록 첫 화면의 선택지를 단순하게 정리했습니다.',
    image: '/works/edu-platform.webp',
    layout: 'education',
    alt: '보라색과 노란색 종이 조형물을 사용한 온라인 교육 사이트 메인 화면',
  },
]

export const services = [
  {
    title: '키비주얼',
    en: 'Key Visual',
    desc: '행사와 캠페인의 핵심 메시지를 한 장의 이미지로 만듭니다. 같은 그래픽이 무대부터 모바일 화면까지 자연스럽게 이어지도록 매체별로 다듬습니다.',
    items: ['캠페인 비주얼', '포스터', '행사·팝업 그래픽'],
  },
  {
    title: '브랜딩',
    en: 'Branding',
    desc: '브랜드의 성격을 담은 로고와 색, 서체를 설계합니다. 패키지와 매장 사인에 어떻게 적용하는지 예시를 담은 가이드도 함께 만듭니다.',
    items: ['로고·심벌', '브랜드 가이드', '패키지·사인'],
  },
  {
    title: '웹디자인',
    en: 'Web Design',
    desc: '방문자가 알고 싶은 정보를 먼저 읽고 다음 행동을 선택할 수 있도록 페이지를 설계합니다. PC와 모바일의 화면 크기에 맞춰 글과 이미지의 순서를 조정합니다.',
    items: ['랜딩 페이지', '기업·기관 사이트', '이벤트 페이지'],
  },
  {
    title: '편집·제작물',
    en: 'Editorial',
    desc: '긴 글과 복잡한 수치에 읽는 순서를 만듭니다. 책의 판형과 종이부터 제본, 후가공, 인쇄용 파일까지 한 흐름으로 설계합니다.',
    items: ['리플릿', '브로슈어', '연차보고서'],
  },
]

export const about = {
  title: '당신의 브랜드를 위한 디자인, 디앤유.',
  body: '광고대행사와 디자인 에이전시에서 13년간 기업과 공공기관의 디자인을 맡았습니다. 디앤유에서는 첫 미팅을 진행한 디자이너가 기획부터 최종 납품까지 직접 작업합니다.',
  timeline: [
    { period: '2013–2015', role: '자동차 광고 디자인' },
    { period: '2015–2018', role: '광고대행사 · 행사·콘서트·팝업 디자인' },
    { period: '2018–2026', role: '디자인 에이전시 팀장 · 키비주얼·웹디자인' },
    { period: '2026–', role: 'DNU Studio 설립' },
  ],
}

export const contact = {
  title: '어떤 프로젝트를 준비하고 계세요?',
  note: '작업 범위와 희망 일정을 알려주시면 1영업일 안에 답장드릴게요.',
  types: [...services.map((service) => service.title), '기타'],
}
