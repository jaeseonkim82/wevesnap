// 문의 기록용. INQUIRY_WEBHOOK_URL(예: 구글 Apps Script 웹앱 주소)이 있으면 그대로 전달하고, 없으면 아무것도 하지 않는다.
export async function POST(request: Request) {
  const url = process.env.INQUIRY_WEBHOOK_URL;
  if (!url) return Response.json({ saved: false });

  try {
    const body = await request.json();
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, receivedAt: new Date().toISOString() }),
    });
    return Response.json({ saved: true });
  } catch (error) {
    console.error(error);
    return Response.json({ saved: false }, { status: 502 });
  }
}
