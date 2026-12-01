"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GOTHAM_DISTRICTS } from "@/data/agencyData";

interface GothamRadar3DCanvasProps {
  selectedDistrictId: string;
  detectiveMode: boolean;
}

export default function GothamRadar3DCanvas({
  selectedDistrictId,
  detectiveMode,
}: GothamRadar3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedDistrictId);
  const detectiveRef = useRef(detectiveMode);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    selectedRef.current = selectedDistrictId;
  }, [selectedDistrictId]);

  useEffect(() => {
    detectiveRef.current = detectiveMode;
  }, [detectiveMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let disposed = false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        if (!disposed) setWebglError(true);
      });
      return () => {
        disposed = true;
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.85));
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      60
    );
    camera.position.set(0, 8.2, 10.5);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight("#2c5882", 1.5));
    const dirLight = new THREE.DirectionalLight("#00e5ff", 2.0);
    dirLight.position.set(5, 10, 6);
    scene.add(dirLight);

    const disposableGeoms: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];

    const holoGroup = new THREE.Group();
    scene.add(holoGroup);

    // Base holographic grid
    const grid = new THREE.GridHelper(12, 24, "#00e5ff", "#0a2842");
    grid.position.y = -0.35;
    holoGroup.add(grid);

    // Instanced mini-city blocks representing Gotham's islands
    const blockGeom = new THREE.BoxGeometry(0.32, 1, 0.32);
    const blockMat = new THREE.MeshStandardMaterial({
      color: "#092138",
      emissive: "#00a6d6",
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.85,
    });
    const blockWireMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    disposableGeoms.push(blockGeom);
    disposableMats.push(blockMat, blockWireMat);

    const totalBlocks = 110;
    const cityBlocks = new THREE.InstancedMesh(blockGeom, blockMat, totalBlocks);
    const cityWires = new THREE.InstancedMesh(
      blockGeom,
      blockWireMat,
      totalBlocks
    );
    const dummy = new THREE.Object3D();

    for (let i = 0; i < totalBlocks; i++) {
      const cluster = GOTHAM_DISTRICTS[i % GOTHAM_DISTRICTS.length];
      const cx = ((cluster.coords.x - 50) / 50) * 4.5;
      const cz = ((cluster.coords.y - 50) / 50) * 3.4;
      const ox = cx + (Math.random() - 0.5) * 1.85;
      const oz = cz + (Math.random() - 0.5) * 1.55;
      const h = 0.25 + Math.random() * 1.55;
      dummy.position.set(ox, h / 2 - 0.34, oz);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      cityBlocks.setMatrixAt(i, dummy.matrix);
      cityWires.setMatrixAt(i, dummy.matrix);
    }
    cityBlocks.instanceMatrix.needsUpdate = true;
    cityWires.instanceMatrix.needsUpdate = true;
    holoGroup.add(cityBlocks, cityWires);

    // District Beacon Pillars
    const beaconMap = new Map<
      string,
      { pillar: THREE.Mesh; ring: THREE.Mesh; mat: THREE.MeshBasicMaterial }
    >();
    const pillarGeom = new THREE.CylinderGeometry(0.05, 0.05, 2.2, 12);
    const ringGeom = new THREE.RingGeometry(0.32, 0.42, 32);
    disposableGeoms.push(pillarGeom, ringGeom);

    for (const d of GOTHAM_DISTRICTS) {
      const bx = ((d.coords.x - 50) / 50) * 4.5;
      const bz = ((d.coords.y - 50) / 50) * 3.4;
      const isHigh = d.threatIndex >= 75;
      const mat = new THREE.MeshBasicMaterial({
        color: isHigh ? "#ff2e4c" : "#00e5ff",
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
      });
      disposableMats.push(mat);

      const pillar = new THREE.Mesh(pillarGeom, mat);
      pillar.position.set(bx, 0.8, bz);

      const ring = new THREE.Mesh(ringGeom, mat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(bx, -0.3, bz);

      holoGroup.add(pillar, ring);
      beaconMap.set(d.id, { pillar, ring, mat });
    }

    // Orbiting Batwing Recon Marker
    const batwingGeom = new THREE.ConeGeometry(0.22, 0.65, 3);
    const batwingMat = new THREE.MeshBasicMaterial({ color: "#f5c542" });
    disposableGeoms.push(batwingGeom);
    disposableMats.push(batwingMat);
    const batwing = new THREE.Mesh(batwingGeom, batwingMat);
    batwing.rotation.x = Math.PI / 2;
    holoGroup.add(batwing);

    let isCanvasVisible = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isCanvasVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(container);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();
    const startTime = lastTime;
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!isCanvasVisible || document.hidden) return;
      const elapsed = (now - startTime) / 1000;

      holoGroup.rotation.y += dt * 0.14;
      blockWireMat.opacity = detectiveRef.current ? 0.75 : 0.28;

      beaconMap.forEach((b, id) => {
        const isSel = id === selectedRef.current;
        const pulse = 1 + Math.sin(elapsed * 4.5) * 0.22;
        b.ring.scale.setScalar(isSel ? pulse * 1.55 : 0.9);
        b.mat.opacity = isSel ? 0.98 : 0.42;
      });

      const angle = elapsed * 0.7;
      batwing.position.set(Math.cos(angle) * 3.8, 2.2, Math.sin(angle) * 2.8);
      batwing.rotation.z = -angle;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      visObserver.disconnect();
      resizeObserver.disconnect();
      disposableGeoms.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      grid.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-label="3D Holographic Gotham City Tactical Grid"
      className="w-full h-[220px] sm:h-[260px] rounded-sm border border-cyan-500/20 bg-[#03070e] overflow-hidden"
    />
  );
}
