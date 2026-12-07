"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface BloomSculpture3DProps {
  budget: number;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  rimHex: string;
  wrapId: string;
  resetSignal?: number;
}

function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x161213);

  const panelGeo = new THREE.PlaneGeometry(8, 8);
  const topPanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0xfff8f0, side: THREE.DoubleSide })
  );
  topPanel.position.set(0, 7, 2);
  topPanel.lookAt(0, 0, 0);
  envScene.add(topPanel);

  const warmPanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0xf7e4d2, side: THREE.DoubleSide })
  );
  warmPanel.position.set(7, 3, 4);
  warmPanel.lookAt(0, 0, 0);
  envScene.add(warmPanel);

  const coolPanel = new THREE.Mesh(
    panelGeo,
    new THREE.MeshBasicMaterial({ color: 0xe6e0da, side: THREE.DoubleSide })
  );
  coolPanel.position.set(-7, 2.5, -3);
  coolPanel.lookAt(0, 0, 0);
  envScene.add(coolPanel);

  const renderTarget = pmrem.fromScene(envScene, 0.04);
  panelGeo.dispose();
  (topPanel.material as THREE.Material).dispose();
  (warmPanel.material as THREE.Material).dispose();
  (coolPanel.material as THREE.Material).dispose();
  pmrem.dispose();
  return renderTarget.texture;
}

function createCuppedPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.28, 0.08, 0.48, 0.38, 0.45, 0.7);
  shape.bezierCurveTo(0.42, 0.96, 0.17, 1.05, 0, 1.0);
  shape.bezierCurveTo(-0.17, 1.05, -0.42, 0.96, -0.45, 0.7);
  shape.bezierCurveTo(-0.48, 0.38, -0.28, 0.08, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 16);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const cup = Math.sin(Math.min(1, py) * Math.PI) * 0.26;
    const lateral = -(px * px) * 0.68;
    const lip = Math.pow(Math.max(0, py - 0.74), 2) * -0.45;
    pos.setZ(i, cup + lateral + lip);
  }
  geo.computeVertexNormals();
  return geo;
}

function createLeafGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.22, 0.18, 0.28, 0.62, 0, 1.0);
  shape.bezierCurveTo(-0.28, 0.62, -0.22, 0.18, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 12);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const arch = Math.sin(py * Math.PI) * 0.14 - Math.pow(py, 2) * 0.18;
    const fold = Math.abs(px) * 0.16;
    pos.setZ(i, arch + fold);
  }
  geo.computeVertexNormals();
  return geo;
}

function createShadowDiscTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, "rgba(0, 0, 0, 0.52)");
    grad.addColorStop(0.55, "rgba(0, 0, 0, 0.18)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildSingleRoseHead(
  petalGeo: THREE.BufferGeometry,
  matCore: THREE.Material,
  matInner: THREE.Material,
  matOuter: THREE.Material,
  petalCount = 26
): THREE.Group {
  const head = new THREE.Group();
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < petalCount; i++) {
    const t = i / (petalCount - 1);
    const theta = i * goldenAngle;
    const r = 0.03 + Math.sqrt(t) * 0.34;
    const y = (1 - t) * 0.18 - 0.08;
    const mat = t < 0.22 ? matCore : t < 0.62 ? matInner : matOuter;
    const mesh = new THREE.Mesh(petalGeo, mat);
    const s = 0.24 + t * 0.34;
    mesh.position.set(Math.cos(theta) * r, y, Math.sin(theta) * r);
    mesh.rotation.order = "YXZ";
    mesh.rotation.y = -theta + Math.PI / 2;
    mesh.rotation.x = 0.22 + t * 0.96;
    mesh.scale.setScalar(s);
    head.add(mesh);
  }
  return head;
}

export function BloomSculpture3D({
  budget,
  primaryHex,
  secondaryHex,
  accentHex,
  rimHex,
  wrapId,
  resetSignal = 0,
}: BloomSculpture3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  const liveParamsRef = useRef({
    budget,
    primaryColor: new THREE.Color(primaryHex),
    secondaryColor: new THREE.Color(secondaryHex),
    accentColor: new THREE.Color(accentHex),
    rimColor: new THREE.Color(rimHex),
    wrapId,
  });

  const resetApiRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    liveParamsRef.current.budget = budget;
    liveParamsRef.current.primaryColor.set(primaryHex);
    liveParamsRef.current.secondaryColor.set(secondaryHex);
    liveParamsRef.current.accentColor.set(accentHex);
    liveParamsRef.current.rimColor.set(rimHex);
    liveParamsRef.current.wrapId = wrapId;
  }, [budget, primaryHex, secondaryHex, accentHex, rimHex, wrapId]);

  useEffect(() => {
    if (resetSignal > 0) {
      resetApiRef.current?.();
    }
  }, [resetSignal]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = host.clientWidth || 480;
    const height = host.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = createStudioEnvironment(renderer);
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(
      34,
      width / Math.max(height, 1),
      0.1,
      40
    );
    camera.position.set(0, 1.45, 5.4);
    camera.lookAt(0, -0.05, 0);

    // Subtle Warm Museum Gallery Lighting
    const ambient = new THREE.AmbientLight(0xfff6ee, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4e8, 1.85);
    keyLight.position.set(3.8, 6.2, 4.4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe4ddd6, 0.72);
    fillLight.position.set(-4.5, 2.2, 3.2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(
      liveParamsRef.current.rimColor.clone(),
      7,
      12
    );
    rimLight.position.set(-2.4, 2.8, -3.4);
    scene.add(rimLight);

    // Matte Velvet Botanical Materials (zero plastic gloss)
    const petalGeo = createCuppedPetalGeometry();
    const leafGeo = createLeafGeometry();

    const matCore = new THREE.MeshPhysicalMaterial({
      color: liveParamsRef.current.primaryColor.clone().multiplyScalar(0.76),
      roughness: 0.64,
      metalness: 0.0,
      sheen: 0.85,
      sheenRoughness: 0.55,
      sheenColor: liveParamsRef.current.rimColor.clone(),
      side: THREE.DoubleSide,
    });

    const matInner = new THREE.MeshPhysicalMaterial({
      color: liveParamsRef.current.primaryColor.clone(),
      roughness: 0.58,
      metalness: 0.0,
      sheen: 0.75,
      sheenRoughness: 0.5,
      sheenColor: liveParamsRef.current.rimColor.clone(),
      side: THREE.DoubleSide,
    });

    const matOuter = new THREE.MeshPhysicalMaterial({
      color: liveParamsRef.current.secondaryColor.clone(),
      roughness: 0.62,
      metalness: 0.0,
      sheen: 0.55,
      sheenRoughness: 0.6,
      sheenColor: new THREE.Color(0xfaf7f2),
      side: THREE.DoubleSide,
    });

    const matFoliage = new THREE.MeshPhysicalMaterial({
      color: liveParamsRef.current.accentColor.clone(),
      roughness: 0.68,
      metalness: 0.02,
      sheen: 0.35,
      sheenColor: new THREE.Color(0x9ab3a2),
      side: THREE.DoubleSide,
    });

    // Multi-Bloom Sculptural Bouquet Dome (9 tightly nestled roses + eucalyptus collar)
    const bloomDome = new THREE.Group();
    bloomDome.position.y = 0.24;

    interface BloomSlot {
      group: THREE.Group;
      baseScale: number;
      minNormBudget: number;
      baseY: number;
    }

    const slotsConfig: Array<{
      x: number;
      y: number;
      z: number;
      rx: number;
      rz: number;
      scale: number;
      minBudget: number;
      petals: number;
    }> = [
      // Crown hero rose
      { x: 0, y: 0.42, z: 0, rx: 0.05, rz: 0.04, scale: 1.05, minBudget: 0.0, petals: 28 },
      // Inner lush ring (always present)
      { x: 0.52, y: 0.22, z: 0.16, rx: 0.22, rz: -0.44, scale: 0.88, minBudget: 0.0, petals: 24 },
      { x: -0.48, y: 0.24, z: 0.24, rx: 0.28, rz: 0.42, scale: 0.9, minBudget: 0.0, petals: 24 },
      { x: 0.14, y: 0.24, z: -0.52, rx: -0.45, rz: -0.14, scale: 0.86, minBudget: 0.0, petals: 24 },
      { x: -0.22, y: 0.22, z: 0.52, rx: 0.44, rz: 0.18, scale: 0.84, minBudget: 0.0, petals: 24 },
      // Mid-tier expansion blooms
      { x: -0.42, y: 0.2, z: -0.34, rx: -0.34, rz: 0.38, scale: 0.82, minBudget: 0.15, petals: 22 },
      { x: 0.44, y: 0.18, z: -0.36, rx: -0.34, rz: -0.4, scale: 0.82, minBudget: 0.25, petals: 22 },
      // Grand outer collar blooms
      { x: 0.68, y: 0.04, z: 0.42, rx: 0.42, rz: -0.56, scale: 0.78, minBudget: 0.45, petals: 20 },
      { x: -0.68, y: 0.05, z: -0.05, rx: 0.04, rz: 0.6, scale: 0.78, minBudget: 0.6, petals: 20 },
    ];

    const bloomSlots: BloomSlot[] = [];
    for (const cfg of slotsConfig) {
      const head = buildSingleRoseHead(
        petalGeo,
        matCore,
        matInner,
        matOuter,
        cfg.petals
      );
      head.position.set(cfg.x, cfg.y, cfg.z);
      head.rotation.set(cfg.rx, Math.atan2(cfg.x, cfg.z), cfg.rz);
      head.scale.setScalar(cfg.scale);
      bloomDome.add(head);
      bloomSlots.push({
        group: head,
        baseScale: cfg.scale,
        minNormBudget: cfg.minBudget,
        baseY: cfg.y,
      });
    }

    // Lush Matte Eucalyptus Collar (seamlessly grounds the bouquet into every vessel)
    const collarCount = 18;
    for (let l = 0; l < collarCount; l++) {
      const a = (l / collarCount) * Math.PI * 2;
      const leaf = new THREE.Mesh(leafGeo, matFoliage);
      const r = 0.68 + (l % 2) * 0.1;
      leaf.position.set(Math.cos(a) * r, -0.02 + (l % 3) * 0.05, Math.sin(a) * r);
      leaf.rotation.order = "YXZ";
      leaf.rotation.y = -a + Math.PI / 2;
      leaf.rotation.x = 1.02 + (l % 2) * 0.16;
      leaf.scale.setScalar(0.56 + (l % 3) * 0.09);
      bloomDome.add(leaf);
    }

    // Subtle dark botanical core filler inside the collar so zero light leaks through gaps
    const coreFillerGeo = new THREE.SphereGeometry(0.68, 24, 18);
    const coreFiller = new THREE.Mesh(coreFillerGeo, matFoliage);
    coreFiller.position.set(0, 0.02, 0);
    coreFiller.scale.set(1.12, 0.62, 1.12);
    bloomDome.add(coreFiller);

    // ---------------------------------------------------------
    // 3 Precision-Fitted Couture Vessels (LatheGeometry — Zero Clipping)
    // ---------------------------------------------------------
    const vesselGroup = new THREE.Group();
    vesselGroup.position.y = -0.32;

    // 1. Couture Matte Bouquet Cone (Dark espresso outer cone + ivory inner collar + fitted antique-bronze waist ribbon)
    const outerConePts = [
      new THREE.Vector2(0.18, -1.08),
      new THREE.Vector2(0.24, -0.58),
      new THREE.Vector2(0.32, -0.38),
      new THREE.Vector2(0.74, 0.28),
      new THREE.Vector2(1.06, 0.72),
    ];
    const outerConeGeo = new THREE.LatheGeometry(outerConePts, 48);
    // Gentle organic couture paper pleats around the upper flare
    const ocPos = outerConeGeo.attributes.position;
    for (let i = 0; i < ocPos.count; i++) {
      const vx = ocPos.getX(i);
      const vy = ocPos.getY(i);
      const vz = ocPos.getZ(i);
      const ang = Math.atan2(vz, vx);
      const flareFactor = Math.max(0, (vy + 0.3) / 1.02);
      const pleat = 1 + Math.sin(ang * 7) * 0.055 * flareFactor * flareFactor;
      ocPos.setX(i, vx * pleat);
      ocPos.setZ(i, vz * pleat);
    }
    outerConeGeo.computeVertexNormals();

    const outerConeMat = new THREE.MeshPhysicalMaterial({
      color: 0x261f22,
      roughness: 0.85,
      metalness: 0.02,
      sheen: 0.35,
      sheenColor: new THREE.Color(0x524549),
      side: THREE.DoubleSide,
    });
    const outerConeMesh = new THREE.Mesh(outerConeGeo, outerConeMat);

    const innerLiningPts = [
      new THREE.Vector2(0.28, -0.34),
      new THREE.Vector2(0.68, 0.26),
      new THREE.Vector2(0.96, 0.64),
    ];
    const innerLiningGeo = new THREE.LatheGeometry(innerLiningPts, 48);
    const ilPos = innerLiningGeo.attributes.position;
    for (let i = 0; i < ilPos.count; i++) {
      const vx = ilPos.getX(i);
      const vy = ilPos.getY(i);
      const vz = ilPos.getZ(i);
      const ang = Math.atan2(vz, vx);
      const flareFactor = Math.max(0, (vy + 0.25) / 0.9);
      const pleat = 1 + Math.sin(ang * 7 + 0.45) * 0.045 * flareFactor * flareFactor;
      ilPos.setX(i, vx * pleat);
      ilPos.setZ(i, vz * pleat);
    }
    innerLiningGeo.computeVertexNormals();

    const innerLiningMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1e8df,
      roughness: 0.88,
      metalness: 0.0,
      side: THREE.DoubleSide,
    });
    const innerLiningMesh = new THREE.Mesh(innerLiningGeo, innerLiningMat);

    // Flush-fitted satin waist ribbon (matched exactly to cone radius at y=-0.42)
    const ribbonBandGeo = new THREE.CylinderGeometry(0.325, 0.295, 0.14, 48, 1, true);
    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xb58863,
      roughness: 0.32,
      metalness: 0.38,
      side: THREE.DoubleSide,
    });
    const ribbonBand = new THREE.Mesh(ribbonBandGeo, ribbonMat);
    ribbonBand.position.y = -0.43;

    // Two subtle draped ribbon tails hanging down cleanly outside the cone
    const tailGeo = new THREE.PlaneGeometry(0.065, 0.56, 4, 12);
    const tPos = tailGeo.attributes.position;
    for (let i = 0; i < tPos.count; i++) {
      const ty = tPos.getY(i);
      const wave = Math.sin((ty + 0.28) * 5.5) * 0.03;
      tPos.setZ(i, wave);
    }
    tailGeo.computeVertexNormals();
    const tailLeft = new THREE.Mesh(tailGeo, ribbonMat);
    tailLeft.position.set(-0.07, -0.72, 0.31);
    tailLeft.rotation.z = 0.12;
    tailLeft.rotation.x = -0.12;
    const tailRight = new THREE.Mesh(tailGeo, ribbonMat);
    tailRight.position.set(0.07, -0.74, 0.31);
    tailRight.rotation.z = -0.14;
    tailRight.rotation.x = -0.1;

    const wrapMatteGroup = new THREE.Group();
    wrapMatteGroup.add(outerConeMesh, innerLiningMesh, ribbonBand, tailLeft, tailRight);

    // 2. Signature SAMO Deep Espresso Velvet Hatbox with Brushed Gold Band
    const boxGeo = new THREE.CylinderGeometry(0.84, 0.82, 1.38, 64);
    const boxMat = new THREE.MeshPhysicalMaterial({
      color: 0x2c171e,
      roughness: 0.88,
      metalness: 0.02,
      sheen: 0.9,
      sheenRoughness: 0.7,
      sheenColor: new THREE.Color(0x9a6d75),
    });
    const boxMesh = new THREE.Mesh(boxGeo, boxMat);
    boxMesh.position.y = -0.34;

    const boxLipGeo = new THREE.CylinderGeometry(0.865, 0.865, 0.18, 64);
    const boxLip = new THREE.Mesh(boxLipGeo, boxMat);
    boxLip.position.y = 0.26;

    const boxBandGeo = new THREE.CylinderGeometry(0.872, 0.872, 0.045, 64, 1, true);
    const boxBandMat = new THREE.MeshPhysicalMaterial({
      color: 0xb58863,
      roughness: 0.26,
      metalness: 0.72,
    });
    const boxBand = new THREE.Mesh(boxBandGeo, boxBandMat);
    boxBand.position.y = 0.18;

    const wrapBoxGroup = new THREE.Group();
    wrapBoxGroup.add(boxMesh, boxLip, boxBand);

    // 3. Sculpted Fluted Rattan / Atelier Basket
    const basketPts = [
      new THREE.Vector2(0.0, -1.02),
      new THREE.Vector2(0.62, -1.02),
      new THREE.Vector2(0.74, -0.58),
      new THREE.Vector2(0.88, 0.08),
      new THREE.Vector2(0.92, 0.36),
      new THREE.Vector2(0.84, 0.36),
    ];
    const basketGeo = new THREE.LatheGeometry(basketPts, 56);
    const bPos = basketGeo.attributes.position;
    for (let i = 0; i < bPos.count; i++) {
      const bx = bPos.getX(i);
      const by = bPos.getY(i);
      const bz = bPos.getZ(i);
      if (by > -0.98 && by < 0.33) {
        const rib = 1 + Math.sin(by * 34) * 0.018;
        bPos.setX(i, bx * rib);
        bPos.setZ(i, bz * rib);
      }
    }
    basketGeo.computeVertexNormals();

    const basketMat = new THREE.MeshPhysicalMaterial({
      color: 0xc2a482,
      roughness: 0.88,
      metalness: 0.02,
      sheen: 0.2,
      sheenColor: new THREE.Color(0xfaf7f2),
    });
    const basketMesh = new THREE.Mesh(basketGeo, basketMat);

    const basketRimGeo = new THREE.TorusGeometry(0.88, 0.042, 14, 56);
    const basketRimMat = new THREE.MeshPhysicalMaterial({
      color: 0x977756,
      roughness: 0.78,
      metalness: 0.04,
    });
    const basketRim = new THREE.Mesh(basketRimGeo, basketRimMat);
    basketRim.rotation.x = Math.PI / 2;
    basketRim.position.y = 0.36;

    const wrapBasketGroup = new THREE.Group();
    wrapBasketGroup.add(basketMesh, basketRim);

    vesselGroup.add(wrapMatteGroup, wrapBoxGroup, wrapBasketGroup);

    // Soft Grounded Floor Shadow Disc (Zero Floating Neon Void)
    const shadowTex = createShadowDiscTexture();
    const shadowGeo = new THREE.PlaneGeometry(2.6, 2.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -1.46;
    scene.add(shadowMesh);

    const masterGroup = new THREE.Group();
    masterGroup.add(bloomDome, vesselGroup);
    scene.add(masterGroup);

    // Smooth 360 Drag Orbit (yields vertical touch swipes to page scroll)
    let isDragging = false;
    let downPointerType = "mouse";
    let downX = 0;
    let downY = 0;
    let prevX = 0;
    let prevY = 0;
    let velY = 0;
    let velX = 0;
    let targetRotY = 0.42;
    let targetRotX = 0.14;

    resetApiRef.current = () => {
      targetRotY = 0.42;
      targetRotX = 0.14;
      velY = 0;
      velX = 0;
    };

    const onDown = (clientX: number, clientY: number, pointerType: string) => {
      isDragging = true;
      downPointerType = pointerType;
      downX = clientX;
      downY = clientY;
      prevX = clientX;
      prevY = clientY;
      velY = 0;
      velX = 0;
    };
    const onMove = (clientX: number, clientY: number) => {
      if (!isDragging) return;
      if (
        downPointerType === "touch" &&
        Math.abs(clientY - downY) > Math.abs(clientX - downX) * 1.25
      ) {
        isDragging = false;
        return;
      }
      const dx = clientX - prevX;
      const dy = clientY - prevY;
      prevX = clientX;
      prevY = clientY;
      velY = dx * 0.01;
      velX = dy * 0.006;
      targetRotY += velY;
      targetRotX = Math.max(-0.24, Math.min(0.48, targetRotX + velX));
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    const handlePointerDown = (e: PointerEvent) =>
      onDown(e.clientX, e.clientY, e.pointerType);
    const handlePointerMove = (e: PointerEvent) => onMove(e.clientX, e.clientY);
    dom.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    let lastScrollY = window.scrollY;
    const onPageScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      if (!isVisible || isDragging || prefersReduced) return;
      const scrollImpulse = Math.max(-0.06, Math.min(0.06, deltaY * 0.0014));
      velY += scrollImpulse;
    };
    window.addEventListener("scroll", onPageScroll, { passive: true });

    const onResize = () => {
      if (!host || !renderer) return;
      const w = host.clientWidth || 480;
      const h = host.clientHeight || 420;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(host);

    const clock = new THREE.Clock();
    let rafId = 0;
    let currentScale = 0.94;
    const vesselScales = { matte: 1, box: 0.001, basket: 0.001 };

    const renderLoop = () => {
      rafId = window.requestAnimationFrame(renderLoop);
      if (!isVisible || !renderer) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const p = liveParamsRef.current;

      const colorStep = 1 - Math.exp(-dt * 6.5);
      matInner.color.lerp(p.primaryColor, colorStep);
      matCore.color.lerp(
        p.primaryColor.clone().multiplyScalar(0.75),
        colorStep
      );
      matOuter.color.lerp(p.secondaryColor, colorStep);
      matFoliage.color.lerp(p.accentColor, colorStep);
      matInner.sheenColor.lerp(p.rimColor, colorStep);
      matCore.sheenColor.lerp(p.rimColor, colorStep);
      rimLight.color.lerp(p.rimColor, colorStep);

      const vesselStep = 1 - Math.exp(-dt * 9.0);
      vesselScales.matte +=
        ((p.wrapId === "samo-matte" ? 1 : 0.001) - vesselScales.matte) *
        vesselStep;
      vesselScales.box +=
        ((p.wrapId === "samo-box" ? 1 : 0.001) - vesselScales.box) *
        vesselStep;
      vesselScales.basket +=
        ((p.wrapId === "samo-basket" ? 1 : 0.001) - vesselScales.basket) *
        vesselStep;

      wrapMatteGroup.scale.setScalar(vesselScales.matte);
      wrapMatteGroup.visible = vesselScales.matte > 0.02;
      wrapBoxGroup.scale.setScalar(vesselScales.box);
      wrapBoxGroup.visible = vesselScales.box > 0.02;
      wrapBasketGroup.scale.setScalar(vesselScales.basket);
      wrapBasketGroup.visible = vesselScales.basket > 0.02;

      // Budget organically unfurls additional rose heads & overall fullness (450k -> 3.0M)
      const normBudget = Math.max(0, Math.min(1, (p.budget - 450000) / 2550000));
      const desiredScale = 0.88 + normBudget * 0.16;
      const shapeStep = 1 - Math.exp(-dt * 6.0);
      currentScale += (desiredScale - currentScale) * shapeStep;
      masterGroup.scale.setScalar(currentScale);

      for (let i = 0; i < bloomSlots.length; i++) {
        const slot = bloomSlots[i];
        const bloomActive =
          normBudget >= slot.minNormBudget
            ? Math.min(1, (normBudget - slot.minNormBudget + 0.25) / 0.25)
            : 0.001;
        const targetS = slot.baseScale * (0.86 + normBudget * 0.22) * bloomActive;
        const curS = slot.group.scale.x;
        const nextS = curS + (targetS - curS) * shapeStep;
        slot.group.scale.setScalar(Math.max(0.001, nextS));
        slot.group.visible = nextS > 0.03;
        if (!prefersReduced) {
          slot.group.position.y =
            slot.baseY + Math.sin(elapsed * 1.1 + i * 0.7) * 0.008;
        }
      }

      if (!isDragging) {
        velY *= Math.pow(0.92, dt * 60);
        velX *= Math.pow(0.9, dt * 60);
        targetRotY += velY + (prefersReduced ? 0 : dt * 0.2);
        targetRotX = Math.max(-0.24, Math.min(0.48, targetRotX + velX));
      }

      const rotStep = 1 - Math.exp(-dt * 8.0);
      masterGroup.rotation.y += (targetRotY - masterGroup.rotation.y) * rotStep;
      masterGroup.rotation.x += (targetRotX - masterGroup.rotation.x) * rotStep;

      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      dom.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", onPageScroll);
      window.removeEventListener("resize", onResize);

      petalGeo.dispose();
      leafGeo.dispose();
      coreFillerGeo.dispose();
      outerConeGeo.dispose();
      innerLiningGeo.dispose();
      ribbonBandGeo.dispose();
      tailGeo.dispose();
      boxGeo.dispose();
      boxLipGeo.dispose();
      boxBandGeo.dispose();
      basketGeo.dispose();
      basketRimGeo.dispose();
      shadowGeo.dispose();

      matCore.dispose();
      matInner.dispose();
      matOuter.dispose();
      matFoliage.dispose();
      outerConeMat.dispose();
      innerLiningMat.dispose();
      ribbonMat.dispose();
      boxMat.dispose();
      boxBandMat.dispose();
      basketMat.dispose();
      basketRimMat.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTex.dispose();

      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
      resetApiRef.current = null;
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="h-[320px] w-full touch-pan-y cursor-grab active:cursor-grabbing sm:h-[380px] lg:h-[440px]"
    />
  );
}
