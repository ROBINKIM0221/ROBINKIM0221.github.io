// 게임 방문 수: 브라우저마다 하루 한 번만 센다. 집계 서버가 멈춰도 게임에는 영향이 없다.
(() => {
  if (location.hostname !== 'robinkim0221.github.io' || location.pathname.includes('-test') || navigator.webdriver) return;
  const today = new Date().toDateString();
  try {
    if (localStorage.getItem('visit-day') === today) return;
    localStorage.setItem('visit-day', today);
  } catch { /* 저장이 막힌 브라우저는 열 때마다 센다 */ }
  fetch('https://abacus.jasoncameron.dev/hit/robinkim0221/game-visits', { keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => {});
})();
