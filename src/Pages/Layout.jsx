import { Outlet, NavLink } from "react-router-dom";

// Estilos básicos del layout
const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh", // ocupa toda la pantalla
    background: "#0a0a1a",
    color: "#e2e8f0",
    fontFamily: "monospace",
  },
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 2rem",
    height: "56px",
    background: "rgba(15, 15, 40, 0.95)",
    borderBottom: "1px solid rgba(99, 102, 241, 0.3)",
    backdropFilter: "blur(10px)",
    position: "sticky", // se queda fija arriba
    top: 0,
    zIndex: 100,
  },
  brand: {
    color: "#818cf8",
    fontWeight: "bold",
    fontSize: "1.1rem",
    textDecoration: "none",
  },
  navLinks: {
    display: "flex",
    gap: "1.5rem",
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  main: {
    flex: 1, // hace que el contenido ocupe el espacio central
  },
  footer: {
    padding: "0.75rem",
    textAlign: "center",
    background: "rgba(15, 15, 40, 0.95)",
    borderTop: "1px solid rgba(99, 102, 241, 0.3)",
    color: "#475569",
    fontSize: "0.8rem",
  },
};

// Estilo dinámico para los links
const navLinkStyle = ({ isActive }) => ({
  color: isActive ? "#818cf8" : "#94a3b8",
  textDecoration: "none",
  fontWeight: isActive ? "bold" : "normal",
  borderBottom: isActive ? "2px solid #818cf8" : "2px solid transparent",
  paddingBottom: "2px",
  transition: "color 0.2s",
});

export default function Layout() {
  return (
    <div style={styles.wrapper}>

      {/* Barra superior */}
      <nav style={styles.nav}>

        {/* Logo que lleva al inicio */}
        <NavLink to="/" style={styles.brand}>
          ⚛️ Física 3D
        </NavLink>

        {/* Menú de navegación */}
        <ul style={styles.navLinks}>
          <li>
            {/* "end" hace que solo se active en la ruta exacta "/" */}
            <NavLink to="/" end style={navLinkStyle}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/scene" style={navLinkStyle}>
              🎮 Simulación
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Aquí se renderiza la página actual */}
      <main style={styles.main}>
        <Outlet />
      </main>

      {/* Pie de página */}
      <footer style={styles.footer}>
        Universidad Cooperativa de Colombia — Actividad: Simulación Física con Partículas
      </footer>

    </div>
  );
}