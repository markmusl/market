import { clickCard } from "./product.js";

const HIDE_JS_CARDS = false;

const response = await fetch("./api/products.php");
const list = await response.json();

export async function loadProducts() {
  const productsContainer = document.getElementById("productsContainer");
  const IMAGES_PATH = "./materials/images/products";

  list.forEach((item) => {
    productsContainer.innerHTML += `
    <div class="item${HIDE_JS_CARDS ? " hidden" : ""}" data-id="${item.id}">
      <div class="item__top">
          <div class="item__seller">
           <span class="item__seller__flag">🇰🇿</span>
           <span class="item__seller__name">${item.seller}</span>
          </div>
          <div class="item__fav icon">
            <img class="item__fav__icon" src="/materials/icons/ui/heart.svg" />
          </div>
        </div>

        <img class="item__image" src="${IMAGES_PATH}/${item.fileName}" />

        <div class="item__info">
          <div class="item__group">
            <h3 class="item__name">${item.name}</h3>
            <h4 class="item__brand">${item.brand}</h4>
          </div>

          <div class="item__price">€${item.price}</div>
        </div>
      </div>
    </div>

    `;
  });

  clickCard();
}
