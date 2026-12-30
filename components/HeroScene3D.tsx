'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 640;

    // Test WebGL support cleanly
    let testCanvas: HTMLCanvasElement | null = document.createElement('canvas');
    const hasWebGl = Boolean(
      testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
    );
    testCanvas = null;

    const enableFallback = () => {
      queueMicrotask(() => setFallbackMode(true));
    };

    if (!hasWebGl || prefersReduced) {
      enableFallback();
      return;
    }

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      enableFallback();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isSmallScreen ? 1.5 : 2)
    );
    renderer.setClearColor(0x050507, 0);

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.085);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 8.35);

    // Mandatory procedural studio environment map for PBR glass & metals
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Balanced 3-point + hemisphere studio rig
    const hemiLight = new THREE.HemisphereLight(0xa5b4fc, 0x0b0b12, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe0d4ff, 2.4);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimPurple = new THREE.DirectionalLight(0x8b5cf6, 2.8);
    rimPurple.position.set(-6, 3, -4);
    scene.add(rimPurple);

    const rimBlue = new THREE.DirectionalLight(0x3b82f6, 2.4);
    rimBlue.position.set(4, -5, 3);
    scene.add(rimBlue);

    // Root hero assembly group (composite multi-part sculptural object)
    const sculpture = new THREE.Group();
    sculpture.scale.setScalar(0.88);
    scene.add(sculpture);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Inner faceted energy core (deep indigo metal)
    const innerGeo = new THREE.OctahedronGeometry(0.95, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      metalness: 0.92,
      roughness: 0.16,
      emissive: 0x312e81,
      emissiveIntensity: 0.75,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    sculpture.add(innerCore);
    disposables.push(innerGeo, innerMat);

    // 2. Crisp wireframe geometric cage over the core
    const wireGeo = new THREE.IcosahedronGeometry(1.42, 0);
    const wireEdges = new THREE.EdgesGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.55,
    });
    const wireCage = new THREE.LineSegments(wireEdges, wireMat);
    sculpture.add(wireCage);
    disposables.push(wireGeo, wireEdges, wireMat);

    // 3. Outer optical glass prism shell
    const glassGeo = new THREE.IcosahedronGeometry(1.72, 1);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8d0ff,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 1,
      ior: 1.52,
      thickness: 1.4,
      attenuationColor: new THREE.Color(0x8b5cf6),
      attenuationDistance: 2.6,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      depthWrite: false,
      envMapIntensity: 1.35,
    });
    const glassShell = new THREE.Mesh(glassGeo, glassMat);
    glassShell.renderOrder = 2;
    sculpture.add(glassShell);
    disposables.push(glassGeo, glassMat);

    // 4. Primary brushed titanium-violet orbital ring
    const ring1Geo = new THREE.TorusGeometry(2.5, 0.055, 24, 96);
    const ring1Mat = new THREE.MeshPhysicalMaterial({
      color: 0xc4b5fd,
      metalness: 0.94,
      roughness: 0.22,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.35,
      clearcoat: 0.8,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, 0.2, 0.3);
    sculpture.add(ring1);
    disposables.push(ring1Geo, ring1Mat);

    // 5. Secondary electric blue precision orbital ring
    const ring2Geo = new THREE.TorusGeometry(2.95, 0.028, 20, 96);
    const ring2Mat = new THREE.MeshPhysicalMaterial({
      color: 0x60a5fa,
      metalness: 0.88,
      roughness: 0.28,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, 0.65, -0.2);
    sculpture.add(ring2);
    disposables.push(ring2Geo, ring2Mat);

    // 6. Floating sculpted bevelled glass satellites around the assembly
    const satelliteGroup = new THREE.Group();
    const satGeo = new THREE.OctahedronGeometry(0.26, 0);
    const satGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      metalness: 0.2,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.58 : 1,
      ior: 1.6,
      thickness: 0.5,
      clearcoat: 1.0,
    });
    const satPositions: Array<[number, number, number, number]> = [
      [2.55, 0.9, 0.6, 1.0],
      [-2.35, -0.95, 0.85, 0.82],
      [1.3, -2.05, -0.7, 0.72],
      [-1.55, 1.9, -0.5, 0.9],
      [0.15, 2.6, 0.5, 0.62],
    ];
    satPositions.forEach(([x, y, z, s], idx) => {
      const mesh = new THREE.Mesh(satGeo, satGlassMat);
      mesh.position.set(x, y, z);
      mesh.scale.setScalar(s);
      mesh.userData = { baseY: y, phase: idx * 1.35 };
      satelliteGroup.add(mesh);
    });
    sculpture.add(satelliteGroup);
    disposables.push(satGeo, satGlassMat);

    // 7. Instanced orbital accent nodes along rings
    const nodeCount = 36;
    const nodeGeo = new THREE.SphereGeometry(0.04, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.8,
      emissive: 0x8b5cf6,
      emissiveIntensity: 1.2,
    });
    const nodeInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const r = 2.5;
      _dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      _dummy.scale.setScalar(i % 3 === 0 ? 1.35 : 0.72);
      _dummy.updateMatrix();
      nodeInstanced.setMatrixAt(i, _dummy.matrix);
      _color.setHex(i % 2 === 0 ? 0xa78bfa : 0x60a5fa);
      nodeInstanced.setColorAt(i, _color);
    }
    nodeInstanced.instanceMatrix.needsUpdate = true;
    if (nodeInstanced.instanceColor) nodeInstanced.instanceColor.needsUpdate = true;
    nodeInstanced.computeBoundingSphere();
    ring1.add(nodeInstanced);
    disposables.push(nodeGeo, nodeMat);

    // 8. Instanced subtle star/dust field
    const particleCount = isSmallScreen ? 70 : 130;
    const particleGeo = new THREE.SphereGeometry(0.022, 6, 6);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    for (let i = 0; i < particleCount; i++) {
      const radius = 3.2 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      _dummy.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi) - 1.2
      );
      _dummy.scale.setScalar(0.5 + Math.random() * 1.4);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);
      _color.setHex(i % 3 === 0 ? 0x60a5fa : i % 3 === 1 ? 0xa78bfa : 0xe4e4e7);
      particles.setColorAt(i, _color);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.computeBoundingSphere();
    scene.add(particles);
    disposables.push(particleGeo, particleMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Subtle pointer parallax target
    let targetRotX = 0.08;
    let targetRotY = -0.15;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRotY = nx * 0.42;
      targetRotX = ny * 0.28;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 100);
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth damped pointer response
      sculpture.rotation.y = THREE.MathUtils.damp(sculpture.rotation.y, targetRotY, 3.2, delta);
      sculpture.rotation.x = THREE.MathUtils.damp(sculpture.rotation.x, targetRotX, 3.2, delta);
      sculpture.position.y = Math.sin(elapsed * 0.7) * 0.14;

      innerCore.rotation.x = elapsed * 0.45;
      innerCore.rotation.y = elapsed * 0.62;
      wireCage.rotation.y = -elapsed * 0.22;
      wireCage.rotation.z = elapsed * 0.15;
      glassShell.rotation.y = elapsed * 0.16;
      glassShell.rotation.x = Math.sin(elapsed * 0.25) * 0.18;

      ring1.rotation.z = elapsed * 0.18;
      ring2.rotation.z = -elapsed * 0.13;
      ring2.rotation.y = 0.65 + Math.sin(elapsed * 0.35) * 0.12;

      for (let i = 0; i < satelliteGroup.children.length; i++) {
        const sat = satelliteGroup.children[i];
        sat.position.y = sat.userData.baseY + Math.sin(elapsed * 1.1 + sat.userData.phase) * 0.18;
        sat.rotation.x = elapsed * 0.55 + i;
        sat.rotation.y = elapsed * 0.4 + i;
      }

      particles.rotation.y = elapsed * 0.035;
      particles.rotation.x = Math.sin(elapsed * 0.06) * 0.05;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative flex h-[360px] w-full items-center justify-center sm:h-[460px] lg:h-[600px]">
      {/* Soft ambient halo behind canvas (never backdrop-blur over WebGL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.24) 0%, rgba(59, 130, 246, 0.14) 42%, rgba(5, 5, 7, 0) 72%)',
        }}
      />

      {fallbackMode ? (
        <div
          aria-hidden="true"
          className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 lg:h-96 lg:w-96"
        >
          <div className="absolute inset-0 rounded-full border border-[#8B5CF6]/35 bg-gradient-to-br from-[#8B5CF6]/15 via-transparent to-[#3B82F6]/15 shadow-[0_0_80px_-20px_rgba(139,92,246,0.5)]" />
          <div className="absolute inset-6 rotate-45 rounded-3xl border border-white/15 bg-gradient-to-tr from-[#3B82F6]/20 via-white/5 to-[#8B5CF6]/20" />
          <div className="absolute inset-16 rounded-2xl border border-[#3B82F6]/40 bg-gradient-to-br from-[#8B5CF6]/30 to-[#3B82F6]/20" />
          <div className="h-20 w-20 rotate-12 rounded-xl border border-white/25 bg-gradient-to-tr from-[#8B5CF6]/55 to-[#3B82F6]/55" />
        </div>
      ) : (
        <div
          ref={mountRef}
          aria-label="Interactive 3D glass geometric sculpture"
          className="relative z-10 h-full w-full"
        />
      )}
    </div>
  );
}
