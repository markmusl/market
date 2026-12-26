var brandsList = {};

// true = карточки из JS рендерятся, но спрятаны (.hidden из _reset.scss).
// Пока верстаешь статичную карточку в catalog.html. Поставь false, чтобы вернуть.
const HIDE_JS_CARDS = true;

export async function loadProducts() {
  const response = await fetch("./data/products.json");
  const productsList = await response.json();

  const productsContainer = document.getElementById("productsContainer");
  const brandsBar = document.getElementById("downbar");
  const filePath = "./materials/images/products";

  var counter = 0;

  productsList.forEach((product) => {
    if (product.name == null || product.fileName == null) {
      console.log(`error on item ${counter}`);
      return;
    }

    if (!(product.brand in brandsList)) {
      brandsList[product.brand] = 0;
      brandsBar.innerHTML += `
          <div class="downbar__item">${product.brand}</div>
        `;
    }

    counter++;

    productsContainer.innerHTML += `
    <div class="item${HIDE_JS_CARDS ? " hidden" : ""}">
      <img class="item__image" src="${filePath}/${product.fileName}" />
      <div class="item__group">
        <h5 class="item__year">${product.year}</h5>
        <h1 class="item__name">${product.name}</h1>
      </div>
      <p class="item__specs">${product.ssd}GB · ${product.ram}GB</p>
      <div class="item__price">$${product.price}</div>
    </div>`;
  });
}
