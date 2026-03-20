import React from "react";
import { BrowserRouter as Router } from "react-router-dom";

import AppRoutes from "./Routes"; // Aquí están todas las rutas de la app

function App() {
  return (
    // Router envuelve toda la aplicación
    // Permite que funcionen las rutas, navegación y URLs
    <Router>

      {/* Aquí se renderizan las rutas definidas en Routes.jsx */}
      <AppRoutes />

    </Router>
  );
}

export default App;