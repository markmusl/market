import { loadComponent } from "./components/loader.js";
import { blurOnScroll } from "./components/blur.js";
import { pageLeave, pageEnter } from "./components/transition.js";
import { loadProducts } from "./pages/catalog.js";
import { loadProduct } from "./pages/product.js";

import { register } from "./pages/register.js";

export function getPageName() {
  const hash = window.location.hash;
  const name = hash.slice(2).split("?")[0];

  return name || "home";
}

// номер последнего перехода: если кликнули ещё раз, старый переход бросаем
let lastVisit = 0;

export async function router() {
  const name = getPageName();
  const visit = ++lastVisit;

  await pageLeave();
  if (visit !== lastVisit) return;

  try {
    await loadComponent("page", `./html/pages/${name}.html`);
    if (name === "catalog") {
      await loadProducts();
    } else if (name === "register") {
      await register();
    } else if (name === "product") {
      await loadProduct();
    }
  } catch (error) {
    console.log("ошибка chaos  !");
  }

  if (visit !== lastVisit) return;

  window.scrollTo(0, 0);
  blurOnScroll(".item");
  pageEnter();
  document.title = `market | ${name}`;
}
