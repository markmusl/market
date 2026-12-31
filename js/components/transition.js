// Сколько ждём, пока старая страница исчезает (мс).
// Чуть меньше, чем $transition-page-leave (0.2s) в _effects.scss.
const leaveDuration = 180;

function wait(time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

// Старая страница размывается и гаснет.
export async function pageLeave() {
  const page = document.getElementById("page");

  // первый заход на сайт: прятать ещё нечего
  if (!page.innerHTML.trim()) {
    return;
  }

  document.body.classList.add("body--leaving");
  await wait(leaveDuration);
}

// Новая страница проявляется из размытия.
export function pageEnter() {
  const body = document.body;

  body.classList.remove("body--leaving");
  body.classList.add("body--entering");
  body.offsetHeight; // заставляет браузер применить стартовое состояние
  body.classList.remove("body--entering");
}
