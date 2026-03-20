import { useRef, useEffect } from "react";
import { useSphere } from "@react-three/cannon";
import { Vector3 } from "three";

const CLICK_FORCE = 8;

export default function Sphere({ position, radius = 0.4, color = "#e94560", onFloorHit }) {

  // Guarda la posición real de la esfera en el mundo
  // Se usa ref para evitar renders innecesarios
  const worldPos = useRef(new Vector3(...position));

  // Hook que crea la esfera física
  const [ref, api] = useSphere(() => ({
    mass: 1, // al tener masa, la esfera cae y reacciona a fuerzas
    position,
    args: [radius], // tamaño de la esfera

    // Configuración física: fricción y rebote
    material: { friction: 0.3, restitution: 0.5 },

    // Se ejecuta cuando hay una colisión
    onCollide: (e) => {

      // Ignora contactos suaves, solo impactos reales
      if (e.contact.impactVelocity > 1.5) {

        // Se usa la posición REAL actual de la esfera
        // Y se fija en 0 para que las partículas salgan del suelo
        onFloorHit && onFloorHit([
          worldPos.current.x,
          0,
          worldPos.current.z,
        ]);
      }
    },
  }));

  // Se suscribe a los cambios de posición del motor físico
  useEffect(() => {
    const unsubscribe = api.position.subscribe(([x, y, z]) => {
      worldPos.current.set(x, y, z);
    });

    // Limpia la suscripción cuando el componente se desmonta
    return unsubscribe;
  }, [api]);

  // Evento de clic sobre la esfera
  const handleClick = (e) => {
    e.stopPropagation(); // evita que el clic afecte otros objetos

    // Aplica una fuerza aleatoria para lanzar la esfera
    api.applyImpulse(
      [
        (Math.random() - 0.5) * CLICK_FORCE,
        CLICK_FORCE + Math.random() * 4,
        (Math.random() - 0.5) * CLICK_FORCE
      ],
      [0, 0, 0]
    );
  };

  return (
    <mesh ref={ref} onClick={handleClick} castShadow>

      {/* Geometría de la esfera */}
      <sphereGeometry args={[radius, 32, 32]} />

      {/* Material visual */}
      <meshStandardMaterial
        color={color}
        roughness={0.2}
        metalness={0.1}
        emissive={color}          // hace que “brille” un poco
        emissiveIntensity={0.15}
      />

    </mesh>
  );
}