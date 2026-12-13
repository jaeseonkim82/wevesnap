export const SITE_URL = "https://www.wevesnap.com";
export const KAKAO_URL = "https://open.kakao.com/o/s2cR31ph";
export const INSTAGRAM_URL = "https://instagram.com/wevesnap";
export const BLOG_URL = "https://blog.naver.com/weve_snap";

// 가격·조건은 여기 한 곳만 고치면 가격 페이지·문의 폼이 같이 바뀐다. DM 답장도 이 내용과 맞출 것.
export const PACKAGES = [
  {
    id: "snap",
    name: "본식스냅",
    price: 55,
    items: ["신부대기실 · 본식 · 원판", "원본 전체 + 보정 40장", "전자서명 계약 · 현금영수증"],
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
  ["사진 원본 전달", "예식 후 7일 이내"],
  ["영상 전달", "예식 후 90일 이내 (원본 영상도 요청하면 제공)"],
  ["계약금", "10만원 (입금 후 날짜 확정)"],
  ["잔금", "예식 당일"],
] as const;

// 취소 규정. 계약 후 30일 ~ 예식 90일 전 사이 구간은 대표님 확인 후 채울 것.
export const CANCEL_POLICY = [
  "계약 후 30일 안에 취소하면 전액 환불해요.",
  "예식 90일 전부터는 취소해도 계약금은 돌려드리지 않아요.",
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
  ["원본", "포함", "전체 제공"],
  ["보정본", "포함", "40장"],
  ["앨범", "별도", "20페이지 6만원 · 50페이지 15만원"],
  ["납품", "포함", "원본 예식 후 7일 이내"],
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
