import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface BotanicalSpecimenProps {
  type: 'tomato' | 'potato' | 'apple' | 'corn' | 'pepper' | 'grape' | 'strawberry' | 'rose';
  leafColor?: number;
  accentColor?: number;
  stemColor?: number;
  isHovered?: boolean;
}

/**
 * Procedural botanical 3D specimen component.
 * Generates an organic, scientifically styled plant structure
 * when external GLB models are not present.
 */
const ProceduralBotanicalModel: React.FC<BotanicalSpecimenProps> = ({
  type,
  leafColor = 0x1e7e34,
  accentColor = 0xef4444,
  stemColor = 0x166534,
  isHovered = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    // Gentle natural sway
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.05;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.04;
  });

  const leafMat = new THREE.MeshStandardMaterial({
    color: leafColor,
    roughness: 0.4,
    metalness: 0.1,
    side: THREE.DoubleSide,
  });

  const stemMat = new THREE.MeshStandardMaterial({
    color: stemColor,
    roughness: 0.6,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    roughness: 0.25,
    metalness: 0.15,
  });

  return (
    <group ref={groupRef} scale={isHovered ? 1.05 : 1.0} position={[0, -0.6, 0]}>
      {/* Central Stem */}
      {type === 'corn' ? (
        // Tall fibrous stalk for corn
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.06, 0.08, 2.2, 16]} />
          <primitive object={stemMat} />
        </mesh>
      ) : type === 'grape' || type === 'apple' ? (
        // Woody branching cane
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.04, 0.08, 1.8, 12]} />
          <meshStandardMaterial color={0x5c4033} roughness={0.8} />
        </mesh>
      ) : (
        // Herbaceous botanical stem
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.04, 0.06, 1.6, 12]} />
          <primitive object={stemMat} />
        </mesh>
      )}

      {/* Foliage elements based on plant type */}
      {/* Leaves Group */}
      <group>
        {/* Tier 1 - Lower Foliage */}
        <mesh position={[0.35, 0.4, 0.2]} rotation={[0.4, 0.6, -0.5]} scale={[0.4, 0.7, 0.1]}>
          <sphereGeometry args={[0.5, 12, 12]} />
          <primitive object={leafMat} />
        </mesh>
        <mesh position={[-0.35, 0.5, -0.1]} rotation={[-0.3, -0.7, 0.6]} scale={[0.45, 0.75, 0.1]}>
          <sphereGeometry args={[0.5, 12, 12]} />
          <primitive object={leafMat} />
        </mesh>

        {/* Tier 2 - Middle Foliage */}
        <mesh position={[0.4, 0.9, -0.2]} rotation={[-0.2, 1.2, -0.4]} scale={[0.45, 0.8, 0.1]}>
          <sphereGeometry args={[0.5, 12, 12]} />
          <primitive object={leafMat} />
        </mesh>
        <mesh position={[-0.38, 1.0, 0.25]} rotation={[0.5, -1.1, 0.5]} scale={[0.42, 0.75, 0.1]}>
          <sphereGeometry args={[0.5, 12, 12]} />
          <primitive object={leafMat} />
        </mesh>

        {/* Tier 3 - Canopy Crown Foliage */}
        <mesh position={[0, 1.45, 0.1]} rotation={[0.2, 0, 0]} scale={[0.35, 0.6, 0.1]}>
          <sphereGeometry args={[0.45, 12, 12]} />
          <primitive object={leafMat} />
        </mesh>
        <mesh position={[0.2, 1.35, -0.15]} rotation={[-0.3, 0.8, -0.3]} scale={[0.32, 0.55, 0.1]}>
          <sphereGeometry args={[0.45, 12, 12]} />
          <primitive object={leafMat} />
        </mesh>
        <mesh position={[-0.2, 1.35, -0.15]} rotation={[-0.3, -0.8, 0.3]} scale={[0.32, 0.55, 0.1]}>
          <sphereGeometry args={[0.45, 12, 12]} />
          <primitive object={leafMat} />
        </mesh>
      </group>

      {/* Distinct Botanical Diagnostic Elements (Fruit, Bloom, Pod, Cob) */}
      {type === 'tomato' && (
        <group>
          {/* Main cluster of red tomatoes */}
          <mesh position={[0.25, 0.75, 0.35]} scale={0.24}>
            <sphereGeometry args={[1, 24, 24]} />
            <primitive object={accentMat} />
          </mesh>
          <mesh position={[0.38, 0.62, 0.25]} scale={0.19}>
            <sphereGeometry args={[1, 20, 20]} />
            <primitive object={accentMat} />
          </mesh>
          <mesh position={[0.15, 0.65, 0.42]} scale={0.15}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color={0x84cc16} roughness={0.3} />
          </mesh>
          {/* Small yellow blossom */}
          <mesh position={[-0.25, 1.15, 0.2]} rotation={[0.4, -0.2, 0]} scale={0.1}>
            <coneGeometry args={[0.8, 0.3, 5]} />
            <meshStandardMaterial color={0xfacc15} emissive={0x854d0e} />
          </mesh>
        </group>
      )}

      {type === 'potato' && (
        <group>
          {/* Subtle violet flowers */}
          <mesh position={[0.15, 1.35, 0.2]} scale={0.12}>
            <sphereGeometry args={[0.7, 8, 8]} />
            <meshStandardMaterial color={0xa855f7} roughness={0.3} />
          </mesh>
          {/* Earth mounds and subterranean tuber accents */}
          <mesh position={[0, 0.05, 0]} scale={[0.7, 0.18, 0.7]}>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color={0x451a03} roughness={0.9} />
          </mesh>
          <mesh position={[0.25, 0.08, 0.2]} scale={[0.24, 0.16, 0.18]}>
            <sphereGeometry args={[1, 12, 12]} />
            <primitive object={accentMat} />
          </mesh>
        </group>
      )}

      {type === 'apple' && (
        <group>
          {/* Crisp red apple */}
          <mesh position={[0.28, 0.85, 0.2]} scale={0.32}>
            <sphereGeometry args={[1, 28, 28]} />
            <primitive object={accentMat} />
          </mesh>
          {/* Apple Stem */}
          <mesh position={[0.28, 1.18, 0.2]} rotation={[0, 0, 0.2]}>
            <cylinderGeometry args={[0.015, 0.015, 0.14, 8]} />
            <meshStandardMaterial color={0x3f2e21} />
          </mesh>
        </group>
      )}

      {type === 'corn' && (
        <group>
          {/* Golden corn ear */}
          <mesh position={[0.22, 0.85, 0.15]} rotation={[0.1, 0, -0.25]} scale={[0.18, 0.55, 0.18]}>
            <cylinderGeometry args={[0.9, 1.1, 1.4, 16]} />
            <primitive object={accentMat} />
          </mesh>
          {/* Husk wrapping */}
          <mesh position={[0.18, 0.78, 0.12]} rotation={[0.1, 0, -0.25]} scale={[0.22, 0.5, 0.12]}>
            <cylinderGeometry args={[1.0, 1.2, 1.2, 8]} />
            <primitive object={leafMat} />
          </mesh>
          {/* Silky Top Tassel */}
          <mesh position={[0, 1.95, 0]} scale={[0.2, 0.4, 0.2]}>
            <coneGeometry args={[0.8, 1.5, 8]} />
            <meshStandardMaterial color={0xfef08a} roughness={0.7} />
          </mesh>
        </group>
      )}

      {type === 'pepper' && (
        <group>
          {/* Conical bell / chili pepper */}
          <mesh position={[0.22, 0.75, 0.25]} rotation={[2.8, 0.3, 0]} scale={[0.2, 0.45, 0.2]}>
            <coneGeometry args={[1, 1.6, 16]} />
            <primitive object={accentMat} />
          </mesh>
          {/* Green Calyx Cap */}
          <mesh position={[0.22, 0.98, 0.25]} scale={[0.18, 0.06, 0.18]}>
            <cylinderGeometry args={[1.2, 0.8, 0.5, 8]} />
            <primitive object={leafMat} />
          </mesh>
        </group>
      )}

      {type === 'grape' && (
        <group>
          {/* Cluster of violet grape berries */}
          {[
            [0, 0, 0],
            [0.12, -0.1, 0.05],
            [-0.1, -0.08, 0.06],
            [0.05, -0.12, -0.08],
            [-0.07, -0.14, -0.06],
            [0.08, -0.22, 0.02],
            [-0.05, -0.25, 0.04],
            [0, -0.32, 0],
          ].map((pos, idx) => (
            <mesh key={idx} position={[0.25 + pos[0], 0.8 + pos[1], 0.25 + pos[2]]} scale={0.12}>
              <sphereGeometry args={[1, 16, 16]} />
              <primitive object={accentMat} />
            </mesh>
          ))}
        </group>
      )}

      {type === 'strawberry' && (
        <group>
          {/* Red seeded strawberry cone */}
          <mesh position={[0.2, 0.45, 0.3]} rotation={[3.14, 0, 0]} scale={[0.22, 0.32, 0.22]}>
            <coneGeometry args={[1, 1.4, 16]} />
            <primitive object={accentMat} />
          </mesh>
          {/* Green Calyx Star */}
          <mesh position={[0.2, 0.62, 0.3]} scale={[0.2, 0.04, 0.2]}>
            <cylinderGeometry args={[1.2, 0.2, 0.5, 5]} />
            <primitive object={leafMat} />
          </mesh>
        </group>
      )}

      {type === 'rose' && (
        <group>
          {/* Layered Rose Blossom */}
          <mesh position={[0, 1.4, 0]} scale={0.28}>
            <sphereGeometry args={[1, 24, 24]} />
            <primitive object={accentMat} />
          </mesh>
          <mesh position={[0, 1.45, 0]} rotation={[0.4, 0.5, 0]} scale={[0.34, 0.2, 0.34]}>
            <torusGeometry args={[0.7, 0.3, 12, 16]} />
            <primitive object={accentMat} />
          </mesh>
          {/* Subtle thorns on cane */}
          <mesh position={[0.06, 0.7, 0]} rotation={[0, 0, -1]}>
            <coneGeometry args={[0.025, 0.08, 4]} />
            <meshStandardMaterial color={0x881337} />
          </mesh>
          <mesh position={[-0.06, 0.9, 0.02]} rotation={[0, 0, 1]}>
            <coneGeometry args={[0.025, 0.08, 4]} />
            <meshStandardMaterial color={0x881337} />
          </mesh>
        </group>
      )}

      {/* Root Base Pot Plate */}
      <mesh position={[0, 0, 0]} scale={[0.55, 0.06, 0.55]}>
        <cylinderGeometry args={[1, 0.8, 0.5, 24]} />
        <meshStandardMaterial color={0xd1d5db} roughness={0.4} />
      </mesh>
    </group>
  );
};

/**
 * GLB Loader with fallback to ProceduralBotanicalModel
 */
const ModelOrFallback: React.FC<{
  modelPath: string;
  plantType: BotanicalSpecimenProps['type'];
  leafColor?: number;
  accentColor?: number;
  stemColor?: number;
  isHovered?: boolean;
}> = ({ modelPath, plantType, leafColor, accentColor, stemColor, isHovered }) => {
  const [loadedScene, setLoadedScene] = useState<THREE.Group | null>(null);

  useEffect(() => {
    let isMounted = true;
    if (!modelPath) return;

    const loader = new GLTFLoader();
    loader.load(
      modelPath,
      (gltf) => {
        if (isMounted) {
          setLoadedScene(gltf.scene);
        }
      },
      undefined,
      () => {
        // Fallback gracefully without error
        if (isMounted) {
          setLoadedScene(null);
        }
      }
    );

    return () => {
      isMounted = false;
    };
  }, [modelPath]);

  if (loadedScene) {
    return <primitive object={loadedScene} scale={isHovered ? 1.05 : 1} />;
  }

  return (
    <ProceduralBotanicalModel
      type={plantType}
      leafColor={leafColor}
      accentColor={accentColor}
      stemColor={stemColor}
      isHovered={isHovered}
    />
  );
};

export interface Plant3DViewerProps {
  modelPath?: string;
  plantType: BotanicalSpecimenProps['type'];
  leafColor?: number;
  accentColor?: number;
  stemColor?: number;
  interactive?: boolean;
  autoRotate?: boolean;
  className?: string;
  height?: string;
  showControls?: boolean;
  badgeLabel?: string;
}

export const Plant3DViewer: React.FC<Plant3DViewerProps> = ({
  modelPath = '',
  plantType,
  leafColor,
  accentColor,
  stemColor,
  interactive = true,
  autoRotate = true,
  className = '',
  height = 'h-56',
  showControls = true,
  badgeLabel,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [rotating, setRotating] = useState(autoRotate);
  const controlsRef = useRef<any>(null);

  const resetCamera = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  const toggleRotate = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRotating((prev) => !prev);
  };

  return (
    <div
      className={`relative w-full ${height} rounded-2xl overflow-hidden bg-gradient-to-b from-[#f1fcf3]/60 to-[#e5f1e7]/80 border border-[#10b981]/20 select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Soft Studio Ambient Halo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#10b981_0,transparent_70%)] opacity-10 pointer-events-none" />

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0.8, 3.4], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={1.5} color="#ecfdf5" />
        <directionalLight position={[4, 6, 4]} intensity={2.0} color="#ffffff" castShadow />
        <directionalLight position={[-4, 2, -3]} intensity={1.4} color="#4ade80" />
        <pointLight position={[0, 1.2, 2]} intensity={1.5} color="#22c55e" />

        <Suspense fallback={null}>
          <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.25}>
            <ModelOrFallback
              modelPath={modelPath}
              plantType={plantType}
              leafColor={leafColor}
              accentColor={accentColor}
              stemColor={stemColor}
              isHovered={isHovered}
            />
          </Float>
        </Suspense>

        {interactive && (
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            enableZoom={true}
            minDistance={1.8}
            maxDistance={5.0}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI / 1.8}
            autoRotate={rotating}
            autoRotateSpeed={0.8} // Subtle slow botanical rotation
          />
        )}
      </Canvas>

      {/* Top Left Badge */}
      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-md border border-[#10b981]/30 text-[10px] font-mono text-[#006c49] dark:text-[#4edea3] shadow-xs pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
        <span>{badgeLabel || '3D SPECIMEN'}</span>
      </div>

      {/* Controls Overlay */}
      {showControls && (
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 z-10">
          <button
            type="button"
            onClick={toggleRotate}
            title={rotating ? 'Pause rotation' : 'Resume rotation'}
            className="w-7 h-7 rounded-lg bg-white/85 dark:bg-black/50 hover:bg-white text-[#3c4a42] dark:text-[#dae5dc] flex items-center justify-center border border-[#bbcabf]/50 shadow-xs active:scale-95 transition-all cursor-pointer text-xs"
          >
            <span className="material-symbols-outlined text-sm">
              {rotating ? 'pause' : 'play_arrow'}
            </span>
          </button>
          <button
            type="button"
            onClick={resetCamera}
            title="Reset angle"
            className="w-7 h-7 rounded-lg bg-white/85 dark:bg-black/50 hover:bg-white text-[#3c4a42] dark:text-[#dae5dc] flex items-center justify-center border border-[#bbcabf]/50 shadow-xs active:scale-95 transition-all cursor-pointer text-xs"
          >
            <span className="material-symbols-outlined text-sm">restart_alt</span>
          </button>
        </div>
      )}

      {/* Subtle interaction tip */}
      <div className="absolute bottom-2 left-2.5 text-[9px] font-mono text-[#486555] opacity-65 pointer-events-none hidden sm:block">
        Drag to rotate • Scroll to zoom
      </div>
    </div>
  );
};
