export {};
    const daysEn = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    const daysKo = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

    const hoursEl = document.getElementById('hours')!;
    const minutesEl = document.getElementById('minutes')!;
    const secondsEl = document.getElementById('seconds')!;
    const ampmEl = document.getElementById('ampm')!;
    const dateTextEl = document.getElementById('dateText')!;
    const dayBadgeEl = document.getElementById('dayBadge')!;
    const progressBarEl = document.getElementById('progressBar')!;

    function setText(element: HTMLElement, text: string) {
      if (element.textContent !== text) element.textContent = text;
    }

    function updateTime() {
      const now = new Date();
      let h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = now.getSeconds();

      const isPm = h >= 12;
      const ampm = isPm ? 'PM' : 'AM';
      const displayHours = String(h % 12 || 12).padStart(2, '0');

      setText(hoursEl, displayHours);
      setText(minutesEl, m);
      setText(secondsEl, String(s).padStart(2, '0'));
      setText(ampmEl, ampm);

      // 날짜
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const date = String(now.getDate()).padStart(2, '0');
      setText(dateTextEl, `${year}. ${month}. ${date}`);
      setText(dayBadgeEl, `${daysKo[now.getDay()]} / ${daysEn[now.getDay()]}`);

    }

    // 프로그레스 바 (초 단위): at most 220px a minute, so 4 paints a second move it
    // under 1px each; more only cost CPU, as this view paints in software.
    function updateBar() {
      const now = new Date();
      progressBarEl.style.transform = `scaleX(${(now.getSeconds() + now.getMilliseconds() / 1000) / 60})`;
    }

    // Night black hides everything; skip the work until it is visible again.
    // Ticks align to the clock, so the digits and the bar share one paint.
    function tick() {
      if (!document.documentElement.classList.contains('night-black')) {
        updateTime();
        updateBar();
      }
      setTimeout(tick, 250 - Date.now() % 250);
    }
    tick();
