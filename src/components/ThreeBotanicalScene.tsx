import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeBotanicalSceneProps {
  className?: string;
  onNodeClick?: (nodeIndex: number) => void;
}

export const ThreeBotanicalScene: React.FC<ThreeBotanicalSceneProps> = ({
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [scannerActive, setScannerActive] = useState<boolean>(true);
  const isRotatingRef = useRef<boolean>(true);
  const scannerActiveRef = useRef<boolean>(true);

  useEffect(() => {
    isRotatingRef.current = isRotating;
  }, [isRotating]);

  useEffect(() => {
    scannerActiveRef.current = scannerActive;
  }, [scannerActive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || 800;
    let height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.2, 5.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xdcfce7, 1.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.2);
    mainLight.position.set(4, 6, 4);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0x4ade80, 2.5);
    rimLight.position.set(-4, 2, -3);
    scene.add(rimLight);

    const pointLight = new THREE.PointLight(0x22c55e, 3.5, 10);
    pointLight.position.set(0, 0.5, 1.5);
    scene.add(pointLight);

    // Group for Plant & AI System
    const botanicalGroup = new THREE.Group();
    scene.add(botanicalGroup);

    // Leaf Material
    const leafMaterial = new THREE.MeshPhongMaterial({
      color: 0x15803d,
      emissive: 0x052e16,
      specular: 0x86efac,
      shininess: 45,
      side: THREE.DoubleSide,
      flatShading: false,
    });

    const accentLeafMaterial = new THREE.MeshPhongMaterial({
      color: 0x22c55e,
      emissive: 0x064e3b,
      specular: 0xbbf7d0,
      shininess: 60,
      side: THREE.DoubleSide,
    });

    // Stem
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.8, 0),
      new THREE.Vector3(0.05, -0.8, 0.05),
      new THREE.Vector3(-0.05, 0.2, -0.02),
      new THREE.Vector3(0, 1.2, 0),
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 32, 0.045, 12, false);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.5 });
    const stemMesh = new THREE.Mesh(stemGeo, stemMat);
    botanicalGroup.add(stemMesh);

    // Function to generate an organic curved leaf
    function createLeaf(
      scaleX: number,
      scaleY: number,
      angleZ: number,
      posY: number,
      rotY: number,
      mat: THREE.Material
    ) {
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.bezierCurveTo(scaleX * 0.5, scaleY * 0.25, scaleX * 0.8, scaleY * 0.7, 0, scaleY);
      leafShape.bezierCurveTo(-scaleX * 0.8, scaleY * 0.7, -scaleX * 0.5, scaleY * 0.25, 0, 0);

      const extrudeSettings = {
        depth: 0.015,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.01,
        bevelThickness: 0.01,
      };
      const leafGeo = new THREE.ExtrudeGeometry(leafShape, extrudeSettings);

      const mesh = new THREE.Mesh(leafGeo, mat);
      mesh.position.set(0, posY, 0);
      mesh.rotation.y = rotY;
      mesh.rotation.z = angleZ;
      mesh.rotation.x = 0.2;
      return mesh;
    }

    // Add layered lush leaves
    const leaves = [
      createLeaf(0.55, 1.1, 0.75, -0.3, 0.2, leafMaterial),
      createLeaf(0.5, 1.0, -0.8, -0.1, 1.3, accentLeafMaterial),
      createLeaf(0.6, 1.2, 0.65, 0.3, 2.5, leafMaterial),
      createLeaf(0.45, 0.95, -0.7, 0.6, 3.8, accentLeafMaterial),
      createLeaf(0.4, 0.8, 0.5, 0.9, 5.1, leafMaterial),
      createLeaf(0.35, 0.75, -0.2, 1.15, 0.8, accentLeafMaterial),
    ];
    leaves.forEach((l) => botanicalGroup.add(l));

    // AI Holo-Rings & Scanner Aura
    const ringGeo1 = new THREE.TorusGeometry(1.6, 0.012, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.45 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.3;
    botanicalGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.85, 0.008, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.3 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 1.8;
    ring2.rotation.y = Math.PI / 5;
    botanicalGroup.add(ring2);

    // Scanning Plane
    const scanPlaneGeo = new THREE.PlaneGeometry(3.2, 0.08);
    const scanPlaneMat = new THREE.MeshBasicMaterial({
      color: 0x86efac,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
    });
    const scanBeam = new THREE.Mesh(scanPlaneGeo, scanPlaneMat);
    scanBeam.position.y = 0;
    botanicalGroup.add(scanBeam);

    // AI Data Points / Nodes on the plant
    const nodeGeo = new THREE.SphereGeometry(0.04, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x86efac });
    const nodes: THREE.Mesh[] = [];
    const nodeCoords = [
      [0.4, 0.2, 0.2],
      [-0.35, 0.4, 0.25],
      [0.2, 0.8, 0.3],
      [-0.25, 0.9, 0.1],
      [0.05, 1.3, 0.15],
      [0.6, -0.1, 0.1],
    ];

    nodeCoords.forEach((pos) => {
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(pos[0], pos[1], pos[2]);
      botanicalGroup.add(node);
      nodes.push(node);
    });

    // Floating Spores / AI Particles
    const particleCount = 65;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pPositions[i] = (Math.random() - 0.5) * 4.5;
      pPositions[i + 1] = (Math.random() - 0.5) * 4.5;
      pPositions[i + 2] = (Math.random() - 0.5) * 3.5;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x86efac,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse parallax
    let targetRotX = 0;
    let targetRotY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;
      const nx = (clientX / rect.width) * 2 - 1;
      const ny = -(clientY / rect.height) * 2 + 1;
      targetRotY = nx * 0.35;
      targetRotX = -ny * 0.2;
    };

    container.addEventListener('pointermove', handlePointerMove);

    // Animation Loop
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Floating gentle plant motion
      botanicalGroup.position.y = Math.sin(t * 1.1) * 0.08;

      if (isRotatingRef.current) {
        botanicalGroup.rotation.y += (targetRotY + Math.sin(t * 0.5) * 0.1 - botanicalGroup.rotation.y) * 0.05;
        botanicalGroup.rotation.x += (targetRotX - botanicalGroup.rotation.x) * 0.05;
      }

      // Holo rings rotation
      if (scannerActiveRef.current) {
        ring1.visible = true;
        ring2.visible = true;
        scanBeam.visible = true;
        ring1.rotation.z = t * 0.4;
        ring2.rotation.z = -t * 0.3;

        // Scanning laser motion
        scanBeam.position.y = Math.sin(t * 1.8) * 1.35;
        scanBeam.scale.x = 0.9 + Math.sin(t * 3.0) * 0.1;
      } else {
        ring1.visible = false;
        ring2.visible = false;
        scanBeam.visible = false;
      }

      // Nodes pulsing
      nodes.forEach((nd, idx) => {
        const s = 1.0 + Math.sin(t * 3.5 + idx) * 0.35;
        nd.scale.set(s, s, s);
      });

      // Ambient particles slow drift
      particles.rotation.y = t * 0.03;
      particles.rotation.x = Math.sin(t * 0.02) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 800;
      height = container.clientHeight || 420;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointermove', handlePointerMove);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      stemGeo.dispose();
      stemMat.dispose();
      leafMaterial.dispose();
      accentLeafMaterial.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      scanPlaneGeo.dispose();
      scanPlaneMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      pGeo.dispose();
      pMat.dispose();
    };
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing select-none" />

      {/* Interactive Controls Pill */}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 p-1.5 rounded-full bg-white/80 dark:bg-black/60 backdrop-blur-md border border-[#bbcabf]/50 shadow-sm text-xs font-medium text-[#141e18] dark:text-[#e8f4ea]">
        <button
          type="button"
          onClick={() => setScannerActive((prev) => !prev)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all ${
            scannerActive
              ? 'bg-[#10b981] text-[#00422b] font-semibold shadow-xs'
              : 'hover:bg-black/5 dark:hover:bg-white/10 text-[#486555]'
          }`}
          title="Toggle Scanner Laser & Holo-Rings"
        >
          <span className="material-symbols-outlined text-[15px]">sensors</span>
          <span>{scannerActive ? 'Scanner Active' : 'Scanner Muted'}</span>
        </button>

        <button
          type="button"
          onClick={() => setIsRotating((prev) => !prev)}
          className={`p-1.5 rounded-full transition-all ${
            isRotating
              ? 'hover:bg-black/5 dark:hover:bg-white/10 text-[#006c49]'
              : 'bg-amber-100 text-amber-800'
          }`}
          title={isRotating ? 'Pause Gyro Rotation' : 'Resume Gyro Rotation'}
        >
          <span className="material-symbols-outlined text-[15px]">
            {isRotating ? 'pause' : 'play_arrow'}
          </span>
        </button>
      </div>
    </div>
  );
};
