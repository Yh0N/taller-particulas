import { useState, useEffect, useCallback, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Physics } from "@react-three/cannon";

import Floor from "../components/Floor";
import Sphere from "../components/Sphere";
import Particles from "../components/Particles";

// Colores que se asignan a cada esfera nueva
const SPHERE_COLORS = [
  "#e94560",
  "#0f3460",
  "#533483",
  "#00b4d8",
  "#f77f00",
  "#06d6a0",
];

// Plano invisible que detecta clics en la escena
function ClickCatcher({ onCreate }) {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.01, 0]}
      onClick={(e) => {
        e.stopPropagation();

        // Punto exacto donde el usuario hizo clic
        const { x, z } = e.point;

        // Se crea la esfera arriba para que caiga
        onCreate([x, 8, z]);
      }}
    >
      <planeGeometry args={[50, 50]} />
      <meshBasicMaterial visible={false} />
    </mesh>
  );
}

export default function Scene() {

  // Lista de esferas activas en la escena
  const [spheres, setSpheres] = useState([]);

  // Lista de efectos de partículas
  const [effects, setEffects] = useState([]);

  // Generador de IDs únicos
  const idRef = useRef(0);

  // Crea una nueva esfera
  const addSphere = useCallback((position) => {
    const id = idRef.current++;
    const color = SPHERE_COLORS[id % SPHERE_COLORS.length];
    const radius = 0.25 + Math.random() * 0.35;

    setSpheres(prev => [...prev, { id, position, radius, color }]);
  }, []);

  // Crea un efecto de partículas en una posición
  const addEffect = useCallback((pos) => {
    if (!pos) return;

    const id = idRef.current++;
    setEffects(prev => [...prev, { id, position: pos }]);
  }, []);

  // Elimina partículas cuando terminan
  const removeEffect = useCallback((id) => {
    setEffects(prev => prev.filter(e => e.id !== id));
  }, []);

  // Panel de control (lil-gui)
  useEffect(() => {
    let gui;

    import("lil-gui").then(({ default: GUI }) => {
      gui = new GUI({ title: "🎮 Simulación Física" });

      const controls = {
        "✨ Crear Esfera": () => {
          const x = (Math.random() - 0.5) * 8;
          const z = (Math.random() - 0.5) * 8;
          addSphere([x, 10, z]);
        },
        "🗑️ Limpiar Escena": () => {
          setSpheres([]);
          setEffects([]);
        },
      };

      gui.add(controls, "✨ Crear Esfera");
      gui.add(controls, "🗑️ Limpiar Escena");

      gui.add({ info: "Clic en la escena para crear esferas" }, "info")
        .name("💡 Consejo")
        .disable();
    });

    return () => {
      gui && gui.destroy();
    };
  }, [addSphere]);

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#0a0a1a" }}>

      {/* Texto informativo */}
      <div style={{
        position: "absolute",
        top: 16,
        left: "50%",
        transform: "translateX(-50%)",
        color: "rgba(255,255,255,0.7)",
        fontFamily: "monospace",
        fontSize: 13,
        background: "rgba(0,0,0,0.5)",
        padding: "8px 16px",
        borderRadius: 8,
        pointerEvents: "none",
        zIndex: 10,
      }}>
        🖱️ Clic en el suelo para soltar una esfera | Clic en esfera para impulsarla
      </div>

      <Canvas shadows camera={{ position: [0, 8, 14], fov: 55 }}>

        {/* Iluminación */}
        <ambientLight intensity={0.4} color="#6060ff" />

        <directionalLight
          position={[10, 15, 8]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />

        <pointLight position={[-8, 5, -8]} intensity={0.8} color="#00b4d8" />

        {/* Fondo de estrellas */}
        <Stars radius={80} depth={50} count={3000} factor={4} fade />

        {/* Mundo físico */}
        <Physics gravity={[0, -9.82, 0]}>

          {/* Piso */}
          <Floor />

          {/* Esferas dinámicas */}
          {spheres.map(({ id, position, radius, color }) => (
            <Sphere
              key={id}
              position={position}
              radius={radius}
              color={color}
              onFloorHit={addEffect}
            />
          ))}

        </Physics>

        {/* Partículas (solo visuales) */}
        {effects.map(({ id, position }) => (
          <Particles
            key={id}
            position={position}
            count={150}
            onDone={() => removeEffect(id)}
          />
        ))}

        {/* Captura clics */}
        <ClickCatcher onCreate={addSphere} />

        {/* Control de cámara */}
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={4}
          maxDistance={40}
          maxPolarAngle={Math.PI / 2.1}
        />

      </Canvas>
    </div>
  );
}