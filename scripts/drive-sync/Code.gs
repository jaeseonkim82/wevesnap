/**
 * 위브스냅 홈페이지 사진 자동 업로드 (구글 드라이브 → Cloudinary)
 *
 * 드라이브의 "위브스냅 홈페이지" 폴더 안에 예식장 이름으로 폴더를 만들고 사진을 넣으면,
 * 1시간마다 이 스크립트가 사진을 2000px로 줄여 Cloudinary에 올린다.
 * 사이트는 Cloudinary 태그(wevesnap-portfolio)와 hall 정보를 읽어 예식장 페이지를 만든다.
 *
 * - 폴더 이름 = 사이트의 예식장 이름
 * - 파일 이름이 00_ 으로 시작하면 그 예식장의 대표 사진
 * - 드라이브에서 사진을 지우거나 다른 폴더로 옮기면 다음 실행 때 사이트에도 반영
 *
 * 스크립트 속성(프로젝트 설정 → 스크립트 속성)에 아래 4개를 넣어야 한다.
 *   ROOT_FOLDER_ID, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
 */

var TAG = 'wevesnap-portfolio';
var SYNC_TAG = 'drive-sync';
var MAX_SIZE = 2000;
var TIME_LIMIT_MS = 5 * 60 * 1000; // Apps Script 한 번 실행 한도(6분)보다 조금 짧게
var IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/heic', 'image/heif', 'image/webp'];

/** 처음 한 번만 실행: 1시간마다 도는 트리거를 만들고 바로 한 번 동기화한다. */
function setup() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'syncPhotos') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('syncPhotos').timeBased().everyHours(1).create();
  syncPhotos();
}

function syncPhotos() {
  var started = Date.now();
  var props = PropertiesService.getScriptProperties();
  var cfg = {
    root: props.getProperty('ROOT_FOLDER_ID'),
    cloud: props.getProperty('CLOUDINARY_CLOUD_NAME'),
    key: props.getProperty('CLOUDINARY_API_KEY'),
    secret: props.getProperty('CLOUDINARY_API_SECRET'),
  };
  if (!cfg.root || !cfg.cloud || !cfg.key || !cfg.secret) {
    throw new Error('스크립트 속성 4개(ROOT_FOLDER_ID, CLOUDINARY_*)를 먼저 넣어 주세요.');
  }

  var state = loadState(); // { driveFileId: { publicId, hall, updated } }
  var seen = {};
  var uploaded = 0, removed = 0, skipped = 0;

  var halls = DriveApp.getFolderById(cfg.root).getFolders();
  while (halls.hasNext()) {
    var folder = halls.next();
    var hall = folder.getName().trim();
    var files = folder.getFiles();
    while (files.hasNext()) {
      var file = files.next();
      if (IMAGE_TYPES.indexOf(file.getMimeType()) === -1) continue;
      var id = file.getId();
      seen[id] = true;
      var updated = file.getLastUpdated().getTime();
      var prev = state[id];
      var publicId = buildPublicId(file);
      if (prev && prev.hall === hall && prev.updated === updated && prev.publicId === publicId) continue;

      if (Date.now() - started > TIME_LIMIT_MS) { skipped++; continue; }
      try {
        if (prev && prev.publicId !== publicId) destroy(cfg, prev.publicId);
        upload(cfg, file, publicId, hall);
        state[id] = { publicId: publicId, hall: hall, updated: updated };
        uploaded++;
      } catch (e) {
        console.error('업로드 실패: ' + hall + '/' + file.getName() + ' — ' + e);
      }
    }
  }

  Object.keys(state).forEach(function (id) {
    if (seen[id] || Date.now() - started > TIME_LIMIT_MS) return;
    try {
      destroy(cfg, state[id].publicId);
      delete state[id];
      removed++;
    } catch (e) {
      console.error('삭제 실패: ' + state[id].publicId + ' — ' + e);
    }
  });

  saveState(state);
  console.log('올림 ' + uploaded + ', 지움 ' + removed + ', 다음 실행으로 미룸 ' + skipped);
}

/**
 * 대표 사진(파일 이름이 00_ 으로 시작)은 0_, 나머지는 1_ 로 시작하게 만들어 이름순 정렬에서 대표가 맨 앞에 오게 한다.
 * 한글은 주소에서 깨질 수 있어 영문·숫자만 남기고, 겹치지 않게 파일 id 일부를 붙인다.
 */
function buildPublicId(file) {
  var name = file.getName().replace(/\.[^.]+$/, '');
  var order = /^00_/.test(name) ? '0' : '1';
  var base = name.replace(/^00_/, '').replace(/[^0-9A-Za-z_-]+/g, '-').replace(/^-+|-+$/g, '') || 'photo';
  return 'wevesnap/drive/' + order + '_' + base + '_' + file.getId().slice(0, 8);
}

/** 드라이브 썸네일 주소로 2000px 이하 JPEG를 받는다(원본 20MB를 그대로 올리지 않기 위해). */
function resizedBlob(file) {
  var token = ScriptApp.getOAuthToken();
  var meta = JSON.parse(UrlFetchApp.fetch(
    'https://www.googleapis.com/drive/v3/files/' + file.getId() + '?fields=thumbnailLink',
    { headers: { Authorization: 'Bearer ' + token } }
  ).getContentText());
  if (meta.thumbnailLink) {
    var url = meta.thumbnailLink.replace(/=s\d+$/, '') + '=s' + MAX_SIZE;
    var res = UrlFetchApp.fetch(url, { headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true });
    if (res.getResponseCode() === 200) return res.getBlob().setName(file.getName());
  }
  if (file.getSize() > 9 * 1024 * 1024) throw new Error('썸네일을 못 받았고 원본이 10MB를 넘음');
  return file.getBlob();
}

function upload(cfg, file, publicId, hall) {
  var params = {
    public_id: publicId,
    overwrite: 'true',
    tags: [TAG, SYNC_TAG, 'hall_' + hall].join(','),
    context: 'hall=' + hall.replace(/[|=]/g, ' '),
    timestamp: String(Math.floor(Date.now() / 1000)),
  };
  params.signature = sign(params, cfg.secret);
  params.api_key = cfg.key;
  params.file = resizedBlob(file);

  var res = UrlFetchApp.fetch('https://api.cloudinary.com/v1_1/' + cfg.cloud + '/image/upload', {
    method: 'post',
    payload: params,
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) throw new Error(res.getContentText());
}

function destroy(cfg, publicId) {
  var params = { public_id: publicId, invalidate: 'true', timestamp: String(Math.floor(Date.now() / 1000)) };
  params.signature = sign(params, cfg.secret);
  params.api_key = cfg.key;
  var res = UrlFetchApp.fetch('https://api.cloudinary.com/v1_1/' + cfg.cloud + '/image/destroy', {
    method: 'post',
    payload: params,
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) throw new Error(res.getContentText());
}

/** Cloudinary 서명: 파라미터를 이름순으로 a=b&c=d 로 이어 붙이고 시크릿을 더해 SHA-1. */
function sign(params, secret) {
  var str = Object.keys(params).sort().map(function (k) { return k + '=' + params[k]; }).join('&');
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_1, str + secret, Utilities.Charset.UTF_8);
  return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

/** 어떤 드라이브 파일을 어떤 이름으로 올렸는지 기록. 스크립트 속성 한 칸 크기 한도 때문에 나눠서 저장한다. */
function loadState() {
  var props = PropertiesService.getScriptProperties();
  var n = Number(props.getProperty('STATE_PARTS') || 0);
  var json = '';
  for (var i = 0; i < n; i++) json += props.getProperty('STATE_' + i) || '';
  return json ? JSON.parse(json) : {};
}

function saveState(state) {
  var props = PropertiesService.getScriptProperties();
  var json = JSON.stringify(state);
  var size = 8000;
  var old = Number(props.getProperty('STATE_PARTS') || 0);
  var parts = Math.ceil(json.length / size);
  for (var i = 0; i < parts; i++) props.setProperty('STATE_' + i, json.slice(i * size, (i + 1) * size));
  for (var j = parts; j < old; j++) props.deleteProperty('STATE_' + j);
  props.setProperty('STATE_PARTS', String(parts));
}
