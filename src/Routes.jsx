// ============================================================
// Routes.jsx — Definición centralizada de rutas
// ============================================================
// Separar las rutas en su propio archivo es una buena práctica:
//   • App.jsx queda limpio (solo monta el Router)
//   • Aquí se ve de un vistazo TODAS las páginas del proyecto
//   • Fácil agregar nuevas rutas sin tocar App.jsx
//
// Estructura de rutas:
//   /           → Inicio (index)
//   /scene      → Simulación física con partículas
//   /*          → 404 Not Found
// ============================================================

import { Routes, Route } from "react-router-dom";

import Layout from "./Pages/Layout"; // plantilla base (navbar + footer)
import Scene  from "./Pages/Scene";   // simulación física
// Layout funciona como "componente envoltorio": sus hijos se renderizan en <Outlet />.

// ── Página de inicio simple ────────────────────────────────────
function Inicio() {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      height: "70vh", color: "#e2e8f0",
      fontFamily: "monospace", gap: "1rem",
    }}>
      <h1 style={{ fontSize: "2rem", color: "#818cf8" }}>
        ⚛️ Simulación Física con Partículas
      </h1>
      <p style={{ color: "#94a3b8" }}>
        Navega a <strong style={{ color: "#818cf8" }}>/scene</strong> para ver la simulación.
      </p>
      <a
        href="/scene"
        style={{
          marginTop: "1rem",
          padding: "0.6rem 1.5rem",
          background: "#4f46e5",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        🎮 Ir a la Simulación
      </a>
    </div>
  );
}

// ── Página 404 ─────────────────────────────────────────────────
function NotFound() {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      height: "70vh", color: "#e2e8f0",
      fontFamily: "monospace", gap: "1rem",
    }}>
      <h1 style={{ fontSize: "3rem", color: "#e94560" }}>404</h1>
      <p style={{ color: "#94a3b8" }}>Página no encontrada.</p>
      <a href="/" style={{ color: "#818cf8" }}>← Volver al inicio</a>
    </div>
  );
}

// ── Componente AppRoutes ───────────────────────────────────────
// Se usa dentro de App.jsx así:
//   <Router>
//     <AppRoutes />
//   </Router>
export default function AppRoutes() {
  return (
    <Routes>

      {/*
        Ruta padre "/" con Layout.
        Todas las rutas anidadas heredan el navbar y footer.
        Esto funciona porque Layout contiene <Outlet />, que actúa como "slot"
        para renderizar la página hija (Inicio/Scene/NotFound).
      */}
      <Route path="/" element={<Layout />}>

        {/* index → se muestra cuando la URL es exactamente "/" */}
        <Route index element={<Inicio />} />

        {/* /scene → simulación física */}
        <Route path="scene" element={<Scene />} />

        {/* "/*" → cualquier ruta no definida → 404 */}
        <Route path="*" element={<NotFound />} />

      </Route>

    </Routes>
  );
}