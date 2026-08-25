"use client";
import { useEffect, useRef } from "react";
import {
  Scene,
  PerspectiveCamera,
  BufferGeometry,
  Float32BufferAttribute,
  PointsMaterial,
  Points,
  CanvasTexture,
  WebGLRenderer,
  FogExp2,
} from "three";

interface ParticlesProps {
  color?: string;
  particleCount?: number;
  particleSize?: number;
  animate?: boolean;
  className?: string;
}

export function Particles({
  color = "var(--color-primary-500)",
  particleCount = 10000,
  particleSize = 35,
  animate = true,
  className = "",
}: ParticlesProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const resolveColor = (c: string) => {
    if (c.startsWith("var(")) {
      const name = c.replace(/^var\(\s*--/, "--").replace(/\s*\)$/, "");
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue(name)
        .trim();
      return value || c;
    }
    return c;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const effectiveCount = isMobile
      ? Math.floor(particleCount / 4)
      : particleCount;

    let camera: PerspectiveCamera;
    let scene: Scene;
    let material: PointsMaterial;
    let geometry: BufferGeometry | undefined;
    let animationFrameId: number;
    let mouseX = 0;
    let mouseY = 0;

    const init = () => {
      camera = new PerspectiveCamera(
        55,
        window.innerWidth / window.innerHeight,
        2,
        2000,
      );
      camera.position.z = 1000;

      scene = new Scene();
      scene.fog = new FogExp2(0x000000, 0.001);

      geometry = new BufferGeometry();
      const vertices: number[] = [];

      for (let i = 0; i < effectiveCount; i++) {
        vertices.push(
          2000 * Math.random() - 1000,
          2000 * Math.random() - 1000,
          2000 * Math.random() - 1000,
        );
      }

      geometry.setAttribute(
        "position",
        new Float32BufferAttribute(vertices, 3),
      );

      const sprite = (() => {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d")!;
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, "rgba(255,255,255,1)");
        gradient.addColorStop(0.4, "rgba(255,255,255,0.6)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
        return new CanvasTexture(canvas);
      })();
      material = new PointsMaterial({
        size: particleSize,
        sizeAttenuation: true,
        map: sprite,
        alphaTest: 0.5,
        transparent: true,
      });
      material.color.setStyle(resolveColor(color));

      const particles = new Points(geometry, material);
      scene.add(particles);

      const renderer = new WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2),
      );
      renderer.setSize(window.innerWidth, window.innerHeight);
      container.appendChild(renderer.domElement);

      return renderer;
    };

    const handleResize = () => {
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.isPrimary) {
        mouseX = event.clientX - window.innerWidth / 2;
        mouseY = event.clientY - window.innerHeight / 2;
      }
    };

    const animateScene = () => {
      if (!camera || !scene || !renderer || !material) return;

      if (animate) {
        const time = Date.now() * 0.00005;
        const h = ((360 * (1.0 + time)) % 360) / 360;
        material.color.setHSL(h, 0.5, 0.5);
      }

      camera.position.x += (mouseX - camera.position.x) * 0.05;
      camera.position.y += (-mouseY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animateScene);
    };

    const renderer = init();
    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove);
    animateScene();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationFrameId);

      if (renderer) {
        renderer.dispose();
        container.removeChild(renderer.domElement);
      }

      if (geometry) geometry.dispose();
      if (material) {
        material.map?.dispose();
        material.dispose();
      }
    };
  }, [color, particleCount, particleSize, animate]);

  return (
    <div
      ref={mountRef}
      className={`absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none ${className}`}
    />
  );
}

export default Particles;
