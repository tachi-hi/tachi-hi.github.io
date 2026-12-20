// 業績一覧の読み込み時に、公開版までのファイル別コミット履歴から更新日を日本時間で表示する。
(async () => {
  const updated = document.getElementById('publication-updated');
  try {
    const response = await fetch(updated.dataset.commitsUrl);
    if (!response.ok) return;

    const [latest] = await response.json();
    if (!latest) return;

    const date = new Date(latest.commit.committer.date);
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo', dateStyle: 'long'
    }).format(date);
    updated.dateTime = date.toISOString();
    updated.textContent = 'Last updated ' + formatted;
    updated.hidden = false;
  } catch {
    // 更新日を取得できなければ日付欄は非表示のままにする。
  }
})();
