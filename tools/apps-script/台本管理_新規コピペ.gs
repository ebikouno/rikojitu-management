// 台本管理：「新規コピペ場所」に貼った台本を、下の表の空いている行へ移す
// 入れ方：スプレッドシートの「拡張機能 → Apps Script」に全文を貼って保存（承認は不要）
const TABS = {
  'なおや':     [2],     // B4:D4 → B7以降
  'れんたろう': [2, 7],  // B4:D4 → 未チェック台本、G4:I4 → チェック後台本
  'えび':       [2, 7],
};
const BOX_ROW = 4, FIRST_ROW = 7, LAST_ROW = 302;

function onEdit(e) {
  const r = e.range, sh = r.getSheet();
  const cols = TABS[sh.getName()];
  if (!cols || r.getRow() !== BOX_ROW || r.getNumRows() !== 1) return;
  // 台本の欄（C4・H4）が編集されたときだけ動かす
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
