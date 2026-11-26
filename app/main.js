// NusaData boot: render the route from the hash, re-render on change.
import { route } from "./router.js";

window.addEventListener("hashchange", route);
route();
