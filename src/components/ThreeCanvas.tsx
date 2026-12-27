"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface ThreeCanvasProps {
  wireframeMode?: boolean;
  className?: string;
}

/**
 * Interactive Three.js WebGL 3D background/hero sculpture representing
 * the intersection of Graphic Design, Media, and Informatics Engineering.
 */
export function ThreeCanvas({
  wireframeMode = false,
  className = "",
}: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wireframeRef = useRef(wireframeMode);

  useEffect(() => {
    wireframeRef.current = wireframeMode;
  }, [wireframeMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 8.2);

    // Studio three-point lighting
    const ambientLight = new THREE.AmbientLight(0xfaf6ee, 0.7);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(0xf2b705, 22, 25);
    goldLight.position.set(4, 3.5, 4.5);
    scene.add(goldLight);

    const tealLight = new THREE.PointLight(0x2dd4bf, 18, 25);
    tealLight.position.set(-4.5, -2.5, 3.5);
    scene.add(tealLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.1);
    rimLight.position.set(0, 5, -4);
    scene.add(rimLight);

    // Master creative studio sculpture group
    const studioGroup = new THREE.Group();
    scene.add(studioGroup);

    // 1. Core faceted icosahedron (Design + Tech Core)
    const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x162b3d,
      metalness: 0.65,
      roughness: 0.25,
      flatShading: true,
      wireframe: wireframeRef.current,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    studioGroup.add(coreMesh);

    // 2. Outer golden wireframe lattice around core
    const latticeGeo = new THREE.IcosahedronGeometry(1.58, 1);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0xf2b705,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    studioGroup.add(latticeMesh);

    // 3. Orbiting primary torus ring (Media Lens / Creative Ring)
    const ring1Geo = new THREE.TorusGeometry(2.35, 0.045, 16, 96);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xf2b705,
      metalness: 0.8,
      roughness: 0.2,
      wireframe: wireframeRef.current,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.35;
    ring1.rotation.y = Math.PI * 0.15;
    studioGroup.add(ring1);

    // 4. Secondary cyan-teal orbit ring
    const ring2Geo = new THREE.TorusGeometry(2.9, 0.028, 16, 96);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      metalness: 0.7,
      roughness: 0.25,
      wireframe: wireframeRef.current,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    studioGroup.add(ring2);

    // 5. Floating geometric satellites (Cubes, Octahedrons, Cones)
    const satellites: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      offset: number;
      yAmp: number;
    }[] = [];

    const satSpecs = [
      {
        geo: new THREE.OctahedronGeometry(0.28, 0),
        color: 0xf2b705,
        radius: 2.45,
        speed: 0.55,
        offset: 0,
        yAmp: 0.5,
      },
      {
        geo: new THREE.BoxGeometry(0.36, 0.36, 0.36),
        color: 0x2dd4bf,
        radius: 3.0,
        speed: -0.4,
        offset: 2.1,
        yAmp: 0.75,
      },
      {
        geo: new THREE.TetrahedronGeometry(0.28, 0),
        color: 0xfaf6ee,
        radius: 2.75,
        speed: 0.35,
        offset: 4.2,
        yAmp: 0.6,
      },
      {
        geo: new THREE.TorusKnotGeometry(0.2, 0.06, 48, 8),
        color: 0x38bdf8,
        radius: 3.25,
        speed: -0.28,
        offset: 5.4,
        yAmp: 0.45,
      },
    ];

    satSpecs.forEach((spec) => {
      const mat = new THREE.MeshStandardMaterial({
        color: spec.color,
        metalness: 0.55,
        roughness: 0.3,
        wireframe: wireframeRef.current,
      });
      const mesh = new THREE.Mesh(spec.geo, mat);
      studioGroup.add(mesh);
      satellites.push({
        mesh,
        radius: spec.radius,
        speed: spec.speed,
        offset: spec.offset,
        yAmp: spec.yAmp,
      });
    });

    // 6. Ambient 3D particle dust
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xfaf6ee,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse parallax tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      targetPointer.x = nx;
      targetPointer.y = ny;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Sync wireframe toggle dynamically
      const wf = wireframeRef.current;
      if (coreMat.wireframe !== wf) {
        coreMat.wireframe = wf;
        ring1Mat.wireframe = wf;
        ring2Mat.wireframe = wf;
        satellites.forEach((s) => {
          (s.mesh.material as THREE.MeshStandardMaterial).wireframe = wf;
        });
      }

      if (!prefersReducedMotion) {
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

        studioGroup.rotation.y = elapsed * 0.22 + currentPointer.x * 0.55;
        studioGroup.rotation.x =
          Math.sin(elapsed * 0.35) * 0.14 - currentPointer.y * 0.35;

        coreMesh.rotation.y = -elapsed * 0.3;
        latticeMesh.rotation.x = elapsed * 0.18;
        latticeMesh.rotation.z = elapsed * 0.12;

        ring1.rotation.z = elapsed * 0.25;
        ring2.rotation.y = -elapsed * 0.2;

        satellites.forEach((sat) => {
          const angle = elapsed * sat.speed + sat.offset;
          sat.mesh.position.x = Math.cos(angle) * sat.radius;
          sat.mesh.position.z = Math.sin(angle) * sat.radius;
          sat.mesh.position.y = Math.sin(angle * 1.4) * sat.yAmp;
          sat.mesh.rotation.x += 0.012;
          sat.mesh.rotation.y += 0.016;
        });

        particles.rotation.y = elapsed * 0.03;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);

      coreGeo.dispose();
      coreMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satellites.forEach((s) => {
        s.mesh.geometry.dispose();
        (s.mesh.material as THREE.Material).dispose();
      });
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`relative h-full w-full bg-[radial-gradient(circle_at_50%_45%,rgba(242,183,5,0.12),rgba(45,212,191,0.06)_45%,transparent_72%)] ${className}`}
    >
      <div
        ref={containerRef}
        aria-label="Kanvas 3D Interaktif Studio Kreatif"
        className="h-full w-full"
      />
    </div>
  );
}
