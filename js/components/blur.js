// Карточки ниже экрана проявляются из размытия, когда до них доскроллили.
export function blurOnScroll(selector) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const element = entry.target;

      // элемент ещё за экраном: прячем и ждём
      if (!entry.isIntersecting) {
        element.classList.add("blur--wait");
        return;
      }

      // элемент на экране: если он ждал, проявляем и больше за ним не следим
      if (element.classList.contains("blur--wait")) {
        element.classList.replace("blur--wait", "blur--in");
      }
      observer.unobserve(element);
    });
  });

  document.querySelectorAll(selector).forEach((element) => {
    observer.observe(element);
  });
}
