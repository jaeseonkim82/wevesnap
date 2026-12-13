/**
 * 위브스냅 홈페이지 '날짜 확인' 문의를 구글 시트에 한 줄씩 쌓고, 대표님 메일로도 알려준다.
 * 설정 방법은 README.md 참고. 이 스크립트는 '위브스냅 문의 기록' 시트에 붙여서(확장 프로그램 > Apps Script) 쓴다.
 */
const SHEET_NAME = '문의';
const HEADER = ['받은 시각', '예식일', '예식 시간', '예식장', '구성', '연락받을 곳', '궁금한 점', '견적서', '처리 메모'];

function doPost(e) {
  const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADER);
    sh.setFrozenRows(1);
  }
  const quote = d.quote ? 'https://www.wevesnap.com' + d.quote : '';
  // 시트 수식으로 해석되지 않게 = + - @ 로 시작하는 값 앞에 ' 를 붙인다.
  const safe = (v) => (/^[=+\-@]/.test(String(v || '')) ? "'" + v : String(v || ''));
  sh.appendRow([new Date(), safe(d.date), safe(d.time), safe(d.hall), safe(d.pkg), safe(d.contact), safe(d.memo), quote, '']);

  const me = Session.getEffectiveUser().getEmail();
  if (me) {
    MailApp.sendEmail(
      me,
      '[위브스냅 문의] ' + (d.date || '') + ' ' + (d.hall || ''),
      ['예식일: ' + d.date, '예식 시간: ' + (d.time || '-'), '예식장: ' + d.hall, '구성: ' + d.pkg, '연락받을 곳: ' + d.contact, '궁금한 점: ' + (d.memo || '-'), '견적서: ' + quote, '', '시트: ' + ss.getUrl()].join('\n'),
    );
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}

// 설정 확인용: 편집기에서 이 함수를 한 번 실행하면 시트에 시험 줄이 생기고 메일이 와요. 확인 후 그 줄은 지워도 돼요.
function testInquiry() {
  doPost({ postData: { contents: JSON.stringify({ date: '2027-05-22', time: '오후 1시', hall: '시험 예식장', pkg: '본식스냅', contact: '시험', memo: '설정 확인용', quote: '/quote' }) } });
}
