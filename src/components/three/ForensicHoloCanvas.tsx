"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EvidenceArtifactType } from "@/data/agencyData";
import {
  createBatEmblemGeometry,
  createCarbonWeaveTexture,
  createHologramScanMaterial,
} from "@/lib/batGeometry";

interface ForensicHoloCanvasProps {
  artifact: EvidenceArtifactType;
  timeline: number; // 0 to 100
  detectiveMode: boolean;
  autoRotate: boolean;
}

export default function ForensicHoloCanvas({
  artifact,
  timeline,
  detectiveMode,
  autoRotate,
}: ForensicHoloCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef(timeline);
  const detectiveRef = useRef(detectiveMode);
  const autoRotateRef = useRef(autoRotate);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    timelineRef.current = timeline;
  }, [timeline]);

  useEffect(() => {
    detectiveRef.current = detectiveMode;
  }, [detectiveMode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 1.35, 6.4);
    camera.lookAt(0, 0, 0);

    const ambient = new THREE.AmbientLight("#3c6e99", 1.5);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#00e5ff", 2.5);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const warmRim = new THREE.PointLight("#ffaa00", 3.8, 16);
    warmRim.position.set(-4, -2, 3);
    scene.add(warmRim);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    const carbonTex = createCarbonWeaveTexture();
    const holoShaderMat = createHologramScanMaterial();
    disposableTextures.push(carbonTex);
    disposableMaterials.push(holoShaderMat);

    // =========================================================================
    // HOLOGRAM BASE PLATFORM, RETICLE & FLOATING MICRO-PARTICLES
    // =========================================================================
    const baseRingGeom = new THREE.RingGeometry(1.72, 1.9, 64);
    const baseRingMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
    });
    disposableGeometries.push(baseRingGeom);
    disposableMaterials.push(baseRingMat);

    const baseRing = new THREE.Mesh(baseRingGeom, baseRingMat);
    baseRing.rotation.x = -Math.PI / 2;
    baseRing.position.y = -1.65;
    scene.add(baseRing);

    const gridHelper = new THREE.PolarGridHelper(
      2.25,
      12,
      6,
      48,
      "#00e5ff",
      "#0e304d"
    );
    gridHelper.position.y = -1.66;
    scene.add(gridHelper);

    const scanRingGeom = new THREE.TorusGeometry(1.6, 0.015, 8, 64);
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      transparent: true,
      opacity: 0.7,
    });
    disposableGeometries.push(scanRingGeom);
    disposableMaterials.push(scanRingMat);
    const scanRing = new THREE.Mesh(scanRingGeom, scanRingMat);
    scanRing.rotation.x = Math.PI / 2;
    scene.add(scanRing);

    // Floating holographic dust / aerosol motes
    const moteCount = 65;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 3.8;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 3.2;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 3.8;
    }
    const moteGeom = new THREE.BufferGeometry();
    moteGeom.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: artifact === "toxin_vial" ? "#ff9d2e" : "#00e5ff",
      size: 0.045,
      transparent: true,
      opacity: 0.6,
    });
    disposableGeometries.push(moteGeom);
    disposableMaterials.push(moteMat);
    const motes = new THREE.Points(moteGeom, moteMat);
    scene.add(motes);

    // =========================================================================
    // EVIDENCE ARTIFACT ROOT GROUP
    // =========================================================================
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    const wireTargets: THREE.MeshBasicMaterial[] = [];
    const threatMarkers: THREE.Mesh[] = [];

    const primaryArmorMat = new THREE.MeshStandardMaterial({
      color: "#182434",
      map: carbonTex,
      bumpMap: carbonTex,
      bumpScale: 0.015,
      metalness: 0.9,
      roughness: 0.22,
      emissive: "#052238",
      emissiveIntensity: 0.55,
    });
    const accentCyanWireMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    wireTargets.push(accentCyanWireMat);
    disposableMaterials.push(primaryArmorMat, accentCyanWireMat);

    const addThreatNode = (
      x: number,
      y: number,
      z: number,
      color = "#ff2e4c"
    ) => {
      const nGeom = new THREE.SphereGeometry(0.105, 16, 16);
      const nMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.92,
      });
      disposableGeometries.push(nGeom);
      disposableMaterials.push(nMat);
      const node = new THREE.Mesh(nGeom, nMat);
      node.position.set(x, y, z);
      modelGroup.add(node);
      threatMarkers.push(node);
    };

    if (artifact === "batarang") {
      const batGeom = createBatEmblemGeometry(0.88, 0.14);
      disposableGeometries.push(batGeom);
      const solid = new THREE.Mesh(batGeom, primaryArmorMat);
      const holoShell = new THREE.Mesh(batGeom, holoShaderMat);
      holoShell.scale.setScalar(1.03);
      const wire = new THREE.Mesh(batGeom, accentCyanWireMat);
      wire.scale.setScalar(1.02);
      modelGroup.add(solid, holoShell, wire);

      const coreGeom = new THREE.CylinderGeometry(0.24, 0.24, 0.24, 24);
      const coreMat = new THREE.MeshBasicMaterial({
        color: "#00e5ff",
        transparent: true,
        opacity: 0.82,
      });
      disposableGeometries.push(coreGeom);
      disposableMaterials.push(coreMat);
      const core = new THREE.Mesh(coreGeom, coreMat);
      core.rotation.x = Math.PI / 2;
      modelGroup.add(core);

      addThreatNode(1.92, 0.55, 0.05, "#ffaa00");
      addThreatNode(-1.92, 0.55, 0.05, "#ffaa00");
    } else if (artifact === "toxin_vial") {
      const capGeom = new THREE.CylinderGeometry(0.56, 0.62, 0.34, 24);
      const glassGeom = new THREE.CylinderGeometry(
        0.48,
        0.48,
        1.55,
        24,
        1,
        true
      );
      const coreGeom = new THREE.CylinderGeometry(0.32, 0.32, 1.32, 20);
      const braceGeom = new THREE.TorusGeometry(0.51, 0.035, 10, 32);
      const glassMat = new THREE.MeshStandardMaterial({
        color: "#88f7ff",
        transparent: true,
        opacity: 0.26,
        roughness: 0.08,
        metalness: 0.15,
      });
      const toxinMat = new THREE.MeshStandardMaterial({
        color: "#ff8c00",
        emissive: "#ff4800",
        emissiveIntensity: 1.5,
        transparent: true,
        opacity: 0.88,
      });
      disposableGeometries.push(capGeom, glassGeom, coreGeom, braceGeom);
      disposableMaterials.push(glassMat, toxinMat);

      const topCap = new THREE.Mesh(capGeom, primaryArmorMat);
      topCap.position.y = 0.92;
      const botCap = new THREE.Mesh(capGeom, primaryArmorMat);
      botCap.position.y = -0.92;
      const glass = new THREE.Mesh(glassGeom, glassMat);
      const holo = new THREE.Mesh(glassGeom, holoShaderMat);
      holo.scale.setScalar(1.04);
      const toxin = new THREE.Mesh(coreGeom, toxinMat);
      const brace1 = new THREE.Mesh(braceGeom, primaryArmorMat);
      brace1.rotation.x = Math.PI / 2;
      brace1.position.y = 0.38;
      const brace2 = brace1.clone();
      brace2.position.y = -0.38;
      const wire = new THREE.Mesh(glassGeom, accentCyanWireMat);
      wire.scale.setScalar(1.03);

      modelGroup.add(
        topCap,
        botCap,
        glass,
        holo,
        toxin,
        brace1,
        brace2,
        wire
      );
      addThreatNode(0, 0.82, 0.46, "#ff2e4c");
      addThreatNode(0, -0.35, -0.44, "#ffaa00");
    } else if (artifact === "cipher_cube") {
      const outerCubeGeom = new THREE.BoxGeometry(1.45, 1.45, 1.45);
      const innerOctaGeom = new THREE.OctahedronGeometry(0.64, 0);
      const orbitGeom = new THREE.TorusGeometry(1.24, 0.036, 12, 48);
      const greenMat = new THREE.MeshBasicMaterial({
        color: "#19ff8c",
        wireframe: true,
        transparent: true,
        opacity: 0.85,
      });
      const innerMat = new THREE.MeshStandardMaterial({
        color: "#00e5ff",
        emissive: "#00ff88",
        emissiveIntensity: 1.45,
        metalness: 0.6,
        roughness: 0.2,
      });
      disposableGeometries.push(outerCubeGeom, innerOctaGeom, orbitGeom);
      disposableMaterials.push(greenMat, innerMat);

      const outerWire = new THREE.Mesh(outerCubeGeom, greenMat);
      const holoCube = new THREE.Mesh(outerCubeGeom, holoShaderMat);
      const innerCore = new THREE.Mesh(innerOctaGeom, innerMat);
      const orbitA = new THREE.Mesh(orbitGeom, accentCyanWireMat);
      orbitA.rotation.x = Math.PI / 3;
      const orbitB = new THREE.Mesh(orbitGeom, greenMat);
      orbitB.rotation.y = Math.PI / 3;

      modelGroup.add(outerWire, holoCube, innerCore, orbitA, orbitB);
      addThreatNode(0.75, 0.75, 0.75, "#19ff8c");
      addThreatNode(-0.75, -0.75, 0.75, "#00e5ff");
    } else {
      const domeGeom = new THREE.SphereGeometry(0.88, 24, 18);
      const jawGeom = new THREE.CylinderGeometry(0.72, 0.56, 0.78, 8);
      const visorGeom = new THREE.BoxGeometry(1.1, 0.22, 0.48);
      const earGeom = new THREE.CylinderGeometry(0.16, 0.16, 0.35, 12);
      const visorMat = new THREE.MeshBasicMaterial({
        color: "#ff2e4c",
        transparent: true,
        opacity: 0.94,
      });
      disposableGeometries.push(domeGeom, jawGeom, visorGeom, earGeom);
      disposableMaterials.push(visorMat);

      const dome = new THREE.Mesh(domeGeom, primaryArmorMat);
      dome.scale.set(0.95, 1.05, 1.12);
      dome.position.y = 0.25;

      const holoDome = new THREE.Mesh(domeGeom, holoShaderMat);
      holoDome.scale.set(0.99, 1.09, 1.16);
      holoDome.position.y = 0.25;

      const jaw = new THREE.Mesh(jawGeom, primaryArmorMat);
      jaw.position.set(0, -0.35, 0.12);

      const visor = new THREE.Mesh(visorGeom, visorMat);
      visor.position.set(0, 0.18, 0.72);

      const earL = new THREE.Mesh(earGeom, primaryArmorMat);
      earL.rotation.z = Math.PI / 2;
      earL.position.set(-0.92, 0.15, 0.05);
      const earR = earL.clone();
      earR.position.x = 0.92;

      const wire = new THREE.Mesh(domeGeom, accentCyanWireMat);
      wire.scale.set(0.98, 1.08, 1.15);
      wire.position.y = 0.25;

      modelGroup.add(dome, holoDome, jaw, visor, earL, earR, wire);
      addThreatNode(0.38, 0.25, 0.85, "#ff2e4c");
      addThreatNode(-0.48, -0.15, 0.62, "#ffaa00");
    }

    // =========================================================================
    // CRIME SCENE TRAJECTORY ARC & TIMELINE IMPACT RECONSTRUCTOR
    // =========================================================================
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.6, 1.4, -1.6),
      new THREE.Vector3(-1.1, 1.1, -0.4),
      new THREE.Vector3(0, 0.15, 0),
      new THREE.Vector3(1.5, -0.65, 0.9),
      new THREE.Vector3(2.6, -1.25, 1.3),
    ]);
    const tubeGeom = new THREE.TubeGeometry(curve, 52, 0.024, 8, false);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      transparent: true,
      opacity: 0.52,
    });
    disposableGeometries.push(tubeGeom);
    disposableMaterials.push(tubeMat);
    scene.add(new THREE.Mesh(tubeGeom, tubeMat));

    const trackerGeom = new THREE.SphereGeometry(0.11, 16, 16);
    const trackerMat = new THREE.MeshBasicMaterial({ color: "#ffaa00" });
    disposableGeometries.push(trackerGeom);
    disposableMaterials.push(trackerMat);
    const trackerOrb = new THREE.Mesh(trackerGeom, trackerMat);
    scene.add(trackerOrb);

    const shockwaveGeom = new THREE.RingGeometry(0.15, 0.25, 48);
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: "#ff2e4c",
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    disposableGeometries.push(shockwaveGeom);
    disposableMaterials.push(shockwaveMat);
    const shockwave = new THREE.Mesh(shockwaveGeom, shockwaveMat);
    shockwave.rotation.x = Math.PI / 4;
    scene.add(shockwave);

    // Touch & Mouse Drag Orbit
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    const canvasEl = renderer.domElement;
    canvasEl.style.touchAction = "none";
    canvasEl.style.cursor = "grab";

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvasEl.style.cursor = "grabbing";
      canvasEl.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velX = dx * 0.008;
      velY = dy * 0.008;
      modelGroup.rotation.y += velX;
      modelGroup.rotation.x = THREE.MathUtils.clamp(
        modelGroup.rotation.x + velY,
        -0.85,
        0.85
      );
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      canvasEl.style.cursor = "grab";
      if (canvasEl.hasPointerCapture(e.pointerId)) {
        canvasEl.releasePointerCapture(e.pointerId);
      }
    };

    canvasEl.addEventListener("pointerdown", onPointerDown);
    canvasEl.addEventListener("pointermove", onPointerMove);
    canvasEl.addEventListener("pointerup", onPointerUp);
    canvasEl.addEventListener("pointercancel", onPointerUp);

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
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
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

      if (!isDragging) {
        modelGroup.rotation.y += velX;
        modelGroup.rotation.x = THREE.MathUtils.clamp(
          modelGroup.rotation.x + velY,
          -0.85,
          0.85
        );
        velX *= 0.92;
        velY *= 0.92;
        if (autoRotateRef.current) {
          modelGroup.rotation.y += dt * 0.65;
        }
      }

      modelGroup.position.y = Math.sin(elapsed * 1.8) * 0.08;
      motes.rotation.y = elapsed * 0.14;

      const detActive = detectiveRef.current;
      holoShaderMat.uniforms.uTime.value = elapsed;
      holoShaderMat.uniforms.uDetective.value = detActive ? 1.0 : 0.0;

      wireTargets.forEach((mat) => {
        mat.opacity = detActive ? 0.85 : 0.22;
      });
      primaryArmorMat.opacity = detActive ? 0.45 : 1;
      primaryArmorMat.transparent = detActive;

      threatMarkers.forEach((node, i) => {
        const pulse = 0.85 + Math.sin(elapsed * 5 + i * 1.5) * 0.35;
        node.scale.setScalar(detActive ? pulse * 1.35 : pulse * 0.85);
      });

      scanRing.position.y = Math.sin(elapsed * 1.7) * 1.25;
      scanRingMat.opacity = detActive ? 0.88 : 0.45;

      const t = THREE.MathUtils.clamp(timelineRef.current / 100, 0, 1);
      const point = curve.getPointAt(t);
      trackerOrb.position.copy(point);
      trackerOrb.scale.setScalar(1 + Math.sin(elapsed * 8) * 0.16);

      if (t >= 0.45) {
        const impactProgress = (t - 0.45) / 0.55;
        shockwave.scale.setScalar(1 + impactProgress * 6.5);
        shockwaveMat.opacity = (1 - impactProgress) * 0.85;
      } else {
        shockwaveMat.opacity = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      visObserver.disconnect();
      resizeObserver.disconnect();
      canvasEl.removeEventListener("pointerdown", onPointerDown);
      canvasEl.removeEventListener("pointermove", onPointerMove);
      canvasEl.removeEventListener("pointerup", onPointerUp);
      canvasEl.removeEventListener("pointercancel", onPointerUp);

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      gridHelper.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, [artifact]);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#060e1a] text-cyan-300 font-mono text-xs p-6 text-center">
        HOLOGRAPHIC RENDERER STANDBY // WEBGL CONTEXT UNAVAILABLE
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full min-h-[280px] sm:min-h-[340px] relative select-none"
      aria-label="Interactive 3D Forensic Evidence Hologram"
    />
  );
}
