"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { computeTextScale } from "@/lib/particles";

gsap.registerPlugin(ScrollTrigger);

interface ParticleMorphProps {
  text: string;
  color?: string;
  label?: string;
}

function sampleTextCoordinates(text: string, count: number): Float32Array {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;

  const positions = new Float32Array(count * 3);
  const context = canvas.getContext("2d");
  if (!context) return positions;

  context.fillStyle = "#000000";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#FFFFFF";
  context.font = "600 135px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2);

  const imageData = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const pixels: Array<[number, number]> = [];

  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      const index = (y * canvas.width + x) * 4;
      if ((imageData[index] ?? 0) > 128) {
        pixels.push([x - canvas.width / 2, -(y - canvas.height / 2)]);
      }
    }
  }

  if (pixels.length === 0) return positions;

  // Normalise le texte pour qu'il tienne dans le cadre quel que soit sa largeur.
  let maxX = 0;
  let maxY = 0;
  for (const [x, y] of pixels) {
    maxX = Math.max(maxX, Math.abs(x));
    maxY = Math.max(maxY, Math.abs(y));
  }

  const scale = computeTextScale(maxX, maxY);

  for (let i = 0; i < count; i += 1) {
    const pixel = pixels[i % pixels.length] ?? [0, 0];
    positions[i * 3] = pixel[0] * scale + (Math.random() - 0.5) * 0.025;
    positions[i * 3 + 1] = pixel[1] * scale + (Math.random() - 0.5) * 0.025;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.2;
  }

  return positions;
}

export default function ParticleMorph({ text, color = "#2F8A63", label }: ParticleMorphProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);

    const count = 4000;
    const targetPositions = sampleTextCoordinates(text, count);
    const startPositions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 1) {
      startPositions[i] = prefersReducedMotion
        ? (targetPositions[i] ?? 0)
        : (Math.random() - 0.5) * 8;
    }

    const displayedPositions = new Float32Array(startPositions);
    const geometry = new THREE.BufferGeometry();
    const positionAttribute = new THREE.BufferAttribute(displayedPositions, 3);
    geometry.setAttribute("position", positionAttribute);

    const material = new THREE.PointsMaterial({
      color: new THREE.Color(color),
      size: 0.032,
      transparent: true,
      opacity: 0.9,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const scrollTrigger = ScrollTrigger.create({
      trigger: container,
      start: "top 85%",
      end: "top 35%",
      scrub: 1,
      onUpdate: (self) => {
        if (prefersReducedMotion) return;

        for (let i = 0; i < count * 3; i += 1) {
          const start = startPositions[i] ?? 0;
          const target = targetPositions[i] ?? 0;
          displayedPositions[i] = start + (target - start) * self.progress;
        }
        positionAttribute.needsUpdate = true;
      },
    });

    let animationFrame = 0;

    const renderFrame = () => {
      animationFrame = window.requestAnimationFrame(renderFrame);
      points.rotation.y = Math.sin(Date.now() * 0.001) * 0.08;
      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (prefersReducedMotion || animationFrame !== 0) return;
      animationFrame = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (animationFrame !== 0) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    }

    const handleResize = () => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      if (nextWidth === 0 || nextHeight === 0) return;

      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(nextWidth, nextHeight);

      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      scrollTrigger.kill();
      geometry.dispose();
      material.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [text, color]);

  return (
    <div
      ref={mountRef}
      className="h-44 w-full md:h-56"
      role="img"
      aria-label={label ? `${text} — ${label}` : `Animated statistic: ${text}`}
    />
  );
}
