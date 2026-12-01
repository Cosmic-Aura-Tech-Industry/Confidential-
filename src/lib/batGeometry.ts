import * as THREE from "three";

/**
 * Builds a precision Arkham-Knight inspired Bat silhouette THREE.Shape
 * centered at (0, 0) within roughly [-2.6, 2.6] x [-1.2, 1.2].
 */
export function createBatEmblemShape(scale = 1): THREE.Shape {
  const s = scale;
  const shape = new THREE.Shape();

  shape.moveTo(0, 0.42 * s);
  shape.lineTo(0.11 * s, 0.42 * s);
  shape.lineTo(0.18 * s, 0.82 * s);
  shape.lineTo(0.28 * s, 0.48 * s);
  shape.bezierCurveTo(
    0.58 * s,
    0.52 * s,
    1.15 * s,
    0.96 * s,
    2.45 * s,
    0.72 * s
  );
  shape.bezierCurveTo(
    2.02 * s,
    0.26 * s,
    1.78 * s,
    -0.02 * s,
    1.95 * s,
    -0.36 * s
  );
  shape.bezierCurveTo(
    1.45 * s,
    -0.18 * s,
    1.15 * s,
    -0.35 * s,
    1.05 * s,
    -0.62 * s
  );
  shape.bezierCurveTo(
    0.68 * s,
    -0.38 * s,
    0.34 * s,
    -0.52 * s,
    0.0 * s,
    -1.08 * s
  );
  shape.bezierCurveTo(
    -0.34 * s,
    -0.52 * s,
    -0.68 * s,
    -0.38 * s,
    -1.05 * s,
    -0.62 * s
  );
  shape.bezierCurveTo(
    -1.15 * s,
    -0.35 * s,
    -1.45 * s,
    -0.18 * s,
    -1.95 * s,
    -0.36 * s
  );
  shape.bezierCurveTo(
    -1.78 * s,
    -0.02 * s,
    -2.02 * s,
    0.26 * s,
    -2.45 * s,
    0.72 * s
  );
  shape.bezierCurveTo(
    -1.15 * s,
    0.96 * s,
    -0.58 * s,
    0.52 * s,
    -0.28 * s,
    0.48 * s
  );
  shape.lineTo(-0.18 * s, 0.82 * s);
  shape.lineTo(-0.11 * s, 0.42 * s);
  shape.closePath();

  return shape;
}

export function createBatEmblemGeometry(
  scale = 1,
  depth = 0.14
): THREE.ExtrudeGeometry {
  const shape = createBatEmblemShape(scale);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.048 * scale,
    bevelSize: 0.036 * scale,
    bevelSegments: 4,
    curveSegments: 28,
  });
  geom.center();
  return geom;
}

/**
 * Generates an offscreen glowing Bat-Signal disc texture with subtle ring lens grain.
 */
export function createBatSignalTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;

    const outerGrad = ctx.createRadialGradient(cx, cy, 45, cx, cy, 248);
    outerGrad.addColorStop(0, "rgba(255, 232, 160, 0.98)");
    outerGrad.addColorStop(0.55, "rgba(245, 197, 66, 0.84)");
    outerGrad.addColorStop(0.72, "rgba(245, 197, 66, 0.22)");
    outerGrad.addColorStop(1, "rgba(245, 197, 66, 0)");

    ctx.fillStyle = outerGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 248, 0, Math.PI * 2);
    ctx.fill();

    // Inner bright searchlight circle + subtle lens rim
    ctx.fillStyle = "rgba(255, 238, 178, 0.94)";
    ctx.beginPath();
    ctx.arc(cx, cy, 166, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 210, 90, 0.45)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 174, 0, Math.PI * 2);
    ctx.stroke();

    // Bat silhouette
    ctx.save();
    ctx.translate(cx, cy + 6);
    ctx.scale(56, -56);

    ctx.fillStyle = "#060910";
    ctx.beginPath();
    ctx.moveTo(0, 0.42);
    ctx.lineTo(0.11, 0.42);
    ctx.lineTo(0.18, 0.82);
    ctx.lineTo(0.28, 0.48);
    ctx.bezierCurveTo(0.58, 0.52, 1.15, 0.96, 2.45, 0.72);
    ctx.bezierCurveTo(2.02, 0.26, 1.78, -0.02, 1.95, -0.36);
    ctx.bezierCurveTo(1.45, -0.18, 1.15, -0.35, 1.05, -0.62);
    ctx.bezierCurveTo(0.68, -0.38, 0.34, -0.52, 0.0, -1.08);
    ctx.bezierCurveTo(-0.34, -0.52, -0.68, -0.38, -1.05, -0.62);
    ctx.bezierCurveTo(-1.15, -0.35, -1.45, -0.18, -1.95, -0.36);
    ctx.bezierCurveTo(-1.78, -0.02, -2.02, 0.26, -2.45, 0.72);
    ctx.bezierCurveTo(-1.15, 0.96, -0.58, 0.52, -0.28, 0.48);
    ctx.lineTo(-0.18, 0.82);
    ctx.lineTo(-0.11, 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Procedural Art-Deco Gotham skyscraper window-grid texture for instanced towers.
 */
export function createGothamFacadeTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#060b13";
    ctx.fillRect(0, 0, w, h);

    // Subtle Art-Deco vertical stone/steel ribs
    ctx.fillStyle = "#0c1524";
    for (let x = 0; x < w; x += 32) {
      ctx.fillRect(x, 0, 5, h);
    }

    // Lit & dark skyscraper window panes
    const cols = 16;
    const rows = 48;
    const cellW = w / cols;
    const cellH = h / rows;

    for (let r = 1; r < rows - 1; r++) {
      // Occasional dark mechanical floor band
      if (r % 12 === 0) continue;
      for (let c = 1; c < cols - 1; c++) {
        if (c % 2 === 0) continue;
        const rnd = Math.sin(r * 12.9898 + c * 78.233) * 43758.5453;
        const frac = rnd - Math.floor(rnd);
        if (frac > 0.62) {
          const isCyan = frac > 0.88;
          const alpha = 0.25 + (frac - 0.62) * 1.6;
          ctx.fillStyle = isCyan
            ? `rgba(0, 229, 255, ${Math.min(alpha, 0.85)})`
            : `rgba(255, 186, 82, ${Math.min(alpha, 0.78)})`;
          ctx.fillRect(
            c * cellW + 2,
            r * cellH + 2,
            cellW - 4,
            cellH - 4
          );
        }
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural carbon-kevlar weave bump/color texture for Batsuit & Batarang surfaces.
 */
export function createCarbonWeaveTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#101722";
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 8) {
      for (let x = 0; x < size; x += 8) {
        ctx.fillStyle = (x + y) % 16 === 0 ? "#1b2738" : "#0b111a";
        ctx.fillRect(x, y, 7, 3);
        ctx.fillStyle = (x + y) % 16 === 0 ? "#0d141f" : "#182334";
        ctx.fillRect(x, y + 4, 3, 4);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Soft radial cloud puff texture for atmospheric Gotham storm layers.
 */
export function createStormCloudTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const puffs = [
      { x: 128, y: 128, r: 118, a: 0.34 },
      { x: 88, y: 118, r: 82, a: 0.24 },
      { x: 168, y: 134, r: 86, a: 0.24 },
      { x: 126, y: 92, r: 74, a: 0.22 },
    ];
    for (const p of puffs) {
      const grad = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, p.r);
      grad.addColorStop(0, `rgba(110, 155, 205, ${p.a})`);
      grad.addColorStop(0.55, `rgba(38, 62, 95, ${p.a * 0.45})`);
      grad.addColorStop(1, "rgba(8, 14, 24, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Custom GLSL volumetric searchlight cone shader with soft Fresnel & vertical fade.
 */
export function createVolumetricBeamMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color("#f5c542") },
      uTime: { value: 0 },
      uOpacity: { value: 0.22 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float fresnel = pow(abs(dot(vNormalView, viewDir)), 1.75);
        float heightFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
        float shimmer = 0.88 + 0.12 * sin(vUv.y * 16.0 - uTime * 2.2);
        float alpha = fresnel * heightFade * uOpacity * shimmer;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });
}

/**
 * Custom GLSL Hologram Fresnel + Scanline shader for 3D Forensic Evidence overlays.
 */
export function createHologramScanMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color("#00e5ff") },
      uTime: { value: 0 },
      uDetective: { value: 0 },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vec4 mvPos = viewMatrix * worldPos;
        vViewDir = normalize(-mvPos.xyz);
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uDetective;
      varying vec3 vWorldPos;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        float rim = 1.0 - abs(dot(normalize(vNormalView), normalize(vViewDir)));
        rim = pow(clamp(rim, 0.0, 1.0), 2.2);
        float scan = 0.5 + 0.5 * sin(vWorldPos.y * 28.0 - uTime * 4.5);
        float sweepBand = smoothstep(0.18, 0.0, abs(vWorldPos.y - sin(uTime * 1.7) * 1.25));
        float baseAlpha = mix(0.12, 0.45, uDetective);
        float alpha = (rim * 0.75 + scan * 0.14 + sweepBand * 0.55) * (0.38 + baseAlpha);
        gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.92));
      }
    `,
  });
}
