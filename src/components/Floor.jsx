import { usePlane } from "@react-three/cannon"; // Hook para crear el cuerpo físico del piso
import { DoubleSide } from "three"; // Permite ver el material por ambos lados

export default function Floor({ onCollide }) {

  // usePlane crea un plano físico en el mundo de físicas (Cannon)
  // ref se conecta con el mesh para sincronizar física y render
  const [ref] = usePlane(() => ({
    
    // Giramos el plano para que quede horizontal (como suelo)
    rotation: [-Math.PI / 2, 0, 0],

    // Posición del piso en la escena
    position: [0, 0, 0],

    // Función que se ejecuta cuando algo choca con el piso
    onCollide,

  }));

  return (
    // Este mesh es la representación visual del piso
    // Está conectado al cuerpo físico mediante ref
    <mesh ref={ref} receiveShadow>

      {/* Plano de 30x30 */}
      <planeGeometry args={[30, 30]} />

      {/* Material del piso */}
      <meshStandardMaterial
        color="#1a1a2e"   // Color oscuro
        side={DoubleSide} // Visible por ambos lados
        roughness={0.9}   // Poco brillo (más mate)
        metalness={0.1}   // Casi nada metálico
      />

    </mesh>
  );
}