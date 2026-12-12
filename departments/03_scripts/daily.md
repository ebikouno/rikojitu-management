# 毎日の台本案（2026-12-12〜 スタイル別の作り方、ろん指示）

2026-12-12 に作り方を作り直した。**旧方針の資料は読まない：** `docs/data/past_scripts.json`、`docs/drafts/series-tracker.md`、`docs/drafts/ron-edit-notes.md`、2026-12-12以前の `docs/drafts/*_台本案.md`、`docs/reference/persona-guide-2026-10-20.md` の旧ペルソナ。
置き場と原則は `docs/styles/README.md`。**1本1スタイル、セリフは標準語。**

毎日3本。1本ずつ別のスタイルで作る（どのスタイルを作るかは `docs/styles/log.md`）。作った台本は**落書き帳**（Google Docs 1JLp76hT-MaA15xGMOPG_jDMSpJAz7qk7gOdF-xrNBFI）に書き込み、ろんに **Gmail で確認を依頼**する。

## 手順
1. 読む（全体）
   - `docs/styles/README.md`、`docs/styles/common.md`、`docs/styles/log.md`（次のID・今日作る3つのスタイル）
2. 採用版を取り込む（フィードバック）
   - 4つの「採用版」フォルダ（`docs/styles/README.md` の表）に、前回から増えたファイルがないか見る。
   - 増えていたら、元の案（`docs/drafts/` の同じID・タイトル）と比べて、そのスタイルの `feedback.md` に書き、`guide.md` の「採用版から学んだこと」に1行足す。
   - 落書き帳のコメント欄に書かれた直し・採否も、その台本のスタイルの `feedback.md` に日付つきで書く。
3. 1本ずつ書く（**1本ごとに読むものを入れ替える**）
   - その1本のスタイルの `guide.md`・`feedback.md`（シリーズは `series/tracker.md` も）、見本のDocs、採用版フォルダの中身**だけ**を読む。他のスタイルの見本は読まない。
   - その他（単発系）は `log.md` の順番の型1つだけを使い、見本Docsでもその型の台本だけを読む。
   - `guide.md` の「出す前の点検」で点検する。
4. ファイルにする: `docs/drafts/YYYY-MM-DD_台本案.md`。1本ごとに：
   - ID／スタイル（その他は型の名前も）／手本にした見本（タイトル）／テーマと狙い（1行）
   - 本文（見本と同じ書き方。演出指示はカッコ。セリフは標準語）
   - 点検結果（`guide.md` のチェック項目）
   - 作成者表記は「ろん」。
5. 更新: `docs/styles/log.md`（次のID、次のスタイル、作成ログ）、シリーズを書いたら `docs/styles/series/tracker.md`（あらすじ・回収待ちのネタ）。
6. commit して push（まず `git push origin HEAD:main`、拒否されたら `git push -u origin HEAD`）。
7. **落書き帳に書き込む**:
   - 「▼ ここから下に台本案（新しいものを上に）」の直後に、見出し「【台本案 S-xxx〜S-xxx】ろん YYYY-MM-DD」で3本を追記。各本の頭に【スタイル】、最後に「コメント：」欄。既存の内容は書き換えない・消さない。
8. ろんに通知:
   - **Gmail で確認を依頼する**（宛先: ろん ebizukakounosuke@gmail.com のみ、件名「【確認依頼】台本案 YYYY-MM-DD S-xxx〜S-xxx」）。本文：冒頭に結論（落書き帳に書いたこと・確認してほしいこと）→ 落書き帳のリンク https://docs.google.com/document/d/1JLp76hT-MaA15xGMOPG_jDMSpJAz7qk7gOdF-xrNBFI/edit → 3本の一覧（ID・スタイル・タイトル）→ 3本それぞれの本文 → 今回取り込んだ採用版フィードバック（あれば）→ 判断してほしい点（番号付き）→「撮る台本が決まったら、そのスタイルの『採用版』フォルダに入れてください。次の台本に反映します」。
   - セッションの最終報告にも同じ内容を書く。

## 禁止
- Instagram アカウントを変える操作、他者の動画の丸写し、文系を下げる・理系全員と決めつける表現。
- 見本のDocs（「ちゃむとれんと動画台本」フォルダ内の既存の台本）の書き換え・削除。
- 落書き帳以外の Drive への書き込み（台本ノート・アイデア帳を含む）、既存の記入の書き換え・削除。決定事項（採用台本など）への記入は3人の採用決定をろん経由で受けてから。
