export const SITE_URL = "https://www.wevesnap.com";
export const KAKAO_URL = "https://open.kakao.com/o/s2cR31ph";
export const INSTAGRAM_URL = "https://instagram.com/wevesnap";
export const BLOG_URL = "https://blog.naver.com/weve_snap";

// 가격·조건은 여기 한 곳만 고치면 가격 페이지·문의 폼이 같이 바뀐다. DM 답장도 이 내용과 맞출 것.
// 계약서(2026-12 신규 양식)와 같은 숫자. 바꿀 때는 계약서도 같이 고칠 것.
export const PHOTO_DAYS = 7; // 사진 원본: 예식 후 N일 이내
export const RETOUCH_DAYS = 90; // 보정본: 셀렉 완료 후 N일 이내

export const PACKAGES = [
  {
    id: "snap",
    name: "본식스냅",
    price: 55,
    items: ["신부대기실 · 본식 · 원판", "원본 약 800장 (중복 컷 제외) + 보정 40장", "전자서명 계약 · 현금영수증"],
  },
  {
    id: "snap-video",
    name: "본식스냅 + 영상",
    price: 95,
    items: ["본식스냅 구성 전부", "본식 영상 4K 2캠 (챕터별 전달)"],
  },
  {
    id: "snap-video-iphone",
    name: "본식스냅 + 영상 + 아이폰",
    price: 120,
    items: ["본식스냅 + 영상 구성 전부", "아이폰 스냅 추가 (구성은 상담 때 안내)"],
  },
] as const;

export const VIDEO_CHAPTERS = [
  ["하이라이트 (뮤비형)", "약 3분"],
  ["신부대기실 & 하객맞이 (다큐형)", "약 8~15분"],
  ["본식 (다큐형)", "약 15~20분"],
  ["기념촬영 (다큐형)", "약 8~15분"],
] as const;

export const ADD_ONS = [
  ["서브스냅 (작가 1명 추가)", "보정 +20장", "+35만원"],
  ["앨범 13×10인치 · 20페이지", "1권", "6만원"],
  ["앨범 13×10인치 · 50페이지", "1권", "15만원"],
] as const;

export const TERMS = [
  ["촬영 지역", "서울 · 경기 · 충청권"],
  ["출장비", "충청권까지 무료 (기간 한정 이벤트)"],
  ["성수기 추가금", "없음"],
  ["폐백 · 2부 예식", "별도 (상담 때 금액 안내)"],
  ["사진 원본 전달", `예식 후 ${PHOTO_DAYS}일 이내 (JPG, RAW는 요청 시)`],
  ["보정본 셀렉", "예식 후 90일 안에 골라주세요"],
  ["보정본 전달", `셀렉 완료 후 ${RETOUCH_DAYS}일 이내 (수정 3회까지)`],
  ["전달 방식", "구글 클라우드 링크 (링크 60일, 파일 보관 24개월)"],
  ["영상 전달", "예식 후 90일 이내 (원본 영상도 요청하면 제공)"],
  ["계약금", "10만원 (입금 후 날짜 확정)"],
  ["잔금", "예식 당일"],
] as const;

// 취소·환급. 계약서 별지와 같은 내용 (비율 기준은 영상·앨범 등을 뺀 본식스냅 촬영비).
export const CANCEL_POLICY = [
  "예식 91일 전까지 취소하면 받은 돈을 전부 돌려드려요.",
  "예식 90일 전부터 촬영 시작 전까지는 본식스냅 촬영비의 10%만 빼고 돌려드려요. 계약금을 따로 또 빼지 않아요.",
  "촬영 중에 신랑신부 요청으로 그만두면, 촬영한 만큼의 금액과 본식스냅 촬영비의 10%를 빼고 돌려드려요.",
  "위브스냅 사정으로 촬영하지 못하고 대신 촬영할 작가에 동의하지 않으시면, 받은 돈 전부에 본식스냅 촬영비의 300%를 더 드려요.",
  "위브스냅 사정으로 촬영 중에 멈추면, 못 해드린 만큼 돌려드리고 찍은 사진은 전달해요.",
  "천재지변처럼 누구 잘못도 아닌 일로 못 찍으면 위약금 없이 받은 돈을 돌려드려요.",
  "날짜 변경은 새 날짜와 금액을 서로 확인하고 문서로 남긴 때 확정돼요.",
  "환급은 취소를 받은 날부터 7일 안에 처리해요.",
] as const;

// Cloudinary 예식장 이름(폴더·태그) → 화면에 보일 이름. 드라이브 폴더를 한글로 만들면 여기 안 넣어도 돼요.
export const HALL_LABELS: Record<string, string> = {
  ramada: "라마다 신도림",
  bottegamaggio: "보테가마지오",
  TheLink: "더링크",
  LH사옥: "LH 사옥",
};

export function hallLabel(hall: string) {
  return HALL_LABELS[hall] ?? hall;
}

// 표준 견적서 항목. 이름과 순서는 계약서·DM 답장과 같게 유지.
type QuoteRow = readonly [label: string, status: "포함" | "별도" | "없음", value: string];

export const QUOTE_SNAP: readonly QuoteRow[] = [
  ["대표 작가", "포함", "김재선 직접 촬영"],
  ["작가 수", "포함", "메인 1명 (서브스냅은 선택 추가)"],
  ["촬영 범위", "포함", "신부대기실 · 본식 · 원판"],
  ["원본", "포함", "약 800장 (중복 컷 제외, JPG) · RAW는 요청 시"],
  ["보정본", "포함", "40장 · 수정 3회까지"],
  ["앨범", "별도", "20페이지 6만원 · 50페이지 15만원"],
  ["납품", "포함", `원본 예식 후 ${PHOTO_DAYS}일 · 보정본 셀렉 후 ${RETOUCH_DAYS}일 이내`],
  ["출장비", "포함", "충청권까지 무료 (기간 한정)"],
  ["성수기 추가금", "없음", "추가금 없음"],
  ["폐백 · 2부 예식", "별도", "원하면 상담 때 금액 안내"],
];

export const QUOTE_VIDEO: readonly QuoteRow[] = [
  ["촬영", "포함", "4K 2캠"],
  ["하이라이트", "포함", "뮤비형 약 3분"],
  ["본편", "포함", "챕터 3편 (신부대기실·하객맞이 / 본식 / 기념촬영)"],
  ["원본 영상", "포함", "요청하면 제공"],
  ["납품", "포함", "예식 후 90일 이내"],
];

export const ALBUMS = [
  { id: "none", name: "앨범 없음", price: 0 },
  { id: "a20", name: "앨범 20페이지", price: 6 },
  { id: "a50", name: "앨범 50페이지", price: 15 },
] as const;

export const SUB_SNAP_PRICE = 35;

// 홈 맨 위 슬라이드 사진 (public/images/home). 순서대로 5초마다 바뀌어요. 첫 장이 처음 보이는 사진.
export const HERO_SLIDES = [
  { src: "/images/home/hero.jpg", alt: "위브스냅이 촬영한 KT컨벤션 본식 신랑 신부", hall: "KT컨벤션" },
  { src: "/images/home/hero-2.jpg", alt: "위브스냅이 촬영한 라마다 신도림 본식 신랑 신부", hall: "라마다 신도림", position: "50% 25%" },
  { src: "/images/home/hero-3.jpg", alt: "위브스냅이 촬영한 감신대 본식 신부", hall: "감신대", position: "40% 40%" },
  { src: "/images/home/hero-4.jpg", alt: "위브스냅이 촬영한 KT컨벤션 본식 신랑 신부", hall: "KT컨벤션", position: "50% 40%" },
] as const;
