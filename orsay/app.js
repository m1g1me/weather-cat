import { summarizeOrsayCrowd } from './orsay-crowd.js';
import { createOrsayCrowdView } from './view.js';

const panel = document.querySelector('#orsay-panel');
const update = panel.querySelector('.feed-update');
const dateTime = new Intl.DateTimeFormat('ja-JP', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Tokyo'
});

async function loadCrowd() {
  const response = await fetch('./forecast.json', {
    cache: 'no-cache',
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error('Forecast unavailable');

  const { fetchedAt, forecasts, latest } = await response.json();
  const fetched = new Date(fetchedAt);
  if (!Array.isArray(forecasts) || !Number.isFinite(fetched.getTime())) {
    throw new Error('Invalid forecast');
  }
  const stale = Date.now() - fetched.getTime() >= 2 * 60 * 60_000;
  update.textContent = 'データ取得日時 ' + dateTime.format(fetched) + ' JST'
    + (stale ? ' · 保存データを表示中' : '');
  return summarizeOrsayCrowd({ forecasts, latest });
}

createOrsayCrowdView(panel, loadCrowd)(true);
