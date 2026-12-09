import { useEffect, useRef, useState } from "react";
import {
  Group,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  WebGLRenderer,
} from "three";

/**
 * Balón de baloncesto realista.
 *
 * - Esfera perfecta (SphereGeometry de alta resolución) -> circunferencia exacta.
 * - 8 paneles reales: 2 círculos máximos perpendiculares (ecuador + meridiano)
 *   y 2 canales laterales curvos (uno por lado), calculados en el shader
 *   sobre la posición normalizada de la esfera.
 * - Cuero con textura "pebbled" (celdas de Voronoi 3D) que perturba la normal
 *   de forma analítica, sin texturas externas ni derivadas.
 * - Iluminación: difusa envolvente + luz de relleno + brillo especular + rim.
 */

const vertexShader = `
  varying vec3 vObj;
  varying vec3 vAxisX;
  varying vec3 vAxisY;
  varying vec3 vAxisZ;
  varying vec3 vView;

  void main() {
    vObj = normalize(position);
    // Base del espacio objeto expresada en espacio vista (para rotar normales).
    vAxisX = normalMatrix * vec3(1.0, 0.0, 0.0);
    vAxisY = normalMatrix * vec3(0.0, 1.0, 0.0);
    vAxisZ = normalMatrix * vec3(0.0, 0.0, 1.0);

    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = `
  precision highp float;

  varying vec3 vObj;
  varying vec3 vAxisX;
  varying vec3 vAxisY;
  varying vec3 vAxisZ;
  varying vec3 vView;

  const float PEBBLE_SCALE = 58.0;   // más alto = pebbles más pequeños
  const float SEAM_WIDTH   = 0.0085; // semiancho del canal (radio unidad)

  vec3 hash3(vec3 p) {
    p = vec3(
      dot(p, vec3(127.1, 311.7,  74.7)),
      dot(p, vec3(269.5, 183.3, 246.1)),
      dot(p, vec3(113.5, 271.9, 124.6))
    );
    return fract(sin(p) * 43758.5453123);
  }

  // Voronoi 3D: xyz = vector hacia el punto de la celda más cercano, w = distancia.
  vec4 pebble(vec3 p) {
    vec3 ip = floor(p);
    vec3 fp = fract(p);
    float best = 8.0;
    vec3 bestVec = vec3(0.0);
    for (int z = -1; z <= 1; z++) {
      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          vec3 g = vec3(float(x), float(y), float(z));
          vec3 o = hash3(ip + g);
          vec3 r = g + o - fp;
          float d = dot(r, r);
          if (d < best) {
            best = d;
            bestVec = r;
          }
        }
      }
    }
    return vec4(bestVec, sqrt(best));
  }

  // Distancia aproximada (sobre la esfera unidad) a las líneas de unión.
  float seamDistance(vec3 p) {
    // Círculos máximos: meridiano (x = 0) y ecuador (y = 0).
    float dMeridian = abs(p.x);
    float dEquator  = abs(p.y);

    // Canales laterales: curva x = ±w(y). Cierra en la silueta a |y| ≈ 0.7,
    // abulta hacia el centro como en un balón real.
    float w = 0.55 + 0.33 * p.y * p.y;
    float slope = 0.66 * p.y;
    float dSide = abs(abs(p.x) - w) / sqrt(1.0 + slope * slope);

    return min(min(dMeridian, dEquator), dSide);
  }

  void main() {
    vec3 n0 = normalize(vObj);

    // ---- Costuras / canales ----
    float dSeam  = seamDistance(n0);
    float groove = 1.0 - smoothstep(SEAM_WIDTH * 0.45, SEAM_WIDTH * 1.6, dSeam);
    float shade  = 1.0 - smoothstep(0.0, 0.05, dSeam); // oscurecimiento (AO) cerca del canal

    // ---- Cuero pebbled ----
    vec4 pb = pebble(n0 * PEBBLE_SCALE);
    vec3 toCenter = pb.xyz;
    vec3 tangent = toCenter - n0 * dot(toCenter, n0);
    float pebbleStrength = 0.85 * (1.0 - groove);
    vec3 nObj = normalize(n0 - tangent * pebbleStrength);

    // Normal a espacio vista
    vec3 N  = normalize(vAxisX * nObj.x + vAxisY * nObj.y + vAxisZ * nObj.z);
    vec3 Nb = normalize(vAxisX * n0.x   + vAxisY * n0.y   + vAxisZ * n0.z);
    vec3 V  = normalize(vView);

    // ---- Color base (sRGB -> lineal) ----
    vec3 leather = vec3(0.80, 0.36, 0.10);
    float tone = 0.94 + 0.06 * sin(n0.x * 6.0 + sin(n0.y * 4.0 + n0.z * 3.0));
    leather *= tone;
    leather *= mix(0.80, 1.05, smoothstep(0.15, 0.7, pb.w)); // valles entre pebbles más oscuros
    leather = pow(leather, vec3(2.2));

    vec3 seamColor = pow(vec3(0.05, 0.03, 0.02), vec3(2.2));
    vec3 albedo = mix(leather, seamColor, groove);
    albedo *= 1.0 - 0.35 * shade * (1.0 - groove);

    // ---- Iluminación ----
    vec3 keyDir  = normalize(vec3(0.55, 0.75, 0.85));
    vec3 fillDir = normalize(vec3(-0.8, -0.1, 0.4));

    float key  = clamp((dot(N, keyDir) + 0.25) / 1.25, 0.0, 1.0);
    float fill = max(dot(N, fillDir), 0.0);
    float hemi = 0.5 + 0.5 * Nb.y;

    vec3 light = vec3(1.0, 0.96, 0.9) * key * 1.05
               + vec3(0.55, 0.65, 0.9) * fill * 0.22
               + vec3(0.30, 0.28, 0.27) * hemi * 0.35;

    vec3 color = albedo * light;

    // Brillo especular semimate del cuero
    vec3 H = normalize(keyDir + V);
    float spec = pow(max(dot(N, H), 0.0), 34.0) * 0.20 * (1.0 - groove);
    color += vec3(1.0, 0.95, 0.88) * spec;

    // Rim suave
    float fres = pow(1.0 - max(dot(Nb, V), 0.0), 3.0);
    color += vec3(0.95, 0.55, 0.30) * fres * 0.06;

    // Gamma
    color = pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2));
    gl_FragColor = vec4(color, 1.0);
  }
`;

const BasketballScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 240;
    const height = container.clientHeight || 176;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(35, width / height, 0.1, 30);
    camera.position.z = 5.4;

    // Esfera de alta resolución: circunferencia lisa y sin facetas.
    const geometry = new SphereGeometry(1.45, 128, 96);
    const material = new ShaderMaterial({ vertexShader, fragmentShader });

    const ball = new Mesh(geometry, material);
    ball.rotation.y = 0.35;

    const group = new Group();
    group.add(ball);
    const BASE_X = 0.3;
    const BASE_Z = -0.15;
    group.rotation.set(BASE_X, 0, BASE_Z);
    scene.add(group);

    const tilt = { x: 0, y: 0 };
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer) return;
      tilt.x = (event.clientY / window.innerHeight - 0.5) * 0.5;
      tilt.y = (event.clientX / window.innerWidth - 0.5) * 0.5;
    };

    let paused = document.hidden;
    const onVisibility = () => {
      paused = document.hidden;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = container.clientWidth || width;
      const nextHeight = container.clientHeight || height;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
      if (reducedMotion) renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    let visible = true;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersectionObserver.observe(container);

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (paused || !visible) return;
      ball.rotation.y += 0.006;
      group.rotation.x += (BASE_X + tilt.x - group.rotation.x) * 0.05;
      group.rotation.z += (BASE_Z + tilt.y * 0.3 - group.rotation.z) * 0.05;
      renderer.render(scene, camera);
    };

    if (reducedMotion) renderer.render(scene, camera);
    else animate();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-28 w-full md:h-44"
      role="img"
      aria-label="Balón de baloncesto en rotación"
    >
      {fallback && (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="ballShade" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#E98A3E" />
              <stop offset="55%" stopColor="#C85C1A" />
              <stop offset="100%" stopColor="#6E2D0B" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="48" fill="url(#ballShade)" />
          <g
            fill="none"
            stroke="#120A05"
            strokeWidth="2.6"
            strokeLinecap="round"
          >
            <circle cx="60" cy="60" r="48" />
            <path d="M12 60h96M60 12v96" />
            <path d="M31 19c14 24 14 58 0 82M89 19c-14 24-14 58 0 82" />
          </g>
        </svg>
      )}
    </div>
  );
};

export default BasketballScene;
