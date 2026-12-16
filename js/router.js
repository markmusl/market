import { loadComponent } from "./components/loader.js";
import { loadProducts } from "./pages/products.js";

export function getPageName() {
  const hash = window.location.hash;
  const name = hash.slice(2);

  return name || "home";
}

export async function router() {
  const name = getPageName();
  try {
    await loadComponent("page", `./html/pages/${name}.html`);
    if (name === "catalog") {
      loadProducts();
    }
  } catch (error) {
    console.log("eror !");
  }

  document.title = `market | ${name}`;
}
