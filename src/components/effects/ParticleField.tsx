import { useEffect, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";
import type { SectionId } from "../../lib/navigation";

const PALETTES: Record<SectionId, [string, string]> = {
  inicio: ["#860038", "#FDBB30"],
  "sobre-mi": ["#98002E", "#F9A01B"],
  proyectos: ["#041E42", "#FDBB30"],
  experiencia: ["#552583", "#FDB927"],
  contacto: ["#006BB6", "#ED174C"],
};

const vertexShader = `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform vec2 uMouse;
  varying float vMix;

  void main() {
    vec3 pos = position;
    pos.x += sin(uTime * 0.35 + aPhase) * 0.22;
    pos.y += cos(uTime * 0.28 + aPhase) * 0.18;
    pos.xy += uMouse * (0.18 + pos.z * 0.05);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (260.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vMix = 0.5 + 0.5 * sin(aPhase + uTime * 0.2);
  }
`;

const fragmentShader = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vMix;

  void main() {
    gl_FragColor = vec4(mix(uColorA, uColorB, vMix), 0.5);
  }
`;

const particleCount = (width: number) => {
  if (width < 640) return 120;
  if (width < 1024) return 200;
  return 300;
};

const buildGeometry = (count: number) => {
  const geometry = new BufferGeometry();
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    sizes[i] = Math.random() * 8 + 4;
    phases[i] = Math.random() * Math.PI * 2;
  }

  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("aSize", new BufferAttribute(sizes, 1));
  geometry.setAttribute("aPhase", new BufferAttribute(phases, 1));
  return geometry;
};

interface ParticleFieldProps {
  activeSection: SectionId;
}

const ParticleField = ({ activeSection }: ParticleFieldProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetsRef = useRef({
    a: new Color(PALETTES[activeSection][0]),
    b: new Color(PALETTES[activeSection][1]),
  });

  useEffect(() => {
    targetsRef.current.a.set(PALETTES[activeSection][0]);
    targetsRef.current.b.set(PALETTES[activeSection][1]);
  }, [activeSection]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: false });
    } catch {
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(60, width / height, 0.1, 40);
    camera.position.z = 9;

    let count = particleCount(width);
    let geometry = buildGeometry(count);

    const material = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: { x: 0, y: 0 } },
        uColorA: { value: targetsRef.current.a.clone() },
        uColorB: { value: targetsRef.current.b.clone() },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
    });

    let particles = new Points(geometry, material);
    scene.add(particles);

    const mouse = { x: 0, y: 0 };
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer) return;
      mouse.x = (event.clientX / width) * 2 - 1;
      mouse.y = -(event.clientY / height) * 2 + 1;
    };

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const nextCount = particleCount(width);
      if (nextCount === count) return;
      count = nextCount;
      scene.remove(particles);
      geometry.dispose();
      geometry = buildGeometry(count);
      particles = new Points(geometry, material);
      scene.add(particles);
    };

    let paused = document.hidden;
    const onVisibility = () => {
      paused = document.hidden;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    const start = performance.now();
    let frame = 0;
    let clockTime = 0;
    let lastFrame = start;

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      const delta = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      if (paused) return;

      clockTime += delta;
      material.uniforms.uTime.value = clockTime;
      const pointer = material.uniforms.uMouse.value as { x: number; y: number };
      pointer.x += (mouse.x - pointer.x) * 0.04;
      pointer.y += (mouse.y - pointer.y) * 0.04;

      (material.uniforms.uColorA.value as Color).lerp(targetsRef.current.a, 0.04);
      (material.uniforms.uColorB.value as Color).lerp(targetsRef.current.b, 0.04);

      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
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
    <div ref={containerRef} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="particle-fallback" />
    </div>
  );
};

export default ParticleField;
