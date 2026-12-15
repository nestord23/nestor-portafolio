import { useEffect, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

const lineVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const lineFragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float wave = sin(vUv.x * 18.0 - uTime * 0.8) * 0.05;
    float distance = abs(vUv.y - 0.5 - wave);
    float core = 1.0 - smoothstep(0.0, 0.012, distance);
    float halo = 1.0 - smoothstep(0.0, 0.06, distance);

    vec3 purple = vec3(0.333, 0.145, 0.510);
    vec3 gold = vec3(0.992, 0.725, 0.153);
    vec3 color = mix(purple, gold, core);
    gl_FragColor = vec4(color, core * 0.85 + halo * 0.2);
  }
`;

const beadVertexShader = `
  attribute float aX;
  attribute float aOffset;
  attribute float aAngle;
  attribute float aSpeed;
  attribute float aUnlock;
  attribute float aSize;

  uniform float uTime;
  varying float vAlpha;

  void main() {
    float uvx = aX * 0.5 + 0.5;
    float wave = sin(uvx * 18.0 - uTime * 0.8) * 0.1;
    float t = uTime - aUnlock;
    float burstActive = step(0.0, t) * step(t, 0.9);
    float eased = clamp(t / 0.9, 0.0, 1.0);
    vec2 ripple = vec2(cos(aAngle), sin(aAngle)) * eased * aSpeed * burstActive;
    vec2 position = vec2(aX, wave + aOffset) + ripple;

    vAlpha = 1.0 - eased * burstActive * 0.75;
    gl_Position = vec4(position, 0.0, 1.0);
    gl_PointSize = aSize;
  }
`;

const beadFragmentShader = `
  varying float vAlpha;
  void main() {
    vec2 center = gl_PointCoord - vec2(0.5);
    float distance = length(center);
    if (distance > 0.5) discard;
    float edge = 1.0 - smoothstep(0.4, 0.5, distance);
    vec3 color = mix(vec3(0.078, 0.067, 0.059), vec3(0.992, 0.725, 0.153), edge);
    gl_FragColor = vec4(color, vAlpha);
  }
`;

const BEAD_COUNT = 24;

const buildBeads = () => {
  const geometry = new BufferGeometry();
  const x = new Float32Array(BEAD_COUNT);
  const offset = new Float32Array(BEAD_COUNT);
  const angle = new Float32Array(BEAD_COUNT);
  const speed = new Float32Array(BEAD_COUNT);
  const unlock = new Float32Array(BEAD_COUNT);
  const size = new Float32Array(BEAD_COUNT);
  const position = new Float32Array(BEAD_COUNT * 3);

  for (let i = 0; i < BEAD_COUNT; i += 1) {
    x[i] = -0.94 + (i / (BEAD_COUNT - 1)) * 1.88;
    offset[i] = (Math.random() - 0.5) * 0.02;
    angle[i] = Math.random() * Math.PI * 2;
    speed[i] = 0.08 + Math.random() * 0.12;
    unlock[i] = i % 6 === 0 ? 1.5 + Math.random() * 2 : -1;
    size[i] = i % 6 === 0 ? 12 : 8;
  }

  geometry.setAttribute("aX", new BufferAttribute(x, 1));
  geometry.setAttribute("aOffset", new BufferAttribute(offset, 1));
  geometry.setAttribute("aAngle", new BufferAttribute(angle, 1));
  geometry.setAttribute("aSpeed", new BufferAttribute(speed, 1));
  geometry.setAttribute("aUnlock", new BufferAttribute(unlock, 1));
  geometry.setAttribute("aSize", new BufferAttribute(size, 1));
  geometry.setAttribute("position", new BufferAttribute(position, 3));
  return geometry;
};

const ShotTrajectoryCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFallback(true);
      return;
    }

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 144;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    camera.position.z = 1;

    const lineMaterial = new ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: lineVertexShader,
      fragmentShader: lineFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const line = new Mesh(new PlaneGeometry(2, 2), lineMaterial);
    scene.add(line);

    const beadGeometry = buildBeads();
    const beadMaterial = new ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: beadVertexShader,
      fragmentShader: beadFragmentShader,
      transparent: true,
      depthWrite: false,
    });
    const beads = new Points(beadGeometry, beadMaterial);
    scene.add(beads);

    const resizeObserver = new ResizeObserver(() => {
      renderer.setSize(container.clientWidth || width, container.clientHeight || height);
    });
    resizeObserver.observe(container);

    let paused = document.hidden;
    let visible = true;
    const onVisibility = () => {
      paused = document.hidden;
    };
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    intersectionObserver.observe(container);
    document.addEventListener("visibilitychange", onVisibility);

    const startedAt = performance.now();
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startedAt) / 1000;
      if (paused || !visible) return;
      lineMaterial.uniforms.uTime.value = elapsed;
      beadMaterial.uniforms.uTime.value = elapsed;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      line.geometry.dispose();
      lineMaterial.dispose();
      beadGeometry.dispose();
      beadMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-24 w-full md:h-36"
      role="img"
      aria-label="Trayectoria de tiro con cuentas de rosario"
    >
      {fallback && (
        <svg viewBox="0 0 600 120" className="h-full w-full" aria-hidden="true">
          <path
            d="M0 60 Q150 10 300 60 T600 60"
            fill="none"
            stroke="#FDB927"
            strokeWidth="4"
          />
          {Array.from({ length: 12 }, (_, index) => (
            <circle
              key={index}
              cx={20 + index * 50}
              cy={60 + Math.sin(index * 0.9) * 18}
              r={index % 3 === 0 ? 9 : 6}
              fill={index % 3 === 0 ? "#FDB927" : "#F5EFE0"}
              stroke="#14110F"
              strokeWidth="3"
            />
          ))}
        </svg>
      )}
    </div>
  );
};

export default ShotTrajectoryCanvas;
