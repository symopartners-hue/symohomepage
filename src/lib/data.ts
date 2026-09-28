export const company = {
  name: "주식회사 시모파트너스",
  nameEn: "SYMOPARTNERS CO., LTD.",
  ceo: "최대한",
  phone: "1688-6077",
  email: "symopartners@gmail.com",
  address: "서울특별시 강동구 상암로4길 23 웰빙타워 203호",
  addressShort: "서울시 강동구 상암로4길 23 웰빙타워 203호",
  bizNo: "785-81-03349",
  mailOrder: "제 2026-서울강동-1416호",
  bank: "신한은행 140-015-727134 (주)시모파트너스",
  hours: "평일 09:00 – 18:00",
  subway: "8호선 암사역에서 도보 5분",
  founded: "2025.08",
} as const;

export const nav = [
  { href: "/company", label: "Company" },
  { href: "/business", label: "Business" },
  { href: "/service", label: "Service" },
  { href: "/work", label: "Work" },
  { href: "/newsroom", label: "Newsroom" },
] as const;

export const products = [
  {
    slug: "durmion",
    name: "두르미온",
    nameEn: "DURMION",
    index: "01",
    tag: "Flagship Platform",
    oneLiner: "현장을 한 번에 두르는 통합 운영 플랫폼",
    summary:
      "상담, 발송, 행정, 리스크까지 조합·회원 운영의 전 과정을 하나의 시스템으로 묶습니다. 시모PMS 엔진 위에 올라간 플래그십입니다.",
    problem: "현장마다 엑셀, 메신저, 전화가 흩어져 있으면 응대는 느려지고 기록은 사라집니다.",
    solution:
      "두르미온은 상담·발송·문서·납부·리스크를 한 운영 화면에서 움직이게 합니다. 퇴사와 충원에도 데이터가 남습니다.",
    features: [
      { title: "원스톱 운영 콘솔", desc: "상담 이력, 발송, 행정 문서, 납부 현황을 한 화면에서 연결합니다." },
      { title: "시모PMS 엔진", desc: "자체 개발 전산으로 조합원·회원 데이터를 표준화하고 연속성을 보장합니다." },
      { title: "증거화 기록", desc: "계약·상담·발송 로그를 남겨 법적 리스크를 낮춥니다." },
      { title: "현장 맞춤 패키지", desc: "지역주택조합, 민간임대, 회원제 사업장에 맞춰 모듈을 붙입니다." },
    ],
  },
  {
    slug: "johabwon24",
    name: "조합원24",
    nameEn: "JOHABWON24",
    index: "02",
    tag: "Member Portal",
    oneLiner: "조합원이 24시간 직접 확인하는 소통 창구",
    summary:
      "공지, 납부, 문서, Q&A를 조합원 손에 바로 올립니다. 전화가 폭주하기 전에 정보가 먼저 도착합니다.",
    problem: "조합원은 궁금한데, 사무실은 퇴근했고, 소문은 SNS에서 먼저 돕니다.",
    solution:
      "조합원24는 언제든 열어볼 수 있는 전용 창구입니다. 공지와 발송이 연동되어 중복 안내가 사라집니다.",
    features: [
      { title: "24시간 셀프 조회", desc: "공지, 일정, 납부, 서류를 조합원이 직접 확인합니다." },
      { title: "공지·발송 연동", desc: "사이트에 올린 내용이 문자·메일·우편과 한 흐름으로 나갑니다." },
      { title: "온라인 Q&A", desc: "반복 민원을 공개 답변으로 줄이고, 개별 상담은 상담 모듈로 넘깁니다." },
      { title: "신뢰 UI", desc: "현장 브랜드에 맞춘 전용 사이트로 조합의 얼굴을 만듭니다." },
    ],
  },
  {
    slug: "bunyangbae",
    name: "분양배",
    nameEn: "BUNYANGBAE",
    index: "03",
    tag: "Sales & Allocation",
    oneLiner: "분양·배정·상담을 한 흐름으로",
    summary:
      "분양 상담부터 세대 배정, 후속 관리까지 영업 파이프라인을 디지털로 붙입니다. 분양대행의 실행력을 시스템에 담습니다.",
    problem: "상담 기록은 개인 휴대폰에 있고, 배정 현황은 또 다른 엑셀에 있습니다.",
    solution:
      "분양배는 상담 리드, 관심 세대, 배정 상태, 후속 콜을 한 파이프라인으로 봅니다.",
    features: [
      { title: "상담 파이프라인", desc: "유입부터 계약까지 단계별로 담당자와 이력을 남깁니다." },
      { title: "배정 현황판", desc: "세대·타입·우선순위를 한눈에 보고 중복 약속을 막습니다." },
      { title: "현장 브리핑", desc: "시행·대행·상담 인력이 같은 숫자를 보고 움직입니다." },
      { title: "분양 이후 이관", desc: "계약 이후 조합원24·두르미온으로 자연스럽게 넘깁니다." },
    ],
  },
  {
    slug: "pumieum",
    name: "품이음",
    nameEn: "PUMIEUM",
    index: "04",
    tag: "Trust & Community",
    oneLiner: "사람과 현장을 잇는 참여 플랫폼",
    summary:
      "이벤트, 참여형 콘텐츠, 커뮤니티로 조합원·회원과의 거리를 좁힙니다. 불신은 설명이 아니라 경험으로 줄어듭니다.",
    problem: "일방적인 공문만 오가면 관계는 관리가 아니라 통보가 됩니다.",
    solution:
      "품이음은 참여 이벤트와 양방향 소통으로 ‘우리 현장’이라는 감각을 다시 만듭니다.",
    features: [
      { title: "참여형 이벤트", desc: "온라인 이벤트와 현장 프로그램을 한 캘린더에서 운영합니다." },
      { title: "신뢰 콘텐츠", desc: "진행 상황, FAQ, 스토리를 꾸준히 쌓아 오해를 줄입니다." },
      { title: "양방향 창구", desc: "의견 수렴과 피드백이 기록으로 남아 후속 조치가 됩니다." },
      { title: "브랜드 이음", desc: "현장의 톤앤매너를 유지한 채 시모 운영 체계와 연결합니다." },
    ],
  },
  {
    slug: "pyeonhaejini",
    name: "편해지니",
    nameEn: "PYEONHAEJINI",
    index: "05",
    tag: "Ops Automation",
    oneLiner: "운영자가 편해지는 업무 자동화",
    summary:
      "문자·메일·우편 발송, 문서 보관, 반복 행정까지. 하면 할수록 편해지도록 백오피스를 설계했습니다.",
    problem: "잘하는 담당자가 나가면 업무도 같이 사라집니다.",
    solution:
      "편해지니는 반복 업무를 표준 프로세스로 바꿉니다. 사람이 바뀌어도 일은 남습니다.",
    features: [
      { title: "다채널 발송", desc: "문자·메일·우편을 한 번에 보내고 누락·중복 없는 리포트를 받습니다." },
      { title: "문서 보관함", desc: "계약, 공문, 상담 기록을 체계적으로 쌓아 소송 리스크를 낮춥니다." },
      { title: "업무 체크리스트", desc: "현장별 할 일을 템플릿화해 新人도 같은 품질로 움직입니다." },
      { title: "운영 리포트", desc: "응대율, 발송, 납부, 민원 추이를 주간 단위로 봅니다." },
    ],
  },
] as const;

export type ProductSlug = (typeof products)[number]["slug"];

export const milestones = [
  {
    date: "2025.08",
    title: "주식회사 시모파트너스 설립",
    label: "Founded",
    desc: "IT 플랫폼과 현장 실행력을 한 회사에 모았습니다. 조합·회원 관리를 시스템으로 풀겠다는 선언이 시작입니다.",
  },
  {
    date: "2026.01",
    title: "연구개발전담부서 인정",
    label: "R&D Center",
    desc: "두르미온과 시모PMS를 중심으로 자체 제품 연구개발을 공식화했습니다. 외주가 아니라 우리 기술로 갑니다.",
  },
  {
    date: "2026.03",
    title: "중진공 청년사관학교 입교",
    label: "KOSME",
    desc: "중소벤처기업진흥공단 청년사관학교에 입교하며 성장의 속도를 올렸습니다. 검증받는 단계에 들어섰습니다.",
  },
  {
    date: "2026.08",
    title: "벤처기업 인증",
    label: "Venture",
    desc: "기술성과 성장성을 인정받았습니다. 이제 시작일 뿐입니다. 다음 이정표는 아직 비어 있습니다.",
  },
] as const;

export const works = [
  {
    status: "진행중",
    title: "남양주 민간임대아파트",
    type: "민간임대",
    loc: "경기도 남양주시",
    year: "2025~",
    image: "/placeholder.jpg",
  },
  {
    status: "진행중",
    title: "중랑구 기업형 민간임대아파트",
    type: "기업형 민간임대",
    loc: "서울시 중랑구",
    year: "2025~",
    image: "/placeholder.jpg",
  },
  {
    status: "진행중",
    title: "김포양곡 지역주택조합",
    type: "지역주택조합",
    loc: "경기도 김포시",
    year: "2025~",
    image: "/placeholder.jpg",
  },
  {
    status: "예정",
    title: "용인 기업형 민간임대 아파트",
    type: "기업형 민간임대",
    loc: "경기도 용인시",
    year: "예정",
    image: "/placeholder.jpg",
  },
] as const;

export const orgs = [
  { name: "IT / WEB", desc: "시모PMS·자체 제품 개발, 웹·앱, 데이터와 API" },
  { name: "디자인", desc: "브랜딩, 안내문, 현장 사이트, 광고 비주얼" },
  { name: "TM", desc: "상담, 해지방어, 납부 안내, 초기 응대" },
  { name: "문서·기록", desc: "공문, 계약, 발송 이력, 행정 아카이브" },
  { name: "영업", desc: "제안, 계약, 현장 온보딩, 관계 관리" },
  { name: "경영지원", desc: "인사, 총무, 회계 — 조직이 제품에 집중하게" },
] as const;

export const people = [
  { name: "Who's NEXT", role: "", team: "", image: "", mystery: true },
  { name: "수아", role: "Designer", team: "디자인 팀장", image: "/제니.png" },
  { name: "준혁", role: "Software Engineer", team: "개발팀장", image: "/준혁.png" },
  { name: "지수", role: "Operator", team: "CS 팀장", image: "/지수.png" },
  { name: "영미", role: "Planner", team: "경영지원", image: "/영미.png" },
  { name: "창섭", role: "Account Manager", team: "영업", image: "/창섭.png" },
] as const;

export const results = [
  { value: "30–50%", label: "운영비 절감", note: "직접 운영 대비 패키지 효율" },
  { value: "+25%p", label: "납부율 상승", note: "소통 기반 자발 납부 유도" },
  { value: "100%", label: "데이터 보존", note: "퇴사·충원에도 기록이 남음" },
  { value: "70%", label: "민원 해소", note: "현장 케이스 기준 체감" },
] as const;

export const workWays = [
  {
    n: "01",
    en: "Leadership",
    t: "리더십",
    tag: "리더십을 가진 인재",
    d: "누구나, 언제든 리더가 될 수 있습니다.",
    body: "직급이 아니라 책임으로 리드합니다. 맡은 일의 주인이 되고, 결정을 다음 사람에게 미루지 않습니다. 스스로 방향을 잡고, 팀이 같은 속도로 움직이게 만듭니다.",
    image: "/leadership.jpg",
  },
  {
    n: "02",
    en: "Challenge",
    t: "도전",
    tag: "도전을 두려워 하지 마라",
    d: "성장을 위한 도전을 응원합니다.",
    body: "작은 도전의 결과가 모여 혁신을 만들어 냅니다. 성공과 실패에 연연하지 않습니다. 실패를 두려워하지 않고, 도전하는 용기를 항상 응원합니다.",
    image: "/challenge.jpg",
  },
  {
    n: "03",
    en: "Goal",
    t: "목표",
    tag: "목표는 선명하게",
    d: "명확한 목표로 성과를 만듭니다.",
    body: "모호한 일은 목표부터 씁니다. 숫자와 마일스톤으로 개발과 운영이 같은 방향을 보고, 끝나는 지점을 공유합니다.",
    image: "/goal.jpg",
  },
  {
    n: "04",
    en: "Passion",
    t: "열정",
    tag: "열정을 멈추지 마라",
    d: "끝까지 붙는 열정이 완성도를 만듭니다.",
    body: "현장과 코드를 같은 속도로 돌립니다. 완성도가 일정의 기준이고, 끝까지 붙습니다. 뜨거운 하루가 제품의 온도가 됩니다.",
    image: "/passion.jpg",
  },
  {
    n: "05",
    en: "Collab",
    t: "협업",
    tag: "함께 가는 동료",
    d: "한 화면을 같이 보고, 같이 올립니다.",
    body: "개발, 디자인, 운영이 같은 테이블에 앉습니다. 혼자 빠른 것보다, 같이 맞는 방향을 택합니다.",
    image: "/collab.jpg",
  },
  {
    n: "06",
    en: "Trust",
    t: "신뢰",
    tag: "신뢰로 남는 일",
    d: "기록이 남으면 신뢰가 쌓입니다.",
    body: "말보다 로그를 남깁니다. 퇴사와 충원에도 현장의 맥락이 끊기지 않게, 일을 증거로 남깁니다.",
    image: "/placeholder.jpg",
  },
] as const;

export const welfare = [
  { image: "/점심식대.png", t: "점심식대 지원", d: "매일 점심은 기본, 야근 시 석식까지 챙겨드립니다." },
  { image: "/간식창고.png", t: "무제한 간식 창고", d: "간식부터 음료, 건강식까지! 언제든 OK" },
  { image: "/교육비.png", t: "교육비 지원", d: "배우고 싶은 것이 있다는건 축복입니다" },
  { image: "/경조금.png", t: "각종 경조금", d: "생일·결혼·출산 등의 경조사를 회사가 같이 챙깁니다." },
  { image: "/명절선물.png", t: "명절선물", d: "설·추석 선물과 든든한 귀성비로 길을 덜어줍니다." },
  { image: "/복리비.png", t: "복리비", d: "교통·통신비와 월세를 지원해 드립니다." },
  { image: "/시모데이.png", t: "해피 시모데이", d: "한 달에 한 번, 조금 더 일찍 퇴근합니다." },
  { image: "/정부지원.png", t: "각종 정부 지원", d: "받을 수 있는 지원을 찾고, 경제적으로 돕습니다." },
] as const;

export const workplaces = [
  { src: "/placeholder.jpg", t: "본사 오피스", d: "서울 강동, 상암로 웰빙타워" },
  { src: "/placeholder.jpg", t: "워크스페이스", d: "제품과 현장이 같은 복도를 씁니다" },
  { src: "/placeholder.jpg", t: "제품 개발", d: "두르미온과 시모PMS를 직접 만듭니다" },
  { src: "/placeholder.jpg", t: "캠페인 현장", d: "광고와 운영이 한 일정으로 붙습니다" },
  { src: "/placeholder.jpg", t: "운영 현장", d: "조합·회원 단지를 시스템으로 돌립니다" },
  { src: "/placeholder.jpg", t: "영상 스튜디오", d: "기획부터 편집까지 한 팀에서" },
] as const;

export const naverBlog = "https://section.blog.naver.com/" as const;

export const news = [
  {
    slug: "venture-certified",
    date: "2026.08",
    year: "2026",
    kind: "press",
    category: "기업",
    title: "벤처기업 인증",
    excerpt:
      "기술성과 성장성을 인정받았습니다. 이제 시작일 뿐입니다.\n자체 플랫폼과 현장 운영 역량을 바탕으로 심사를 통과했습니다.\n앞으로의 제품 고도화와 확장에 속도를 더하겠습니다.",
    image: "/placeholder.jpg",
    href: naverBlog,
  },
  {
    slug: "platform-field",
    date: "2026.06",
    year: "2026",
    kind: "blog",
    category: "블로그",
    title: "현장을 한 번에 두르는 플랫폼을 만드는 이유",
    excerpt:
      "상담, 발송, 행정, 납부가 흩어지면 현장은 느려집니다. 두르미온과 시모PMS로 같은 데이터를 보게 하는 이야기를 적습니다.",
    image: "/placeholder.jpg",
    href: naverBlog,
  },
  {
    slug: "how-we-work",
    date: "2026.04",
    year: "2026",
    kind: "blog",
    category: "블로그",
    title: "시모가 일하는 방식",
    excerpt: "리더십, 목표, 도전, 열정, 협업, 신뢰. 우리 이것만 지키면서 일해요.",
    image: "/leadership.jpg",
    href: naverBlog,
  },
  {
    slug: "kosme-youth",
    date: "2026.03",
    year: "2026",
    kind: "press",
    category: "성장",
    title: "중진공 청년사관학교 입교",
    excerpt:
      "중소벤처기업진흥공단 청년사관학교에 입교하며 성장의 속도를 올렸습니다.\n사업화와 조직 운영에 대한 체계적인 지원을 받게 되었습니다.\n시모의 다음 단계를 더 단단하게 준비하겠습니다.",
    image: "/placeholder.jpg",
    href: naverBlog,
  },
  {
    slug: "rnd-center",
    date: "2026.01",
    year: "2026",
    kind: "press",
    category: "연구",
    title: "연구개발전담부서 인정",
    excerpt:
      "두르미온과 시모PMS를 중심으로 자체 제품 연구개발을 공식화했습니다.\n현장 문제를 기술로 푸는 조직으로서 연구 체계를 갖췄습니다.\n앞으로도 제품 고도화에 집중하겠습니다.",
    image: "/placeholder.jpg",
    href: naverBlog,
  },
  {
    slug: "founded-2025",
    date: "2025.08",
    year: "2025",
    kind: "press",
    category: "기업",
    title: "주식회사 시모파트너스 설립",
    excerpt:
      "IT 플랫폼과 현장 실행력을 한 회사에 모았습니다.\n조합·회원 관리를 시스템으로 풀겠다는 선언이 시작입니다.\n시모파트너스의 첫걸음을 기록합니다.",
    image: "/placeholder.jpg",
    href: naverBlog,
  },
] as const;
