// 台本管理：「新規コピペ場所」に貼った台本を下の表へ移し、貼り付け日時を固定の値で入れる
// 入れ方：スプレッドシートの「拡張機能 → Apps Script」に全文を貼って保存（承認は不要）
const TABS = { 'なおや': [2], 'れんたろう': [2, 7], 'えび': [2, 7] };  // タイトル列（B／G）
const BOX_ROW = 4, FIRST_ROW = 7, LAST_ROW = 302;

function onEdit(e) {
  const r = e.range, sh = r.getSheet();
  const cols = TABS[sh.getName()];
  if (!cols) return;
  if (r.getRow() === BOX_ROW && r.getNumRows() === 1) moveFromBox_(sh, r, cols);
  cols.forEach(col => fixTimes_(sh, col));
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
