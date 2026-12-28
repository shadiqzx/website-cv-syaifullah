"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { GyroVector } from "@/hooks/useMobileGyro";

interface ThreeCanvasProps {
  wireframeMode?: boolean;
  className?: string;
  gyroVectorRef?: React.RefObject<GyroVector>;
}

/**
 * Lag-free High-Definition PBR 3D Hero Scene:
 * - RoomEnvironment + PMREMGenerator HDR studio IBL reflections
 * - ACESFilmicToneMapping + optimized single-pass iridescent PBR glass (zero transmission backbuffer lag)
 * - Auto-pauses when tab hidden or offscreen via IntersectionObserver
 */
export function ThreeCanvas({
  wireframeMode = false,
  className = "",
  gyroVectorRef,
}: ThreeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wireframeRef = useRef(wireframeMode);
  const gyroRef = useRef(gyroVectorRef);

  useEffect(() => {
    wireframeRef.current = wireframeMode;
  }, [wireframeMode]);

  useEffect(() => {
    gyroRef.current = gyroVectorRef;
  }, [gyroVectorRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isSmallScreen =
      typeof window !== "undefined" && window.innerWidth < 768;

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

    // Sharp HD rendering without GPU fill-rate stalls
    const maxDpr = isSmallScreen ? 1.35 : 1.75;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // True studio HDR environment map for realistic PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 8.4);

    // Studio lights
    const ambientLight = new THREE.AmbientLight(0xf8fafc, 0.6);
    scene.add(ambientLight);

    const keyGoldLight = new THREE.PointLight(0xfbbf24, 28, 26);
    keyGoldLight.position.set(4.5, 3.8, 4.5);
    scene.add(keyGoldLight);

    const rimCyanLight = new THREE.PointLight(0x22d3ee, 26, 26);
    rimCyanLight.position.set(-4.5, -2.2, 4.0);
    scene.add(rimCyanLight);

    const fillVioletLight = new THREE.PointLight(0x818cf8, 20, 24);
    fillVioletLight.position.set(0, 4.5, -3.5);
    scene.add(fillVioletLight);

    const studioGroup = new THREE.Group();
    scene.add(studioGroup);

    // 1. Single-pass PBR Iridescent Crystal Glass TorusKnot (60 FPS smooth)
    const knotGeo = new THREE.TorusKnotGeometry(1.16, 0.34, 128, 26, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      metalness: 0.14,
      roughness: 0.06,
      transparent: true,
      opacity: 0.42,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.95,
      iridescenceIOR: 1.35,
      envMapIntensity: 2.1,
      depthWrite: false,
      wireframe: wireframeRef.current,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    studioGroup.add(knotMesh);

    // 2. Luminous Inner Crystal Core visible through translucent glass
    const coreGeo = new THREE.IcosahedronGeometry(0.48, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.95,
      metalness: 0.85,
      roughness: 0.12,
      clearcoat: 1.0,
      envMapIntensity: 1.7,
      wireframe: wireframeRef.current,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    studioGroup.add(coreMesh);

    // 3. Brushed Gold PBR Orbital Ring
    const ring1Geo = new THREE.TorusGeometry(2.38, 0.042, 24, 110);
    const ring1Mat = new THREE.MeshPhysicalMaterial({
      color: 0xfbbf24,
      metalness: 1.0,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 2.0,
      wireframe: wireframeRef.current,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.34;
    ring1.rotation.y = Math.PI * 0.14;
    studioGroup.add(ring1);

    // 4. Polished Cyan Chrome PBR Ring
    const ring2Geo = new THREE.TorusGeometry(2.92, 0.026, 24, 110);
    const ring2Mat = new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      metalness: 1.0,
      roughness: 0.1,
      clearcoat: 1.0,
      envMapIntensity: 2.0,
      wireframe: wireframeRef.current,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    studioGroup.add(ring2);

    // 5. Smooth PBR Glass & Metallic Satellites
    const satellites: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      offset: number;
      yAmp: number;
    }[] = [];

    const satSpecs = [
      {
        geo: new THREE.SphereGeometry(0.24, 28, 28),
        mat: new THREE.MeshPhysicalMaterial({
          color: 0xfbbf24,
          metalness: 1.0,
          roughness: 0.1,
          clearcoat: 1.0,
          envMapIntensity: 2.0,
        }),
        radius: 2.45,
        speed: 0.52,
        offset: 0.3,
        yAmp: 0.52,
      },
      {
        geo: new THREE.SphereGeometry(0.3, 28, 28),
        mat: new THREE.MeshPhysicalMaterial({
          color: 0x67e8f9,
          metalness: 0.15,
          roughness: 0.05,
          transparent: true,
          opacity: 0.58,
          clearcoat: 1.0,
          iridescence: 1.0,
          envMapIntensity: 2.0,
        }),
        radius: 3.02,
        speed: -0.38,
        offset: 2.2,
        yAmp: 0.72,
      },
      {
        geo: new THREE.OctahedronGeometry(0.26, 1),
        mat: new THREE.MeshPhysicalMaterial({
          color: 0xa5b4fc,
          metalness: 0.92,
          roughness: 0.14,
          clearcoat: 1.0,
          envMapIntensity: 1.9,
        }),
        radius: 2.75,
        speed: 0.34,
        offset: 4.3,
        yAmp: 0.58,
      },
      {
        geo: new THREE.SphereGeometry(0.18, 24, 24),
        mat: new THREE.MeshPhysicalMaterial({
          color: 0xf8fafc,
          metalness: 0.95,
          roughness: 0.08,
          clearcoat: 1.0,
          envMapIntensity: 2.0,
        }),
        radius: 3.28,
        speed: -0.26,
        offset: 5.5,
        yAmp: 0.42,
      },
    ];

    satSpecs.forEach((spec) => {
      spec.mat.wireframe = wireframeRef.current;
      const mesh = new THREE.Mesh(spec.geo, spec.mat);
      studioGroup.add(mesh);
      satellites.push({
        mesh,
        radius: spec.radius,
        speed: spec.speed,
        offset: spec.offset,
        yAmp: spec.yAmp,
      });
    });

    // 6. Particle Dust (lightweight count)
    const particleCount = isSmallScreen ? 60 : 100;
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
      color: 0xbae6fd,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (isSmallScreen) return;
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
    let isVisible = true;
    let isDocumentVisible = !document.hidden;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!isVisible || !isDocumentVisible) {
        frameId = 0;
        return;
      }

      const elapsed = clock.getElapsedTime();

      const wf = wireframeRef.current;
      if (knotMat.wireframe !== wf) {
        knotMat.wireframe = wf;
        coreMat.wireframe = wf;
        ring1Mat.wireframe = wf;
        ring2Mat.wireframe = wf;
        satellites.forEach((s) => {
          (s.mesh.material as THREE.MeshPhysicalMaterial).wireframe = wf;
        });
      }

      if (!prefersReducedMotion) {
        const activeGyro = gyroRef.current?.current;
        if (activeGyro?.active) {
          targetPointer.x = activeGyro.x * 0.9;
          targetPointer.y = -activeGyro.y * 0.9;
        } else if (isSmallScreen) {
          targetPointer.x = 0;
          targetPointer.y = 0;
        }

        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.055;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.055;

        studioGroup.rotation.y = elapsed * 0.24 + currentPointer.x * 0.55;
        studioGroup.rotation.x =
          Math.sin(elapsed * 0.35) * 0.14 - currentPointer.y * 0.35;

        knotMesh.rotation.y = elapsed * 0.18;
        knotMesh.rotation.z = elapsed * 0.1;
        coreMesh.rotation.y = -elapsed * 0.35;
        coreMesh.rotation.x = elapsed * 0.25;

        ring1.rotation.z = elapsed * 0.26;
        ring2.rotation.y = -elapsed * 0.22;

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
      frameId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!frameId && isVisible && isDocumentVisible) {
        clock.start();
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    startLoop();

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);

      knotGeo.dispose();
      knotMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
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
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`relative h-full w-full bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.18),rgba(99,102,241,0.12)_42%,rgba(245,158,11,0.08)_70%,transparent)] ${className}`}
    >
      <div
        ref={containerRef}
        aria-label="Kanvas 3D PBR Interaktif Studio Kreatif"
        className="h-full w-full"
      />
    </div>
  );
}
