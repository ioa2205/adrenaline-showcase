"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { AtelierFormatId, AtelierRecipe } from "@/data/catalog";

interface CakeSculpture3DProps {
  recipe: AtelierRecipe;
  formatId: AtelierFormatId;
  showCutaway: boolean;
  hasZephyr: boolean;
  hasBabka: boolean;
  hasPinkBox: boolean;
  resetSignal?: number;
}

interface ProceduralTextures {
  crumb: THREE.CanvasTexture;
  marble: THREE.CanvasTexture;
  puff: THREE.CanvasTexture;
  babka: THREE.CanvasTexture;
  shadow: THREE.CanvasTexture;
  dispose: () => void;
}

function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x1f1210);

  const panelGeo = new THREE.PlaneGeometry(10, 10);

  const warmKey = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0xfff3e8, side: THREE.DoubleSide })
  );
  warmKey.position.set(5, 6, 4);
  warmKey.lookAt(0, 0, 0);

  const blushRim = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0xf6c4d6, side: THREE.DoubleSide })
  );
  blushRim.position.set(-6, 3, -3);
  blushRim.lookAt(0, 0, 0);

  const topSoft = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  topSoft.position.set(0, 8, 1);
  topSoft.lookAt(0, 0, 0);

  envScene.add(warmKey, blushRim, topSoft);
  const target = pmrem.fromScene(envScene, 0.04);

  panelGeo.dispose();
  (warmKey.material as THREE.Material).dispose();
  (blushRim.material as THREE.Material).dispose();
  (topSoft.material as THREE.Material).dispose();
  pmrem.dispose();

  return target.texture;
}

function createProceduralTextures(): ProceduralTextures {
  // 1. Porous baked sponge crumb map
  const crumbCanvas = document.createElement("canvas");
  crumbCanvas.width = 128;
  crumbCanvas.height = 128;
  const cCtx = crumbCanvas.getContext("2d");
  if (cCtx) {
    cCtx.fillStyle = "#e8e8e8";
    cCtx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 420; i++) {
      const x = (i * 73) % 128;
      const y = (i * 137) % 128;
      const r = 0.8 + (i % 3) * 0.6;
      cCtx.fillStyle = i % 3 === 0 ? "rgba(0,0,0,0.16)" : "rgba(255,255,255,0.22)";
      cCtx.beginPath();
      cCtx.arc(x, y, r, 0, Math.PI * 2);
      cCtx.fill();
    }
  }
  const crumb = new THREE.CanvasTexture(crumbCanvas);
  crumb.wrapS = THREE.RepeatWrapping;
  crumb.wrapT = THREE.RepeatWrapping;
  crumb.repeat.set(3, 1);

  // 2. Vanilla & cocoa marble swirl cross-section
  const marbleCanvas = document.createElement("canvas");
  marbleCanvas.width = 256;
  marbleCanvas.height = 128;
  const mCtx = marbleCanvas.getContext("2d");
  if (mCtx) {
    mCtx.fillStyle = "#efe0cc";
    mCtx.fillRect(0, 0, 256, 128);
    mCtx.strokeStyle = "#4d271d";
    mCtx.lineWidth = 14;
    for (let k = -2; k < 6; k++) {
      mCtx.beginPath();
      for (let x = 0; x <= 256; x += 8) {
        const y = 32 + k * 24 + Math.sin(x * 0.05 + k) * 14;
        if (x === 0) mCtx.moveTo(x, y);
        else mCtx.lineTo(x, y);
      }
      mCtx.stroke();
    }
  }
  const marble = new THREE.CanvasTexture(marbleCanvas);
  marble.wrapS = THREE.RepeatWrapping;
  marble.wrapT = THREE.RepeatWrapping;
  marble.colorSpace = THREE.SRGBColorSpace;

  // 3. Flaky laminated puff pastry texture for Napoleon
  const puffCanvas = document.createElement("canvas");
  puffCanvas.width = 128;
  puffCanvas.height = 128;
  const pCtx = puffCanvas.getContext("2d");
  if (pCtx) {
    pCtx.fillStyle = "#e7be84";
    pCtx.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 6) {
      pCtx.fillStyle = y % 12 === 0 ? "rgba(120,66,22,0.25)" : "rgba(255,244,224,0.35)";
      pCtx.fillRect(0, y, 128, 2);
    }
  }
  const puff = new THREE.CanvasTexture(puffCanvas);
  puff.wrapS = THREE.RepeatWrapping;
  puff.wrapT = THREE.RepeatWrapping;
  puff.colorSpace = THREE.SRGBColorSpace;

  // 4. Braided brioche & dark poppy-seed swirl for Babka
  const babkaCanvas = document.createElement("canvas");
  babkaCanvas.width = 128;
  babkaCanvas.height = 128;
  const bCtx = babkaCanvas.getContext("2d");
  if (bCtx) {
    bCtx.fillStyle = "#cf9658";
    bCtx.fillRect(0, 0, 128, 128);
    bCtx.strokeStyle = "#261614";
    bCtx.lineWidth = 8;
    for (let i = -3; i < 8; i++) {
      bCtx.beginPath();
      bCtx.moveTo(0, i * 24);
      bCtx.lineTo(128, i * 24 + 42);
      bCtx.stroke();
    }
  }
  const babka = new THREE.CanvasTexture(babkaCanvas);
  babka.wrapS = THREE.RepeatWrapping;
  babka.wrapT = THREE.RepeatWrapping;
  babka.colorSpace = THREE.SRGBColorSpace;

  // 5. Soft contact shadow disc on plate
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sCtx = shadowCanvas.getContext("2d");
  if (sCtx) {
    const grad = sCtx.createRadialGradient(64, 64, 12, 64, 64, 62);
    grad.addColorStop(0, "rgba(24, 10, 8, 0.58)");
    grad.addColorStop(0.55, "rgba(24, 10, 8, 0.26)");
    grad.addColorStop(1, "rgba(24, 10, 8, 0)");
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 128, 128);
  }
  const shadow = new THREE.CanvasTexture(shadowCanvas);

  return {
    crumb,
    marble,
    puff,
    babka,
    shadow,
    dispose: () => {
      crumb.dispose();
      marble.dispose();
      puff.dispose();
      babka.dispose();
      shadow.dispose();
    },
  };
}

function buildFlutedRosetteGeometry(
  radius: number,
  height: number,
  flutes = 10
): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = radius * (1 - t * 0.88) * (1 + Math.sin(t * Math.PI) * 0.14);
    const y = t * height;
    pts.push(new THREE.Vector2(Math.max(0.004, r), y));
  }
  const geo = new THREE.LatheGeometry(pts, 30);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const len = Math.hypot(x, z);
    if (len > 0.01) {
      const ang = Math.atan2(z, x) + (y / Math.max(0.01, height)) * 1.4;
      const fluteFactor = 1 + 0.16 * Math.sin(ang * flutes);
      pos.setX(i, x * fluteFactor);
      pos.setZ(i, z * fluteFactor);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function buildWavyDripSkirt(
  radius: number,
  skirtHeight: number,
  thetaStart: number,
  thetaLength: number
): THREE.BufferGeometry {
  const segs = 64;
  const geo = new THREE.CylinderGeometry(
    radius,
    radius * 1.004,
    skirtHeight,
    segs,
    12,
    true,
    thetaStart,
    thetaLength
  );
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const normY = (y + skirtHeight / 2) / skirtHeight; // 0 bottom, 1 top
    const theta = Math.atan2(x, z);
    if (normY < 0.88) {
      const wave =
        0.5 +
        0.28 * Math.sin(theta * 9) +
        0.16 * Math.cos(theta * 15 + 1.2) +
        0.12 * Math.sin(theta * 5);
      const dropMask = Math.pow(1 - normY, 1.35);
      const pullUp = (1 - wave) * skirtHeight * 0.62 * dropMask;
      const bulge = 1 + 0.014 * wave * dropMask;
      pos.setY(i, y + pullUp);
      pos.setX(i, x * bulge);
      pos.setZ(i, z * bulge);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function buildSectorExtrudeGeometry(
  radius: number,
  height: number,
  angleSpan: number
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(radius, 0);
  shape.absarc(0, 0, radius, 0, angleSpan, false);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    curveSegments: 24,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

export function CakeSculpture3D({
  recipe,
  formatId,
  showCutaway,
  hasZephyr,
  hasBabka,
  hasPinkBox,
  resetSignal = 0,
}: CakeSculpture3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    recipe,
    formatId,
    showCutaway,
    hasZephyr,
    hasBabka,
    hasPinkBox,
  });
  const resetApiRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stateRef.current = {
      recipe,
      formatId,
      showCutaway,
      hasZephyr,
      hasBabka,
      hasPinkBox,
    };
  }, [recipe, formatId, showCutaway, hasZephyr, hasBabka, hasPinkBox]);

  useEffect(() => {
    if (resetSignal > 0) {
      resetApiRef.current?.();
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const initW = container.clientWidth || 460;
    const initH = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.domElement.className = "block h-full w-full touch-pan-y";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = createStudioEnvironment(renderer);
    scene.environment = envTex;

    const textures = createProceduralTextures();

    const camera = new THREE.PerspectiveCamera(
      34,
      initW / Math.max(1, initH),
      0.1,
      45
    );
    camera.position.set(0, 2.35, 5.1);
    camera.lookAt(0, 0.25, 0);

    // Rich sunlit patisserie light rig
    const ambient = new THREE.AmbientLight(0xfff4ed, 0.72);
    const keyLight = new THREE.DirectionalLight(0xfff1e4, 2.15);
    keyLight.position.set(4, 6.2, 4.5);
    const fillLight = new THREE.DirectionalLight(0xe5efff, 0.65);
    fillLight.position.set(-4.5, 2.6, 3.2);
    const roseRim = new THREE.PointLight(0xe87ea1, 8, 12);
    roseRim.position.set(-2.6, 2.4, -2.8);
    const warmBounce = new THREE.PointLight(0xffdecb, 2.6, 9);
    warmBounce.position.set(1.5, -0.9, 2.4);
    scene.add(ambient, keyLight, fillLight, roseRim, warmBounce);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Sculpted Fluted Porcelain Pedestal Stand via LatheGeometry
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#FBF7F4"),
      roughness: 0.14,
      metalness: 0.02,
      clearcoat: 0.92,
      clearcoatRoughness: 0.12,
    });
    const standBlushRimMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#E87EA1"),
      roughness: 0.22,
      clearcoat: 0.8,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D9B178"),
      roughness: 0.24,
      metalness: 0.75,
    });

    const standProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.98),
      new THREE.Vector2(0.86, -0.98),
      new THREE.Vector2(0.88, -0.92),
      new THREE.Vector2(0.55, -0.84),
      new THREE.Vector2(0.24, -0.68),
      new THREE.Vector2(0.19, -0.48),
      new THREE.Vector2(0.32, -0.37),
      new THREE.Vector2(1.56, -0.35),
      new THREE.Vector2(1.64, -0.29),
      new THREE.Vector2(1.62, -0.26),
      new THREE.Vector2(1.48, -0.3),
      new THREE.Vector2(0.0, -0.3),
    ];
    const standGeom = new THREE.LatheGeometry(standProfile, 64);
    const standMesh = new THREE.Mesh(standGeom, porcelainMat);

    const rimLineGeom = new THREE.TorusGeometry(1.615, 0.015, 10, 64);
    const rimLineMesh = new THREE.Mesh(rimLineGeom, standBlushRimMat);
    rimLineMesh.rotation.x = Math.PI / 2;
    rimLineMesh.position.y = -0.27;

    // Soft ambient dust motes around the pedestal
    const dustGroup = new THREE.Group();
    const dustGeo = new THREE.SphereGeometry(0.02, 8, 8);
    const dustMat = new THREE.MeshBasicMaterial({
      color: 0xf6c4d6,
      transparent: true,
      opacity: 0.55,
    });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const r = 1.45 + (i % 3) * 0.22;
      const mote = new THREE.Mesh(dustGeo, dustMat);
      mote.position.set(
        Math.cos(a) * r,
        0.1 + ((i % 4) - 1.5) * 0.28,
        Math.sin(a) * r
      );
      dustGroup.add(mote);
    }

    rootGroup.add(standMesh, rimLineMesh);
    scene.add(dustGroup);

    const cakeGroup = new THREE.Group();
    cakeGroup.position.y = -0.3;
    rootGroup.add(cakeGroup);

    const persistentGeoms: THREE.BufferGeometry[] = [
      standGeom,
      rimLineGeom,
      dustGeo,
    ];
    const persistentMats: THREE.Material[] = [
      porcelainMat,
      standBlushRimMat,
      goldMat,
      dustMat,
    ];

    let dynGeoms: THREE.BufferGeometry[] = [];
    let dynMats: THREE.Material[] = [];

    const clearDynamicCake = () => {
      while (cakeGroup.children.length > 0) {
        cakeGroup.remove(cakeGroup.children[0]);
      }
      dynGeoms.forEach((g) => g.dispose());
      dynMats.forEach((m) => m.dispose());
      dynGeoms = [];
      dynMats = [];
    };

    const addShadowDisc = (
      parent: THREE.Group,
      r: number,
      x: number,
      z: number,
      opacity = 0.9
    ) => {
      const sGeo = new THREE.CircleGeometry(r, 32);
      sGeo.rotateX(-Math.PI / 2);
      const sMat = new THREE.MeshBasicMaterial({
        map: textures.shadow,
        transparent: true,
        opacity,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(sGeo, sMat);
      mesh.position.set(x, 0.004, z);
      parent.add(mesh);
      dynGeoms.push(sGeo);
      dynMats.push(sMat);
    };

    const buildCake = () => {
      clearDynamicCake();
      const {
        recipe: curRecipe,
        formatId: curFormat,
        showCutaway: cutOpen,
        hasZephyr: showZephyr,
        hasBabka: showBabka,
        hasPinkBox: showPinkBox,
      } = stateRef.current;

      const isNapoleon = curRecipe.toppingStyle === "flaky";
      const isMarble = curRecipe.toppingStyle === "swirl";
      const isSacher = curRecipe.toppingStyle === "mirror";
      const isBirdsMilk = curRecipe.toppingStyle === "clouds";
      const isMeringue = curRecipe.toppingStyle === "meringue";

      const spongeMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(isMarble ? "#ffffff" : curRecipe.spongeHex),
        map: isMarble
          ? textures.marble
          : isNapoleon
            ? textures.puff
            : textures.crumb,
        roughness: isNapoleon ? 0.58 : 0.78,
        metalness: 0.02,
        side: THREE.DoubleSide,
      });

      const creamMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(curRecipe.creamHex),
        roughness: isSacher ? 0.18 : 0.34,
        metalness: 0.02,
        clearcoat: isSacher ? 0.65 : 0.15,
        side: THREE.DoubleSide,
      });

      const glazeMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(curRecipe.glazeHex),
        roughness: isSacher ? 0.08 : isMeringue ? 0.42 : 0.16,
        metalness: 0.04,
        clearcoat: isSacher ? 1.0 : isNapoleon || isMeringue ? 0.15 : 0.88,
        clearcoatRoughness: 0.12,
        side: THREE.DoubleSide,
      });

      const berryMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#7B172C"),
        roughness: 0.22,
        clearcoat: 0.7,
        clearcoatRoughness: 0.18,
      });

      const mintMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#2D6A43"),
        roughness: 0.45,
        side: THREE.DoubleSide,
      });

      const zephyrMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#F6DFE4"),
        roughness: 0.52,
        sheen: 0.6,
        sheenColor: new THREE.Color("#FFFFFF"),
      });

      const ribbonMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#E87EA1"),
        roughness: 0.28,
        sheen: 0.85,
        sheenColor: new THREE.Color("#FBF7F4"),
      });

      dynMats.push(
        spongeMat,
        creamMat,
        glazeMat,
        berryMat,
        mintMat,
        zephyrMat,
        ribbonMat
      );

      // Shared micro geometries
      const drupeGeo = new THREE.SphereGeometry(0.036, 10, 10);
      const mintShape = new THREE.Shape();
      mintShape.moveTo(0, 0);
      mintShape.quadraticCurveTo(0.06, 0.06, 0, 0.14);
      mintShape.quadraticCurveTo(-0.06, 0.06, 0, 0);
      const mintGeo = new THREE.ShapeGeometry(mintShape, 8);
      const rosetteGeo = buildFlutedRosetteGeometry(0.11, 0.14, 10);
      const smallRosetteGeo = buildFlutedRosetteGeometry(0.075, 0.095, 10);
      dynGeoms.push(drupeGeo, mintGeo, rosetteGeo, smallRosetteGeo);

      const addRaspberry = (parent: THREE.Group, x: number, y: number, z: number, scale = 1) => {
        const bGroup = new THREE.Group();
        const offsets: [number, number, number][] = [
          [0, 0.055, 0],
          [0.032, 0.025, 0.02],
          [-0.032, 0.025, 0.02],
          [0.02, 0.025, -0.032],
          [-0.02, 0.025, -0.032],
          [0, 0.01, 0.035],
          [0, 0.01, -0.035],
        ];
        offsets.forEach(([ox, oy, oz]) => {
          const dMesh = new THREE.Mesh(drupeGeo, berryMat);
          dMesh.position.set(ox, oy, oz);
          bGroup.add(dMesh);
        });
        bGroup.position.set(x, y, z);
        bGroup.scale.setScalar(scale);
        parent.add(bGroup);
      };

      const addMintLeaf = (
        parent: THREE.Group,
        x: number,
        y: number,
        z: number,
        rotY: number,
        scale = 1
      ) => {
        const leaf = new THREE.Mesh(mintGeo, mintMat);
        leaf.position.set(x, y, z);
        leaf.rotation.order = "YXZ";
        leaf.rotation.y = rotY;
        leaf.rotation.x = -0.85;
        leaf.scale.setScalar(scale);
        parent.add(leaf);
      };

      // Helper to add layered cylindrical tier (supports full 360 or sealed cutaway!)
      const addRoundTier = (
        radius: number,
        baseY: number,
        thetaStart: number,
        thetaLength: number,
        scaleFactor: number
      ): number => {
        const isPartial = thetaLength < Math.PI * 1.98;
        let y = baseY;

        type LayerBand = { height: number; mat: THREE.Material; rMul: number };
        const bands: LayerBand[] = [];

        if (isNapoleon) {
          for (let i = 0; i < 6; i++) {
            bands.push({ height: 0.045 * scaleFactor, mat: spongeMat, rMul: 1 });
            if (i < 5) {
              bands.push({ height: 0.055 * scaleFactor, mat: creamMat, rMul: 1.008 });
            }
          }
          bands.push({ height: 0.032 * scaleFactor, mat: glazeMat, rMul: 1.005 });
        } else if (isBirdsMilk) {
          bands.push({ height: 0.14 * scaleFactor, mat: spongeMat, rMul: 1 });
          bands.push({ height: 0.42 * scaleFactor, mat: creamMat, rMul: 1.004 });
          bands.push({ height: 0.07 * scaleFactor, mat: glazeMat, rMul: 1.02 });
        } else if (isMeringue) {
          bands.push({ height: 0.15 * scaleFactor, mat: glazeMat, rMul: 1.01 });
          bands.push({ height: 0.16 * scaleFactor, mat: creamMat, rMul: 1.025 });
          bands.push({ height: 0.15 * scaleFactor, mat: glazeMat, rMul: 1.01 });
          bands.push({ height: 0.12 * scaleFactor, mat: creamMat, rMul: 1.01 });
        } else if (isSacher) {
          bands.push({ height: 0.24 * scaleFactor, mat: spongeMat, rMul: 1 });
          bands.push({ height: 0.045 * scaleFactor, mat: creamMat, rMul: 1.005 }); // apricot jam ribbon
          bands.push({ height: 0.24 * scaleFactor, mat: spongeMat, rMul: 1 });
          bands.push({ height: 0.065 * scaleFactor, mat: glazeMat, rMul: 1.022 });
        } else {
          // D-Cake & Marble
          for (let i = 0; i < 3; i++) {
            bands.push({ height: 0.15 * scaleFactor, mat: spongeMat, rMul: 1 });
            if (i < 2) {
              bands.push({ height: 0.075 * scaleFactor, mat: creamMat, rMul: 1.012 });
            }
          }
          bands.push({ height: 0.075 * scaleFactor, mat: glazeMat, rMul: 1.02 });
        }

        bands.forEach((b) => {
          const r = radius * b.rMul;
          const geom = new THREE.CylinderGeometry(
            r,
            r,
            b.height,
            48,
            1,
            false,
            thetaStart,
            thetaLength
          );
          const mesh = new THREE.Mesh(geom, b.mat);
          mesh.position.y = y + b.height / 2;
          cakeGroup.add(mesh);
          dynGeoms.push(geom);

          if (isPartial) {
            const cutAngles = [thetaStart, thetaStart + thetaLength];
            cutAngles.forEach((ang) => {
              const planeGeo = new THREE.PlaneGeometry(r, b.height);
              const plane = new THREE.Mesh(planeGeo, b.mat);
              plane.position.set(
                0.5 * r * Math.sin(ang),
                y + b.height / 2,
                0.5 * r * Math.cos(ang)
              );
              plane.rotation.y = ang - Math.PI / 2;
              cakeGroup.add(plane);
              dynGeoms.push(planeGeo);
            });
          }
          y += b.height;
        });

        // For Sacher & Bird's Milk, wrap smooth outer chocolate coat on outer surface
        if (isSacher || isBirdsMilk) {
          const coatH = y - baseY;
          const coatR = radius * 1.024;
          const coatGeo = new THREE.CylinderGeometry(
            coatR,
            coatR,
            coatH,
            48,
            1,
            true,
            thetaStart,
            thetaLength
          );
          const coatMesh = new THREE.Mesh(coatGeo, glazeMat);
          coatMesh.position.y = baseY + coatH / 2;
          cakeGroup.add(coatMesh);
          dynGeoms.push(coatGeo);
        }

        // For D-Cake / Marble: poured wavy organic ganache drip skirt around top rim!
        if (!isNapoleon && !isSacher && !isBirdsMilk && !isMeringue) {
          const skirtH = 0.24 * scaleFactor;
          const skirtGeo = buildWavyDripSkirt(
            radius * 1.025,
            skirtH,
            thetaStart,
            thetaLength
          );
          const skirtMesh = new THREE.Mesh(skirtGeo, glazeMat);
          skirtMesh.position.y = y - skirtH / 2 - 0.015;
          cakeGroup.add(skirtMesh);
          dynGeoms.push(skirtGeo);
        }

        // For Meringue: sculpted fluted ivory ridges around the exterior
        if (isMeringue) {
          const fluteCount = 16;
          for (let f = 0; f < fluteCount; f++) {
            const fAngle = thetaStart + ((f + 0.5) / fluteCount) * thetaLength;
            const ribGeo = new THREE.CapsuleGeometry(
              0.052 * scaleFactor,
              0.38 * scaleFactor,
              4,
              10
            );
            const ribMesh = new THREE.Mesh(ribGeo, glazeMat);
            ribMesh.position.set(
              Math.sin(fAngle) * radius * 0.99,
              baseY + (y - baseY) * 0.48,
              Math.cos(fAngle) * radius * 0.99
            );
            cakeGroup.add(ribMesh);
            dynGeoms.push(ribGeo);
          }
        }

        return y;
      };

      // Helper to build a true beveled layered wedge slice!
      const buildSculptedWedge = (
        radius: number,
        angleSpan: number,
        scaleFactor: number
      ): THREE.Group => {
        const wedgeGroup = new THREE.Group();
        let wy = 0;

        type WedgeLayer = { h: number; mat: THREE.Material };
        const layers: WedgeLayer[] = isNapoleon
          ? [
              { h: 0.045, mat: spongeMat },
              { h: 0.055, mat: creamMat },
              { h: 0.045, mat: spongeMat },
              { h: 0.055, mat: creamMat },
              { h: 0.045, mat: spongeMat },
              { h: 0.055, mat: creamMat },
              { h: 0.045, mat: spongeMat },
              { h: 0.032, mat: glazeMat },
            ]
          : isSacher
            ? [
                { h: 0.24, mat: spongeMat },
                { h: 0.045, mat: creamMat },
                { h: 0.24, mat: spongeMat },
                { h: 0.065, mat: glazeMat },
              ]
            : isBirdsMilk
              ? [
                  { h: 0.14, mat: spongeMat },
                  { h: 0.42, mat: creamMat },
                  { h: 0.07, mat: glazeMat },
                ]
              : [
                  { h: 0.15, mat: spongeMat },
                  { h: 0.075, mat: creamMat },
                  { h: 0.15, mat: spongeMat },
                  { h: 0.075, mat: creamMat },
                  { h: 0.15, mat: spongeMat },
                  { h: 0.075, mat: glazeMat },
                ];

        layers.forEach((l) => {
          const lh = l.h * scaleFactor;
          const geo = buildSectorExtrudeGeometry(radius, lh, angleSpan);
          const mesh = new THREE.Mesh(geo, l.mat);
          mesh.position.y = wy;
          wedgeGroup.add(mesh);
          dynGeoms.push(geo);
          wy += lh;
        });

        // Top garnish on the wedge
        const midAng = angleSpan * 0.5;
        const rosette = new THREE.Mesh(
          smallRosetteGeo,
          isMeringue ? glazeMat : creamMat
        );
        rosette.position.set(
          Math.cos(midAng) * radius * 0.64,
          wy,
          -Math.sin(midAng) * radius * 0.64
        );
        rosette.scale.setScalar(scaleFactor);
        wedgeGroup.add(rosette);
        addRaspberry(
          wedgeGroup,
          Math.cos(midAng) * radius * 0.64,
          wy + 0.08 * scaleFactor,
          -Math.sin(midAng) * radius * 0.64,
          0.75 * scaleFactor
        );

        return wedgeGroup;
      };

      // Build requested format!
      if (curFormat === "tasting") {
        // 4 Sculpted Triangular Tasting Wedges arranged on the porcelain platter!
        addShadowDisc(cakeGroup, 1.32, 0, 0, 0.72);
        const sliceCount = 4;
        for (let s = 0; s < sliceCount; s++) {
          const wedge = buildSculptedWedge(0.86, 0.76, 0.82);
          const baseAngle = (s / sliceCount) * Math.PI * 2 + 0.35;
          const offsetOut = 0.22;
          wedge.rotation.y = baseAngle;
          wedge.position.set(
            Math.cos(baseAngle + 0.38) * offsetOut,
            0,
            -Math.sin(baseAngle + 0.38) * offsetOut
          );
          cakeGroup.add(wedge);
        }
      } else if (curFormat === "celebration") {
        // Grand 2-Tier Celebration Centerpiece!
        addShadowDisc(cakeGroup, 1.24, 0, 0, 0.92);
        const tier1TopY = addRoundTier(1.06, 0, 0, Math.PI * 2, 0.96);

        // Ring of 24 piped cream pearls around tier seam
        const pearlCount = 24;
        const pearlGeo = new THREE.SphereGeometry(0.044, 12, 12);
        dynGeoms.push(pearlGeo);
        for (let p = 0; p < pearlCount; p++) {
          const ang = (p / pearlCount) * Math.PI * 2;
          const pearl = new THREE.Mesh(pearlGeo, creamMat);
          pearl.position.set(
            Math.sin(ang) * 0.72,
            tier1TopY + 0.025,
            Math.cos(ang) * 0.72
          );
          cakeGroup.add(pearl);
        }

        const tier2TopY = addRoundTier(0.68, tier1TopY, 0, Math.PI * 2, 0.82);

        // Rich crown of fluted rosettes, berries, mint & blush-gold topper arch
        const topPuffs = 8;
        for (let i = 0; i < topPuffs; i++) {
          const a = (i / topPuffs) * Math.PI * 2;
          const r = 0.44;
          const px = Math.sin(a) * r;
          const pz = Math.cos(a) * r;
          const ros = new THREE.Mesh(
            smallRosetteGeo,
            i % 2 === 0 ? creamMat : zephyrMat
          );
          ros.position.set(px, tier2TopY, pz);
          cakeGroup.add(ros);
          if (i % 2 === 0) {
            addRaspberry(cakeGroup, px, tier2TopY + 0.08, pz, 0.8);
          } else {
            addMintLeaf(cakeGroup, px * 0.85, tier2TopY + 0.07, pz * 0.85, a, 0.85);
          }
        }

        // Minimalist gold atelier arch cake topper
        const archGeo = new THREE.TorusGeometry(0.32, 0.015, 10, 36, Math.PI);
        const arch = new THREE.Mesh(archGeo, goldMat);
        arch.position.set(0, tier2TopY + 0.02, 0);
        cakeGroup.add(arch);
        dynGeoms.push(archGeo);
      } else {
        // Classic Whole Cake (supports Cutaway wedge pulled forward or clean 360 round!)
        const scale = 0.96;
        const r = 0.98 * scale;
        const cutGap = 0.92; // ~52 deg wedge
        const startAng = cutOpen ? 0.85 : 0;
        const spanAng = cutOpen ? Math.PI * 2 - cutGap : Math.PI * 2;

        addShadowDisc(cakeGroup, 1.15, 0, 0, 0.88);
        const topY = addRoundTier(r, 0, startAng, spanAng, scale);

        // Garnish crown on the cake top (avoiding cutaway gap when open)
        const garnishCount = cutOpen ? 6 : 8;
        for (let i = 0; i < garnishCount; i++) {
          const frac = (i + 0.5) / garnishCount;
          const a = startAng + frac * spanAng;
          const gr = r * 0.66;
          const gx = Math.sin(a) * gr;
          const gz = Math.cos(a) * gr;

          const ros = new THREE.Mesh(
            rosetteGeo,
            isMeringue ? glazeMat : creamMat
          );
          ros.position.set(gx, topY, gz);
          ros.scale.setScalar(0.82);
          cakeGroup.add(ros);

          if (i % 2 === 0) {
            addRaspberry(cakeGroup, gx, topY + 0.1, gz, 0.86);
            addMintLeaf(cakeGroup, gx * 0.88, topY + 0.07, gz * 0.88, a, 0.8);
          }
        }

        // Center garnish detail (gold seal for Sachertorte, hand-rolled truffles + curl for D-Cake/Marble)
        if (isSacher) {
          const sealGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.02, 24);
          const seal = new THREE.Mesh(sealGeo, goldMat);
          seal.position.set(-0.08, topY + 0.01, -0.08);
          cakeGroup.add(seal);
          dynGeoms.push(sealGeo);
        } else if (!isNapoleon) {
          const truffleGeo = new THREE.SphereGeometry(0.085, 16, 16);
          const t1 = new THREE.Mesh(truffleGeo, glazeMat);
          t1.position.set(-0.1, topY + 0.075, -0.08);
          const t2 = new THREE.Mesh(truffleGeo, ribbonMat);
          t2.scale.setScalar(0.82);
          t2.position.set(0.04, topY + 0.062, -0.18);
          const t3 = new THREE.Mesh(truffleGeo, creamMat);
          t3.scale.setScalar(0.75);
          t3.position.set(-0.2, topY + 0.058, 0.06);
          cakeGroup.add(t1, t2, t3);
          dynGeoms.push(truffleGeo);
        }

        // Pulled-forward sculpted slice when Cutaway is enabled!
        if (cutOpen) {
          const wedgeSpan = cutGap - 0.08;
          const wedge = buildSculptedWedge(r, wedgeSpan, scale);
          // Align sector [0..wedgeSpan] inside cylinder gap [0..0.85] on the front (+Z) side
          wedge.rotation.y = 0.04 - Math.PI / 2;
          const slideDist = 0.34;
          const midSliceAngle = 0.425;
          const sx = Math.sin(midSliceAngle) * slideDist;
          const sz = Math.cos(midSliceAngle) * slideDist;
          wedge.position.set(sx, 0, sz);
          addShadowDisc(cakeGroup, 0.56, sx + 0.22, sz + 0.34, 0.58);
          cakeGroup.add(wedge);
        }
      }

      // Optional Signature Pink Satin Ribbon around cake waist if Pink Box / Ribbon chosen
      if (showPinkBox && curFormat !== "tasting") {
        const bandGeo = new THREE.TorusGeometry(0.95, 0.014, 8, 56);
        const band = new THREE.Mesh(bandGeo, ribbonMat);
        band.rotation.x = Math.PI / 2;
        band.position.y = 0.025;
        cakeGroup.add(band);
        dynGeoms.push(bandGeo);
      }

      // Optional Side Pairing 1: Fluted Star-Tip Blush Zephyrs (safely inside rim)
      if (showZephyr) {
        const zephyrGeo = buildFlutedRosetteGeometry(0.17, 0.2, 12);
        dynGeoms.push(zephyrGeo);

        addShadowDisc(cakeGroup, 0.26, 1.06, 0.52, 0.55);
        const z1 = new THREE.Mesh(zephyrGeo, zephyrMat);
        z1.position.set(1.06, 0.005, 0.52);

        const z2 = new THREE.Mesh(zephyrGeo, zephyrMat);
        z2.position.set(0.86, 0.005, 0.82);
        z2.scale.setScalar(0.85);

        cakeGroup.add(z1, z2);
      }

      // Optional Side Pairing 2: Braided Brioche & Poppy-Seed Babka Loaf (safely inside rim)
      if (showBabka) {
        const babkaGroup = new THREE.Group();
        const babkaMat = new THREE.MeshStandardMaterial({
          map: textures.babka,
          roughness: 0.52,
          metalness: 0.02,
        });
        dynMats.push(babkaMat);

        const strandPts1: THREE.Vector3[] = [];
        const strandPts2: THREE.Vector3[] = [];
        for (let i = 0; i <= 16; i++) {
          const t = i / 16;
          const x = (t - 0.5) * 0.56;
          const twist = t * Math.PI * 3.5;
          strandPts1.push(
            new THREE.Vector3(x, 0.085 + Math.sin(twist) * 0.025, Math.cos(twist) * 0.05)
          );
          strandPts2.push(
            new THREE.Vector3(x, 0.085 - Math.sin(twist) * 0.025, -Math.cos(twist) * 0.05)
          );
        }
        const curve1 = new THREE.CatmullRomCurve3(strandPts1);
        const curve2 = new THREE.CatmullRomCurve3(strandPts2);
        const tube1 = new THREE.TubeGeometry(curve1, 28, 0.068, 12, false);
        const tube2 = new THREE.TubeGeometry(curve2, 28, 0.068, 12, false);
        dynGeoms.push(tube1, tube2);

        babkaGroup.add(new THREE.Mesh(tube1, babkaMat), new THREE.Mesh(tube2, babkaMat));
        babkaGroup.position.set(-1.02, 0, 0.56);
        babkaGroup.rotation.y = 0.65;
        addShadowDisc(cakeGroup, 0.34, -1.02, 0.56, 0.62);
        cakeGroup.add(babkaGroup);
      }
    };

    buildCake();
    const initCur = stateRef.current;
    let lastSignature = `${initCur.recipe.id}:${initCur.formatId}:${initCur.showCutaway}:${initCur.hasZephyr}:${initCur.hasBabka}:${initCur.hasPinkBox}`;
    let popScale = 1.0;

    // Silky drag-to-rotate 360 with vertical scroll passthrough on touch devices
    let isDragging = false;
    let downType = "mouse";
    let downX = 0;
    let downY = 0;
    let prevX = 0;
    let prevY = 0;
    let velY = 0;
    let targetRotY = 0.52;
    let targetRotX = 0.06;

    resetApiRef.current = () => {
      targetRotY = 0.52;
      targetRotX = 0.06;
      velY = 0;
    };

    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      downType = e.pointerType;
      downX = e.clientX;
      downY = e.clientY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = 0;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      if (
        downType === "touch" &&
        Math.abs(e.clientY - downY) > Math.abs(e.clientX - downX) * 1.25
      ) {
        isDragging = false;
        return;
      }
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.011;
      targetRotY += velY;
      targetRotX = Math.max(-0.22, Math.min(0.32, targetRotX + dy * 0.004));
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const cur = stateRef.current;
      const sig = `${cur.recipe.id}:${cur.formatId}:${cur.showCutaway}:${cur.hasZephyr}:${cur.hasBabka}:${cur.hasPinkBox}`;
      if (sig !== lastSignature) {
        lastSignature = sig;
        buildCake();
        popScale = prefersReduced ? 1 : 0.9;
      }

      if (popScale < 1) {
        popScale += (1 - popScale) * (1 - Math.exp(-dt * 14));
        if (1 - popScale < 0.002) popScale = 1;
      }
      cakeGroup.scale.setScalar(popScale);

      if (!isDragging && !prefersReduced) {
        velY *= Math.pow(0.91, dt * 60);
        targetRotY += velY + dt * 0.28;
      }

      const rotStep = 1 - Math.exp(-dt * 10);
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * rotStep;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * rotStep;

      if (!prefersReduced) {
        dustGroup.rotation.y = elapsed * 0.22;
        dustGroup.position.y = Math.sin(elapsed * 1.1) * 0.05;
      } else {
        dustGroup.visible = false;
      }

      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      rootGroup.rotation.set(0.06, 0.52, 0);
      dustGroup.visible = false;
      renderer.render(scene, camera);
    }
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", onResize);
      clearDynamicCake();
      persistentGeoms.forEach((g) => g.dispose());
      persistentMats.forEach((m) => m.dispose());
      textures.dispose();
      envTex.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      resetApiRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[340px] w-full cursor-grab active:cursor-grabbing touch-pan-y sm:h-[420px] lg:h-[480px]"
    />
  );
}
