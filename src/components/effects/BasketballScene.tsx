import { useEffect, useRef, useState } from "react";
import {
  Color,
  EdgesGeometry,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

const vertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform vec3 uWine;
  uniform vec3 uGold;
  uniform vec3 uNavy;
  uniform vec3 uInk;

  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    float light = dot(normal, normalize(vec3(0.45, 0.8, 1.0)));

    vec3 color = uNavy;
    if (light > 0.3) color = uGold;
    else if (light > -0.25) color = uWine;

    float seam = step(0.94, abs(sin(vPosition.y * 8.0 + vPosition.x * 3.0)));
    color = mix(color, uInk, seam * 0.9);

    gl_FragColor = vec4(color, 1.0);
  }
`;

const BasketballScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) setFallback(true);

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
    camera.position.z = 5.2;

    const geometry = new IcosahedronGeometry(1.5, 1);
    const material = new ShaderMaterial({
      uniforms: {
        uWine: { value: new Color("#860038") },
        uGold: { value: new Color("#FDBB30") },
        uNavy: { value: new Color("#041E42") },
        uInk: { value: new Color("#14110F") },
      },
      vertexShader,
      fragmentShader,
    });

    const ball = new Mesh(geometry, material);
    const edges = new LineSegments(
      new EdgesGeometry(geometry),
      new LineBasicMaterial({ color: new Color("#14110F"), transparent: true, opacity: 0.55 }),
    );
    const group = new Group();
    group.add(ball, edges);
    group.rotation.set(0.3, 0.2, -0.15);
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
      group.rotation.y += 0.006;
      group.rotation.x += (tilt.x - group.rotation.x) * 0.05;
      group.rotation.z += (tilt.y * 0.3 - group.rotation.z) * 0.05;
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
      edges.geometry.dispose();
      (edges.material as LineBasicMaterial).dispose();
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
      aria-label="Balón de baloncesto Cavaliers en rotación"
    >
      {fallback && (
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <circle cx="60" cy="60" r="46" fill="#860038" stroke="#14110F" strokeWidth="4" />
          <path
            d="M14 60h92M60 14v92M26 26c22 20 46 20 68 0M26 94c22-20 46-20 68 0"
            fill="none"
            stroke="#14110F"
            strokeWidth="4"
          />
          <path d="M32 32a46 46 0 0 1 56 0" fill="none" stroke="#FDBB30" strokeWidth="8" />
        </svg>
      )}
    </div>
  );
};

export default BasketballScene;
