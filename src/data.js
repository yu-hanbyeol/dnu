// 사이트의 모든 문구와 데이터는 이 파일에서만 고치면 됩니다.

export const site = {
  name: 'DNU Studio',
  email: 'hello@dnu.studio',
  instagram: 'https://www.instagram.com/dnu.studio',
  instagramHandle: '@dnu.studio',
  location: 'Seoul',
}

export const hero = {
  // 메인 카피. 줄바꿈 위치는 배열로 나눕니다.
  title: ['보이는 것에서', '기억되는 것으로.'],
  lead: '키비주얼, 브랜딩, 웹디자인을 만드는 1인 그래픽 디자인 스튜디오입니다. 기획서 한 장을 사람들이 기억하는 장면으로 바꿉니다.',
  cta: { label: '작업 보기', href: '#works' },
}

export const services = [
  {
    title: '키비주얼',
    en: 'Key Visual',
    desc: '캠페인과 행사의 첫인상을 만드는 메인 이미지. 하나의 키비주얼에서 포스터, 배너, SNS까지 바리에이션을 확장합니다.',
    items: ['캠페인 키비주얼', '행사·팝업 그래픽', '바리에이션 확장'],
  },
  {
    title: '브랜딩',
    en: 'Branding',
    desc: '로고, 컬러, 타이포그래피를 하나의 시스템으로 묶어 작은 브랜드도 일관된 목소리를 내게 합니다.',
    items: ['로고·심볼', '브랜드 가이드', '패키지·사인'],
  },
  {
    title: '웹디자인',
    en: 'Web Design',
    desc: '랜딩페이지부터 기업 사이트까지. 보기 좋은 화면보다 읽히고 눌리는 화면을 만듭니다.',
    items: ['랜딩페이지', '기업·기관 사이트', '이벤트 페이지'],
  },
  {
    title: '편집·제작물',
    en: 'Editorial',
    desc: '리플렛, 브로슈어, 페이지물. 인쇄 사양과 후가공까지 고려해 끝까지 마무리합니다.',
    items: ['리플렛·브로슈어', '연차보고서', '행사 제작물'],
  },
]

export const filters = ['전체', '키비주얼', '브랜딩', '웹디자인', '편집']

// image: public/works/ 폴더에 같은 이름의 파일을 넣으면 자동으로 표시됩니다.
//        파일이 없으면 tone 색상의 임시 화면이 대신 나옵니다.
// tone: 임시 화면 색상 (paper, ink, red, blue, green, sand 중 하나)
export const works = [
  {
    title: 'Summer Festival 2026',
    client: '음악 페스티벌',
    cat: '키비주얼',
    year: 2026,
    summary: '3일간 열리는 야외 페스티벌의 메인 키비주얼과 현장 그래픽 120종.',
    image: '/works/summer-festival.jpg',
    tone: 'red',
  },
  {
    title: 'Finance App Launch',
    client: '금융사',
    cat: '웹디자인',
    year: 2025,
    summary: '신규 앱 출시 캠페인 랜딩페이지와 이벤트 페이지.',
    image: '/works/finance-app.jpg',
    tone: 'ink',
  },
  {
    title: 'Bloom Cafe',
    client: '로컬 카페',
    cat: '브랜딩',
    year: 2026,
    summary: '동네 카페의 로고, 메뉴판, 컵 슬리브까지 이어지는 브랜드 시스템.',
    image: '/works/bloom-cafe.jpg',
    tone: 'green',
  },
  {
    title: 'Pharma Annual Report',
    client: '제약사',
    cat: '편집',
    year: 2025,
    summary: '72쪽 분량의 연차보고서. 데이터 시각화와 표지 디자인.',
    image: '/works/pharma-report.jpg',
    tone: 'sand',
  },
  {
    title: 'Pop-up Store Seoul',
    client: '뷰티 브랜드',
    cat: '키비주얼',
    year: 2024,
    summary: '성수동 팝업스토어의 파사드, 사이니지, 굿즈 그래픽.',
    image: '/works/popup-seoul.jpg',
    tone: 'blue',
  },
  {
    title: 'Edu Platform Renewal',
    client: '교육 기관',
    cat: '웹디자인',
    year: 2024,
    summary: '온라인 학습 플랫폼 메인과 강의 상세 페이지 리뉴얼.',
    image: '/works/edu-platform.jpg',
    tone: 'paper',
  },
]

export const about = {
  title: '13년 동안 남의 이름으로 만든 것들을, 이제 직접 만듭니다.',
  body: '광고대행사와 디자인 에이전시에서 대기업 행사, 공공·금융·교육·제약 분야의 키비주얼과 웹디자인을 맡아 왔습니다. 팀장으로 일정과 퀄리티를 책임지던 방식 그대로, 처음 미팅부터 최종 납품까지 한 사람이 끝까지 책임집니다.',
  // 순서가 있는 경력이라 연도를 붙여 보여줍니다.
  timeline: [
    { period: '2013–2015', role: '자동차 광고 디자인' },
    { period: '2015–2018', role: '광고대행사 · 행사·콘서트·팝업 디자인' },
    { period: '2018–2026', role: '디자인 에이전시 팀장 · 키비주얼·웹디자인' },
    { period: '2026–', role: 'DNU Studio 설립' },
  ],
}

export const contact = {
  title: '함께 만들 프로젝트를 알려 주세요.',
  note: '일정과 예산을 간단히 남겨 주시면 1영업일 안에 답장 드립니다.',
  types: ['키비주얼', '브랜딩', '웹디자인', '편집·제작물', '기타'],
}
