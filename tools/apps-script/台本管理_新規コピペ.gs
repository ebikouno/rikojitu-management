// 台本管理：新規コピペ場所から表へ移す／貼り付け日時を固定で入れる／撮影済みチェックを振番と一緒に保存する
// 入れ方：スプレッドシートの「拡張機能 → Apps Script」に全文を貼って保存（承認は不要）
const TABS = { 'なおや': [2], 'れんたろう': [2, 7], 'えび': [2, 7] };  // タイトル列（B／G）
const BOX_ROW = 4, FIRST_ROW = 7, LAST_ROW = 302;
const SHOOT = '撮影日用', LOG = '撮影記録', S_FIRST = 5, S_ROWS = 296;

function onEdit(e) {
  const r = e.range, sh = r.getSheet(), name = sh.getName();
  if (name === SHOOT) { shotToggled_(e.source, sh, r); return; }
  const cols = TABS[name];
  if (!cols) return;
  if (r.getRow() === BOX_ROW && r.getNumRows() === 1) moveFromBox_(sh, r, cols);
  cols.forEach(col => fixTimes_(sh, col));
  SpreadsheetApp.flush();
  syncChecks_(e.source);  // 台本が増えると並びが変わるので、チェックを付け直す
}

function moveFromBox_(sh, r, cols) {
  const col = cols.find(c => r.getColumn() <= c + 1 && r.getLastColumn() >= c + 1);
  if (!col) return;
  const box = sh.getRange(BOX_ROW, col, 1, 3);
  const [title, script, memo] = box.getValues()[0];
  if (String(script).trim() === '') return;
  const rows = sh.getRange(FIRST_ROW, col, LAST_ROW - FIRST_ROW + 1, 2).getValues();
  const i = rows.findIndex(v => String(v[0]) === '' && String(v[1]) === '');
  if (i < 0) { SpreadsheetApp.getActive().toast('表がいっぱいです。ろんに連絡してください'); return; }
  sh.getRange(FIRST_ROW + i, col, 1, 3).setValues([[title, script, memo]]);
  box.clearContent();
  SpreadsheetApp.getActive().toast('表の' + (i + 1) + '番目に移しました');
}

// 台本がある行に日時がなければ今の日時を入れ、台本を消した行は日時も消す
function fixTimes_(sh, col) {
  const n = LAST_ROW - FIRST_ROW + 1;
  const timeRange = sh.getRange(FIRST_ROW, col - 1, n, 1);
  const times = timeRange.getValues();
  const body = sh.getRange(FIRST_ROW, col, n, 2).getValues();
  let changed = false;
  for (let k = 0; k < n; k++) {
    const has = String(body[k][0]) !== '' || String(body[k][1]) !== '';
    if (has && times[k][0] === '') { times[k][0] = new Date(); changed = true; }
    if (!has && times[k][0] !== '') { times[k][0] = ''; changed = true; }
  }
  if (changed) timeRange.setValues(times);
}

function readLog_(ss) {
  const log = ss.getSheetByName(LOG), n = log.getLastRow() - 1;
  return new Set(n > 0 ? log.getRange(2, 1, n, 1).getValues().flat().filter(v => v !== '').map(Number) : []);
}

function writeLog_(ss, set) {
  const log = ss.getSheetByName(LOG);
  log.getRange(2, 1, log.getMaxRows() - 1, 1).clearContent();
  const arr = [...set].sort((a, b) => a - b).map(v => [v]);
  if (arr.length) log.getRange(2, 1, arr.length, 1).setValues(arr);
}

// 撮影日用で撮影済みを付け外ししたら、振番ごとに記録して並べ直す
function shotToggled_(ss, sh, r) {
  if (r.getColumn() > 2 || r.getLastColumn() < 2 || r.getLastRow() < S_FIRST) return;
  const first = Math.max(S_FIRST, r.getRow()), n = r.getLastRow() - first + 1;
  const nums = sh.getRange(first, 1, n, 1).getValues();
  const checks = sh.getRange(first, 2, n, 1).getValues();
  const set = readLog_(ss);
  nums.forEach((v, k) => {
    if (v[0] === '') return;
    if (checks[k][0] === true) set.add(Number(v[0])); else set.delete(Number(v[0]));
  });
  writeLog_(ss, set);
  SpreadsheetApp.flush();
  syncChecks_(ss);
}

// 並び替わったあとの行に合わせて、チェックボックスを付け直す
function syncChecks_(ss) {
  const sh = ss.getSheetByName(SHOOT), set = readLog_(ss);
  const nums = sh.getRange(S_FIRST, 1, S_ROWS, 1).getValues();
  sh.getRange(S_FIRST, 2, S_ROWS, 1).setValues(nums.map(v => [v[0] !== '' && set.has(Number(v[0]))]));
}
