export async function loadComponent(placeID, component) {
  const place = document.getElementById(placeID);
  const response = await fetch(component);
  const html = await response.text();
  place.innerHTML = html;
}

export function initNavigation() {
  const navbarLinks = document.querySelectorAll(".navbar [data-page]");

  navbarLinks.forEach((link) => {
    const pageTitle = document.querySelector("#pageTitle");
    const currentPageName = link.dataset.page;
    link.addEventListener("click", async () => {
      await loadComponent("page", "./html/pages/" + currentPageName + ".html");
      await pageInit(currentPageName);

      pageTitle.innerHTML = `${currentPageName}`;
    });
  });
}

