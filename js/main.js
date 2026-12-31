import "./auth.js";

import { loadComponent, initNavigation } from "./components/loader.js";
import { router } from "./router.js";
import { loadNavbar } from "./components/navbar.js";

await loadComponent("navbar", "./html/components/navbar.html");
await loadComponent("footer", "./html/components/footer.html");

initNavigation();

window.addEventListener("hashchange", router);
router();
loadNavbar();
