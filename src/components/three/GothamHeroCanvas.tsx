"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  createBatEmblemGeometry,
  createBatSignalTexture,
  createCarbonWeaveTexture,
  createGothamFacadeTexture,
  createStormCloudTexture,
  createVolumetricBeamMaterial,
} from "@/lib/batGeometry";

interface GothamHeroCanvasProps {
  detectiveMode: boolean;
  pulseKey: number;
}

export default function GothamHeroCanvas({
  detectiveMode,
  pulseKey,
}: GothamHeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const detectiveRef = useRef(detectiveMode);
  const pulseTriggerRef = useRef(0);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    detectiveRef.current = detectiveMode;
  }, [detectiveMode]);

  useEffect(() => {
    if (pulseKey > 0) {
      pulseTriggerRef.current = 1.0;
    }
  }, [pulseKey]);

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

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.85)
    );
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Pre-allocated colors to avoid per-frame GC allocations
    const normalFogColor = new THREE.Color("#040811");
    const detectiveFogColor = new THREE.Color("#021428");
    const buildingBaseColor = new THREE.Color("#0b121e");
    const buildingDetColor = new THREE.Color("#041c34");
    const rainNormalColor = new THREE.Color("#7ac0ff");
    const rainDetColor = new THREE.Color("#00f0ff");
    const beamGoldColor = new THREE.Color("#f5c542");
    const beamCyanColor = new THREE.Color("#00e5ff");

    const fog = new THREE.FogExp2(normalFogColor.getHex(), 0.023);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 58 : 45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      150
    );
    camera.position.set(0, 4.4, isMobile ? 22 : 16.5);
    camera.lookAt(0, 2.2, 0);

    // Lighting + Dynamic Gotham Storm Lightning
    const ambientLight = new THREE.AmbientLight("#233b5c", 1.35);
    scene.add(ambientLight);

    const moonLight = new THREE.DirectionalLight("#69a6eb", 1.9);
    moonLight.position.set(-14, 26, -12);
    scene.add(moonLight);

    const lightningLight = new THREE.DirectionalLight("#bfe6ff", 0);
    lightningLight.position.set(14, 24, -18);
    scene.add(lightningLight);

    const rimCyanLight = new THREE.PointLight("#00e5ff", 6.2, 30);
    rimCyanLight.position.set(-4, 5, 6);
    scene.add(rimCyanLight);

    const batSignalSpot = new THREE.PointLight("#f5c542", 8.5, 50);
    batSignalSpot.position.set(5.5, 9.5, -9);
    scene.add(batSignalSpot);

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    // =========================================================================
    // 1. INSTANCED GOTHAM SKYLINE (Single draw call per layer -> 60 FPS)
    // =========================================================================
    const facadeTex = createGothamFacadeTexture();
    const carbonTex = createCarbonWeaveTexture();
    const cloudTex = createStormCloudTexture();
    const batSignalTex = createBatSignalTexture();
    disposableTextures.push(facadeTex, carbonTex, cloudTex, batSignalTex);

    const buildingCount = isMobile ? 52 : 92;
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    disposableGeometries.push(unitBox);

    const solidBuildingMat = new THREE.MeshStandardMaterial({
      color: buildingBaseColor.clone(),
      map: facadeTex,
      emissive: "#ffffff",
      emissiveMap: facadeTex,
      emissiveIntensity: 0.55,
      roughness: 0.65,
      metalness: 0.4,
    });
    const wireBuildingMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      wireframe: true,
      transparent: true,
      opacity: 0.05,
    });
    disposableMaterials.push(solidBuildingMat, wireBuildingMat);

    const buildingInstanced = new THREE.InstancedMesh(
      unitBox,
      solidBuildingMat,
      buildingCount
    );
    const wireInstanced = new THREE.InstancedMesh(
      unitBox,
      wireBuildingMat,
      buildingCount
    );

    const dummy = new THREE.Object3D();
    for (let i = 0; i < buildingCount; i++) {
      const width = 1.0 + Math.random() * 2.2;
      const depth = 1.0 + Math.random() * 2.2;
      const height = 4.2 + Math.random() * 13.0;
      const angle = (Math.random() - 0.5) * Math.PI * 1.2;
      const radius = 10.5 + Math.random() * 26;
      const x = Math.sin(angle) * radius * 1.38;
      const z = -Math.cos(angle) * radius - 3.5;

      dummy.position.set(x, height / 2 - 4.8, z);
      dummy.scale.set(width, height, depth);
      dummy.updateMatrix();
      buildingInstanced.setMatrixAt(i, dummy.matrix);

      dummy.scale.set(width * 1.01, height * 1.005, depth * 1.01);
      dummy.updateMatrix();
      wireInstanced.setMatrixAt(i, dummy.matrix);
    }
    buildingInstanced.instanceMatrix.needsUpdate = true;
    wireInstanced.instanceMatrix.needsUpdate = true;
    scene.add(buildingInstanced, wireInstanced);

    // Wayne Tower Landmark
    const wayneBaseGeom = new THREE.BoxGeometry(3.0, 18.5, 3.0);
    const wayneCrownGeom = new THREE.ConeGeometry(1.9, 4.6, 4);
    const wayneBeaconGeom = new THREE.SphereGeometry(0.24, 12, 12);
    const wayneBeaconMat = new THREE.MeshBasicMaterial({ color: "#ff2e4c" });
    disposableGeometries.push(wayneBaseGeom, wayneCrownGeom, wayneBeaconGeom);
    disposableMaterials.push(wayneBeaconMat);

    const wayneTower = new THREE.Mesh(wayneBaseGeom, solidBuildingMat);
    wayneTower.position.set(-10.8, 4.4, -19.5);
    const wayneWire = new THREE.Mesh(wayneBaseGeom, wireBuildingMat);
    wayneWire.position.copy(wayneTower.position);
    wayneWire.scale.setScalar(1.01);
    const wayneCrown = new THREE.Mesh(wayneCrownGeom, solidBuildingMat);
    wayneCrown.position.set(-10.8, 15.8, -19.5);
    wayneCrown.rotation.y = Math.PI / 4;
    const wayneBeacon = new THREE.Mesh(wayneBeaconGeom, wayneBeaconMat);
    wayneBeacon.position.set(-10.8, 18.3, -19.5);
    scene.add(wayneTower, wayneWire, wayneCrown, wayneBeacon);

    // =========================================================================
    // 2. VOLUMETRIC BAT-SIGNAL + DRIFTING GOTHAM STORM CLOUDS
    // =========================================================================
    const batSignalGroup = new THREE.Group();
    batSignalGroup.position.set(5.4, 8.8, -14);
    scene.add(batSignalGroup);

    const signalDiscGeom = new THREE.PlaneGeometry(7.6, 7.6);
    const signalDiscMat = new THREE.MeshBasicMaterial({
      map: batSignalTex,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    disposableGeometries.push(signalDiscGeom);
    disposableMaterials.push(signalDiscMat);

    const signalDisc = new THREE.Mesh(signalDiscGeom, signalDiscMat);
    signalDisc.rotation.z = -0.05;
    batSignalGroup.add(signalDisc);

    // Custom GLSL Volumetric Beam Shader
    const beamGeom = new THREE.ConeGeometry(3.6, 22, 36, 1, true);
    const beamMat = createVolumetricBeamMaterial();
    disposableGeometries.push(beamGeom);
    disposableMaterials.push(beamMat);
    const searchBeam = new THREE.Mesh(beamGeom, beamMat);
    searchBeam.position.set(-2.5, -8.2, 3.1);
    searchBeam.rotation.z = -0.28;
    searchBeam.rotation.x = 0.22;
    batSignalGroup.add(searchBeam);

    // Storm Clouds drifting across sky
    const cloudGeom = new THREE.PlaneGeometry(16, 8);
    const cloudMat = new THREE.MeshBasicMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    disposableGeometries.push(cloudGeom);
    disposableMaterials.push(cloudMat);

    const clouds: THREE.Mesh[] = [];
    const cloudSeeds = [
      { x: -10, y: 11, z: -24, s: 1.4 },
      { x: 4, y: 12.2, z: -20, s: 1.25 },
      { x: 14, y: 9.8, z: -26, s: 1.55 },
      { x: -2, y: 8.6, z: -28, s: 1.35 },
    ];
    for (const c of cloudSeeds) {
      const m = new THREE.Mesh(cloudGeom, cloudMat);
      m.position.set(c.x, c.y, c.z);
      m.scale.setScalar(c.s);
      scene.add(m);
      clouds.push(m);
    }

    // =========================================================================
    // 3. ARKHAM-GRADE CARBON-WEAVE 3D BAT-EMBLEM + TACTICAL ORBITAL RETICLES
    // =========================================================================
    const emblemGroup = new THREE.Group();
    emblemGroup.position.set(isMobile ? 0 : 3.0, isMobile ? 3.1 : 2.3, 3.3);
    scene.add(emblemGroup);

    const batGeom = createBatEmblemGeometry(isMobile ? 0.94 : 1.18, 0.16);
    disposableGeometries.push(batGeom);

    const batSolidMat = new THREE.MeshStandardMaterial({
      color: "#151e2c",
      map: carbonTex,
      bumpMap: carbonTex,
      bumpScale: 0.018,
      metalness: 0.94,
      roughness: 0.2,
      emissive: "#052038",
      emissiveIntensity: 0.75,
    });
    const batWireMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    disposableMaterials.push(batSolidMat, batWireMat);

    const batMesh = new THREE.Mesh(batGeom, batSolidMat);
    const batWireMesh = new THREE.Mesh(batGeom, batWireMat);
    batWireMesh.scale.setScalar(1.016);
    emblemGroup.add(batMesh, batWireMesh);

    const outerRingGeom = new THREE.TorusGeometry(
      isMobile ? 2.55 : 3.15,
      0.018,
      10,
      80
    );
    const innerRingGeom = new THREE.TorusGeometry(
      isMobile ? 2.15 : 2.65,
      0.012,
      8,
      64
    );
    const tickRingGeom = new THREE.RingGeometry(
      isMobile ? 2.78 : 3.4,
      isMobile ? 2.84 : 3.47,
      48,
      1,
      0,
      Math.PI * 0.45
    );
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
    });
    const amberRingMat = new THREE.MeshBasicMaterial({
      color: "#ffaa00",
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
    });
    disposableGeometries.push(outerRingGeom, innerRingGeom, tickRingGeom);
    disposableMaterials.push(ringMat, amberRingMat);

    const outerRing = new THREE.Mesh(outerRingGeom, ringMat);
    outerRing.rotation.x = Math.PI * 0.42;
    const innerRing = new THREE.Mesh(innerRingGeom, amberRingMat);
    innerRing.rotation.x = -Math.PI * 0.35;
    innerRing.rotation.y = Math.PI * 0.2;
    const arcBracket1 = new THREE.Mesh(tickRingGeom, ringMat);
    const arcBracket2 = new THREE.Mesh(tickRingGeom, amberRingMat);
    arcBracket2.rotation.z = Math.PI;
    emblemGroup.add(outerRing, innerRing, arcBracket1, arcBracket2);

    // =========================================================================
    // 4. ARKHAM RAIN + DETECTIVE VISION SONAR WAVE
    // =========================================================================
    const rainCount = isMobile ? 420 : 1050;
    const rainPositions = new Float32Array(rainCount * 6);
    const rainSpeeds = new Float32Array(rainCount);

    for (let i = 0; i < rainCount; i++) {
      const rx = (Math.random() - 0.5) * 44;
      const ry = Math.random() * 26 - 4;
      const rz = (Math.random() - 0.5) * 34;
      const len = 0.4 + Math.random() * 0.5;
      const idx = i * 6;
      rainPositions[idx] = rx;
      rainPositions[idx + 1] = ry;
      rainPositions[idx + 2] = rz;
      rainPositions[idx + 3] = rx - 0.09;
      rainPositions[idx + 4] = ry - len;
      rainPositions[idx + 5] = rz;
      rainSpeeds[i] = 15 + Math.random() * 14;
    }

    const rainGeom = new THREE.BufferGeometry();
    rainGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(rainPositions, 3)
    );
    const rainMat = new THREE.LineBasicMaterial({
      color: rainNormalColor.clone(),
      transparent: true,
      opacity: 0.25,
    });
    disposableGeometries.push(rainGeom);
    disposableMaterials.push(rainMat);
    const rainLines = new THREE.LineSegments(rainGeom, rainMat);
    scene.add(rainLines);

    const sonarGeom = new THREE.RingGeometry(0.9, 1.2, 64);
    const sonarMat = new THREE.MeshBasicMaterial({
      color: "#00e5ff",
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposableGeometries.push(sonarGeom);
    disposableMaterials.push(sonarMat);
    const sonarWave = new THREE.Mesh(sonarGeom, sonarMat);
    sonarWave.rotation.x = -Math.PI / 2;
    sonarWave.position.set(0, -1, 0);
    scene.add(sonarWave);

    // Pointer / Touch Parallax
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, spinBoost: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const handlePointerDown = () => {
      pointer.spinBoost = 0.26;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    // Visibility & IntersectionObserver Pause (Zero wasted GPU offscreen)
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
        const mobileNow = w < 768;
        camera.fov = mobileNow ? 58 : 45;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio || 1, mobileNow ? 1.5 : 1.85)
        );
        renderer.setSize(w, h);
        emblemGroup.position.x = mobileNow ? 0 : 3.0;
        emblemGroup.position.y = mobileNow ? 3.2 : 2.3;
      }
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();
    const startTime = lastTime;
    let frameId = 0;
    let detectiveBlend = detectiveRef.current ? 1 : 0;
    let sonarProgress = 0;
    let nextLightningAt = 4.5;
    let lightningIntensity = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!isCanvasVisible || document.hidden) return;

      const elapsed = (now - startTime) / 1000;

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      pointer.spinBoost *= 0.94;

      const targetDet = detectiveRef.current ? 1 : 0;
      detectiveBlend += (targetDet - detectiveBlend) * 0.085;

      fog.color.lerpColors(normalFogColor, detectiveFogColor, detectiveBlend);
      wireBuildingMat.opacity = 0.05 + detectiveBlend * 0.45;
      solidBuildingMat.color.lerpColors(
        buildingBaseColor,
        buildingDetColor,
        detectiveBlend
      );
      solidBuildingMat.emissiveIntensity = 0.55 - detectiveBlend * 0.35;
      batWireMat.opacity = 0.22 + detectiveBlend * 0.65;
      batSolidMat.emissiveIntensity = 0.75 + detectiveBlend * 1.4;
      rainMat.color.lerpColors(rainNormalColor, rainDetColor, detectiveBlend);
      rainMat.opacity = 0.24 + detectiveBlend * 0.24;

      // Update GLSL Volumetric Beam Uniforms
      beamMat.uniforms.uTime.value = elapsed;
      beamMat.uniforms.uColor.value.lerpColors(
        beamGoldColor,
        beamCyanColor,
        detectiveBlend
      );
      signalDiscMat.opacity =
        (0.86 + Math.sin(elapsed * 2.1) * 0.07) * (1 - detectiveBlend * 0.22);

      // Periodic Subtle Gotham Storm Lightning
      if (elapsed > nextLightningAt) {
        lightningIntensity = 2.6;
        nextLightningAt = elapsed + 6 + Math.random() * 8;
      }
      lightningIntensity *= 0.86;
      lightningLight.intensity = lightningIntensity;

      // Drifting Storm Clouds
      clouds.forEach((c, idx) => {
        c.position.x += dt * (0.28 + idx * 0.08);
        if (c.position.x > 22) c.position.x = -22;
      });

      // Sonar Pulse Wave
      if (pulseTriggerRef.current > 0) {
        sonarProgress = 0.01;
        pulseTriggerRef.current = 0;
      }
      if (sonarProgress > 0 && sonarProgress < 1) {
        sonarProgress += dt * 1.2;
        const scale = 1 + sonarProgress * 44;
        sonarWave.scale.set(scale, scale, 1);
        sonarMat.opacity = Math.sin(sonarProgress * Math.PI) * 0.88;
      } else {
        sonarProgress = 0;
        sonarMat.opacity = 0;
      }

      // Camera Parallax
      const baseZ = window.innerWidth < 768 ? 22 : 16.5;
      camera.position.x = pointer.x * 1.45 + Math.sin(elapsed * 0.25) * 0.35;
      camera.position.y = 4.4 + pointer.y * 0.75 + Math.cos(elapsed * 0.3) * 0.2;
      camera.position.z = baseZ;
      camera.lookAt(0, 2.0, -2);

      // Classic Arkham Kinetic Bat-Emblem Animation
      emblemGroup.rotation.y += dt * (0.62 + pointer.spinBoost * 11);
      emblemGroup.rotation.z =
        Math.sin(elapsed * 1.15) * 0.08 + pointer.x * 0.18;
      emblemGroup.position.y += Math.sin(elapsed * 1.6) * 0.0035;

      outerRing.rotation.z += dt * 0.55;
      innerRing.rotation.z -= dt * 0.88;
      arcBracket1.rotation.z -= dt * 0.35;
      arcBracket2.rotation.z += dt * 0.42;
      ringMat.opacity = 0.35 + detectiveBlend * 0.45;

      wayneBeaconMat.opacity = Math.sin(elapsed * 3.8) > 0 ? 1 : 0.2;

      batSignalGroup.position.x = 5.4 + Math.sin(elapsed * 0.32) * 0.7;
      batSignalGroup.position.y = 8.8 + Math.cos(elapsed * 0.44) * 0.32;

      // Rain Loop
      const posArr = rainGeom.attributes.position.array as Float32Array;
      for (let i = 0; i < rainCount; i++) {
        const idx = i * 6;
        const speed = rainSpeeds[i] * dt;
        posArr[idx + 1] -= speed;
        posArr[idx + 4] -= speed;
        posArr[idx] -= speed * 0.12;
        posArr[idx + 3] -= speed * 0.12;

        if (posArr[idx + 4] < -6) {
          const rx = (Math.random() - 0.5) * 44;
          const ry = 20 + Math.random() * 5;
          const len = 0.42 + Math.random() * 0.48;
          posArr[idx] = rx;
          posArr[idx + 1] = ry;
          posArr[idx + 3] = rx - 0.09;
          posArr[idx + 4] = ry - len;
        }
      }
      rainGeom.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      visObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="absolute inset-0 bg-gradient-to-b from-[#061121] via-[#04070d] to-[#04070d] arkham-grid-bg opacity-90" />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
