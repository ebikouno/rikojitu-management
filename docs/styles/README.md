# スタイル別 台本の置き場（2026-12-12〜、方針転換後）

2026-12-12 ろん指示で、台本の作り方をスタイル別に作り直した。**旧方針の台本（`docs/data/past_scripts.json`、`docs/drafts/series-tracker.md`、`docs/drafts/ron-edit-notes.md`、12/12以前の `docs/drafts/*_台本案.md`）は参考にしない。**
設計の全体は Claude Doc「ちゃむとれんと 台本作成の仕組み（方針転換後）」（2026-12-12、ろん確認済み）。

## 大原則
1. **1本1スタイル。** 台本を作るときは、そのスタイルの置き場（下の表の行）だけを読む。他のスタイルの見本・メモは読まない、混ぜない。
2. **セリフは標準語。** 見本の台本は関西弁だが、まねるのは型だけ（2026-12-12 ろん指示）。
3. **これまでの台本と内容をかぶらせない**（2026-12-12 ろん指示）。書く前に、見本Docs、`docs/drafts/` の台本案（旧方針の S-001〜S-135 も含む）、`docs/data/past_scripts.json` のタイトル、`log.md` の作成ログを見て、テーマ・場面・オチが重ならないか確かめる。旧方針の台本はかぶりの確認だけに使い、書き方の手本にはしない。
4. 台本は**ろんが指示したときに作る**（2026-12-12 ろん指示。毎朝の自動作成は止めている）。
5. 共通ルールは `common.md`。スタイルごとの型は各フォルダの `guide.md`。

## 置き場
| スタイル | 型のメモ・FB（このリポジトリ） | 見本（Drive・方針転換後の台本） | 採用版（Drive） |
|---|---|---|---|
| ○○3選（アフレコ） | `3sen/guide.md`・`3sen/feedback.md` | フォルダ「𓏸𓏸3選」1EhRXiYeOXayEqB7ReVD4_Q0qemxFv37E の Docs 1-xa82EbpzLeOqNh6YD6Ofmp9FmD0O95ej6BPemPbP6Y | 同フォルダ内「採用版」12Ch5jXf_02H7TxovR84r-GGj447a8OJy |
| 文系と理系の違いPart〇 | `bunri-chigai/guide.md`・`bunri-chigai/feedback.md` | フォルダ「文系と理系の違い」1-f0P4IHpxGVIXzupsXQUa2I6DoPHi4Zn の Docs 10F7mRnzL_OBgw1aw9r3UC8vxBsiR1f4E3kO4ypkY7go | 同フォルダ内「採用版」1-7GcRXFWhYKgdSlt5AopHsGFtUqrVvHC |
| シリーズもの | `series/guide.md`・`series/feedback.md`・`series/tracker.md` | フォルダ「シリーズもの」1UI4ZSm80H67uwXKOP4jpn41sLZbK1Kj5 の Docs 10d6afgqnR1d49jMa5EJu9Xw9HA0DXjzQIGYsdzfWJec | 同フォルダ内「採用版」1Z-UAyrvwehJs9x8WVzP1dAyawJWTYl77 |
| その他（単発系） | `sonota/guide.md`・`sonota/feedback.md` | フォルダ「その他の台本（単発系）」1vhMSO_LiaR9az53OpaV7D7MKXQhclba- の Docs 10i0IjowliqOf-YZ0CqKulooafz3hzL7pu5kPguCgD2s | 同フォルダ内「採用版」15830aSxlElzHZED8NDVgstw9jj5t2HXc |

親フォルダ：Drive「ちゃむとれんと動画台本」1F7iWtpZUmGbUFGY4CXzpZDpS7ZOYIB8b。見本のDocsは書き換えない。

## 台本を頼まれたとき（手動の依頼）
1. スタイル・テーマ・本数を確認する（その他なら型の名前も。例：「その他の学科別の一言で」）。
2. `common.md` と、そのスタイルの `guide.md`・`feedback.md`（シリーズは `tracker.md` も）、見本のDocs、採用版フォルダの中身だけを読む。
3. `guide.md` の「出す前の点検」で自己点検してから出す。
4. 案には「手本にした見本」を1行添える（採用版と比べやすくするため）。

## 採用版フィードバックの流れ
1. 編集を経て実際に撮る台本が決まったら、ろんたちがそのスタイルの「採用版」フォルダに入れる（ファイル名「日付_タイトル」）。
2. Claude が元の案（`docs/drafts/` の同じタイトル・ID）と並べ、違いを `feedback.md` に1本1項目で書く（形式は各 `feedback.md` の冒頭）。
3. 次から守ることを `guide.md` の「採用版から学んだこと」に1行で書き足す（日付と出どころつき）。
4. 採用版は次から見本としても読む。見本が増えすぎたら再生数のよいものを優先して10本前後に絞る（絞る前にろんに確認）。

## 毎朝の台本案
手順は `departments/03_scripts/daily.md`。回し方の記録（次のID・次に作るスタイル）は `log.md`。

## 5つ目のスタイル：パロディ（2026-12-12 新設）

- 有名作品のオープニング語りのパロディ。ろんの指示で「全く別枠」として作る。型のメモは `parody/guide.md`、フィードバックは `parody/feedback.md`。毎朝の回し方には入れない（指示があったときだけ）。

## 作った台本を見る場所（2026-12-12 ろん指示）

- 作った台本の全文は Claude のドキュメント「ちゃむとれんと 台本案まとめ」（https://claude.ai/artifact/CoN7XNQuDanuTbJTcN4Nas）にスタイル別の見出しでまとめている。
- **新しい台本を作ったら、repo の `docs/drafts/` に保存したうえで、このドキュメントの該当スタイルの見出しの下にも全文を書き足す。** 見出しは「S-番号　タイトル（その他は型名）」。上の更新日も直す。
