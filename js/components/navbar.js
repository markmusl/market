export function loadNavbar() {
  const savedIcon = document.getElementById("savedIcon");

  savedIcon.addEventListener("mouseenter", () => {
    savedIcon.setAttribute("src", "./materials/icons/ui/heart.fill.svg");
  });
  savedIcon.addEventListener("mouseleave", () => {
    savedIcon.setAttribute("src", "./materials/icons/ui/heart.svg");
  });

  setActiveLink();
}

function setActiveLink() {
  const navbarLinks = document.querySelectorAll(".navbar__link");

  navbarLinks.forEach((item) => {
    item.addEventListener("click", () => {
      console.log("click !");
    });
  });
}
