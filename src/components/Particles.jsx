import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending } from "three";

// Configuración general de las partículas
const LIFETIME = 1.2;   // duración total de cada chispa
const GRAVITY  = -12.0; // gravedad aplicada (caen rápido)
const SPEED_H  = 6.0;   // velocidad horizontal
const SPEED_V  = 7.0;   // velocidad vertical inicial

// Shader de vértices: se encarga de mover cada partícula
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uGravity;
  uniform float uSize;

  attribute vec3  aVelocity;
  attribute float aSize;

  varying float vAge;
  varying float vSpeed;

  void main() {

    float t = uTime;
    vec3 pos = position;

    // Movimiento en X y Z (horizontal)
    pos.x += aVelocity.x * t;
    pos.z += aVelocity.z * t;

    // Movimiento en Y con efecto de gravedad (sube y cae)
    pos.y += aVelocity.y * t + 0.5 * uGravity * t * t;

    // Edad de la partícula normalizada (0 a 1)
    vAge = clamp(t / ${LIFETIME.toFixed(2)}, 0.0, 1.0);

    // Velocidad horizontal usada para intensidad visual
    vSpeed = length(aVelocity.xz) / ${SPEED_H.toFixed(1)};

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Tamaño: grande al inicio y se reduce al final
    float shrink = 1.0 - smoothstep(0.6, 1.0, vAge);
    gl_PointSize = uSize * aSize * shrink * (1.0 / -mvPos.z);
  }
`;

// Shader de fragmentos: define el color y apariencia
const fragmentShader = /* glsl */ `
  varying float vAge;
  varying float vSpeed;

  void main() {

    // Coordenadas del punto
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);

    // Hace que la partícula sea circular
    if (dist > 0.5) discard;

    // Centro brillante
    float core = 1.0 - smoothstep(0.0, 0.15, dist);

    // Halo exterior suave
    float halo = 1.0 - smoothstep(0.15, 0.5, dist);

    float alpha = core + halo * 0.4;

    // Desaparece progresivamente
    float fade = 1.0 - vAge * vAge;
    alpha *= fade;

    if (alpha < 0.005) discard;

    // Colores según la vida de la chispa
    vec3 c0 = vec3(1.00, 0.98, 0.80);
    vec3 c1 = vec3(1.00, 0.55, 0.05);
    vec3 c2 = vec3(0.80, 0.10, 0.02);

    vec3 color = mix(c0, c1, smoothstep(0.0, 0.5, vAge));
    color = mix(color, c2, smoothstep(0.5, 1.0, vAge));

    // El centro siempre más blanco
    color = mix(color, vec3(1.0), core * (1.0 - vAge));

    gl_FragColor = vec4(color, alpha);
  }
`;

// Componente principal
export default function Particles({ position = [0, 0, 0], count = 200, onDone }) {

  const matRef  = useRef();
  const timeRef = useRef(0);
  const doneRef = useRef(false); // evita ejecutar onDone varias veces

  // Se generan las partículas solo una vez
  const { positions, velocities, sizes } = useMemo(() => {

    const positions  = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes      = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Posición inicial cerca del punto de impacto
      const spreadR = Math.random() * 0.15;
      const angle   = Math.random() * Math.PI * 2;

      positions[i3]     = position[0] + Math.cos(angle) * spreadR;
      positions[i3 + 1] = position[1] + 0.02;
      positions[i3 + 2] = position[2] + Math.sin(angle) * spreadR;

      // Dirección y velocidad de salida (efecto abanico)
      const theta = Math.pow(Math.random(), 0.4) * Math.PI * 0.55;
      const speed = SPEED_H * (0.4 + Math.random() * 0.6);

      velocities[i3]     = Math.sin(theta) * Math.cos(angle) * speed;
      velocities[i3 + 1] = Math.cos(theta) * SPEED_V * (0.3 + Math.random() * 0.7);
      velocities[i3 + 2] = Math.sin(theta) * Math.sin(angle) * speed;

      // Tamaños variados (muchas pequeñas, pocas grandes)
      sizes[i] = 0.3 + Math.pow(Math.random(), 2) * 1.4;
    }

    return { positions, velocities, sizes };
  }, []);

  // Animación frame a frame
  useFrame((_, delta) => {
    if (!matRef.current || doneRef.current) return;

    timeRef.current += delta;
    matRef.current.uniforms.uTime.value = timeRef.current;

    // Cuando termina la animación
    if (timeRef.current >= LIFETIME) {
      doneRef.current = true;
      onDone && onDone();
    }
  });

  return (
    <points>
      <bufferGeometry>

        {/* Posición inicial */}
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />

        {/* Velocidad de cada partícula */}
        <bufferAttribute
          attach="attributes-aVelocity"
          count={count}
          array={velocities}
          itemSize={3}
        />

        {/* Tamaño individual */}
        <bufferAttribute
          attach="attributes-aSize"
          count={count}
          array={sizes}
          itemSize={1}
        />

      </bufferGeometry>

      <shaderMaterial
        ref={matRef}
        uniforms={{
          uTime:    { value: 0 },
          uGravity: { value: GRAVITY },
          uSize:    { value: 120 },
        }}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false} // evita conflictos visuales entre partículas
        blending={AdditiveBlending} // efecto de brillo acumulativo
      />
    </points>
  );
}