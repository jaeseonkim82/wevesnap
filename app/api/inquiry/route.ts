// 문의 기록. INQUIRY_WEBHOOK_URL(구글 시트에 붙인 Apps Script 웹앱 주소, scripts/inquiry-sheet 참고)로 보낸다.
// 주소가 없거나 실패하면 saved:false → 화면에서 카카오톡으로 보내도록 안내한다.
const FIELDS = ["date", "time", "hall", "pkg", "contact", "memo", "quote"] as const;

export async function POST(request: Request) {
  const url = process.env.INQUIRY_WEBHOOK_URL;
  if (!url) return Response.json({ saved: false });

  try {
    const body = await request.json();
    const row = Object.fromEntries(FIELDS.map((k) => [k, String(body?.[k] ?? "").slice(0, 1000)]));
    if (!row.date || !row.hall || !row.contact) return Response.json({ saved: false }, { status: 400 });

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...row, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    return Response.json({ saved: res.ok });
  } catch (error) {
    console.error(error);
    return Response.json({ saved: false }, { status: 502 });
  }
}
