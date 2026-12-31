export function clickCard() {
  document.querySelectorAll(".item").forEach((item) => {
    item.addEventListener("click", () => {
      window.location.hash = `#/product?id=${item.dataset.id}`;
    });
  });
}

export async function loadProduct() {
  const query = window.location.hash.split("?")[1];
  const id = new URLSearchParams(query).get("id");

  const response = await fetch("./api/products.php");
  const products = await response.json();
  const product = products.find((p) => Number(p.id) === Number(id));
  if (!product) return;

  document.getElementById("productBrand").textContent = product.brand;
  document.getElementById("productName").textContent = product.name;
  document.getElementById("productCover").src =
    `./materials/images/products/${product.fileName}`;
}
