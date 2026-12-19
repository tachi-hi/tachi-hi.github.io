// 業績一覧の読み込み時に、公開版までのファイル別コミット履歴から更新日を日本時間で表示する。
(async () => {
  const history = document.getElementById('publication-history');
  try {
    const response = await fetch(history.dataset.commitsUrl);
    if (!response.ok) return;

    const [latest] = await response.json();
    const date = new Date(latest.commit.committer.date);
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo', dateStyle: 'long'
    }).format(date);
    history.textContent = 'Last updated ' + formatted;
  } catch {
    // GitHub API が利用できないときは、変更履歴へのリンクをそのまま残す。
  }
})();
