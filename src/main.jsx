import React       from "react";
import ReactDOM    from "react-dom/client";
import App         from "./App";

ReactDOM.createRoot(
  document.getElementById("root")   // busca <div id="root"> en index.html
).render(
  <React.StrictMode>
    // StrictMode ayuda a detectar efectos secundarios / problemas comunes
    // durante desarrollo (en producción no aplica igual).
    <App />
  </React.StrictMode>
);