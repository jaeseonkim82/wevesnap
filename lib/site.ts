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
  ["원본 전달", "예식 후 7일 이내"],
  ["계약금", "10만원 (입금 후 날짜 확정)"],
] as const;
