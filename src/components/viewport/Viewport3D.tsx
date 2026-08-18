import React, { useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import { SceneNode, TransformMode, Transform3D, CameraPreset } from '../../core/types';
import { TransformGizmo } from './TransformGizmo';
import { CoordinateAxesHUD } from './CoordinateAxesHUD';

interface Viewport3DProps {
  nodes: SceneNode[];
  selectedId: string | null;
  onSelectNode: (id: string | null) => void;
  transformMode: TransformMode;
  onTransformNode: (id: string, transform: Transform3D) => void;
  sceneRef: React.MutableRefObject<THREE.Group | null>;
  cameraPreset: CameraPreset;
  onSetCameraPreset: (preset: CameraPreset) => void;
  isWireframeGlobal: boolean;
  isDarkMode: boolean;
}

// Single Rendered 3D Mesh
const MeshRenderer: React.FC<{
  node: SceneNode;
  isSelected: boolean;
  onSelect: () => void;
  onMeshMount: (mesh: THREE.Object3D | null) => void;
  isWireframeGlobal: boolean;
}> = ({ node, isSelected, onSelect, onMeshMount, isWireframeGlobal }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (isSelected) {
      onMeshMount(meshRef.current);
    }
  }, [isSelected, onMeshMount]);

  if (!node.visible) return null;

  const mat = node.material;

  const renderGeometry = () => {
    switch (node.type) {
      case 'box':
        return <boxGeometry args={[1, 1, 1]} />;
      case 'sphere':
        return <sphereGeometry args={[0.5, 32, 32]} />;
      case 'cylinder':
        return <cylinderGeometry args={[0.5, 0.5, 1, 32]} />;
      case 'cone':
        return <coneGeometry args={[0.5, 1, 32]} />;
      case 'torus':
        return <torusGeometry args={[0.5, 0.2, 16, 32]} />;
      case 'plane':
        return <planeGeometry args={[1, 1]} />;
      case 'capsule':
        return <capsuleGeometry args={[0.3, 0.6, 4, 16]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[0.6, 0]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={node.transform.position}
      rotation={node.transform.rotation}
      scale={node.transform.scale}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      castShadow
      receiveShadow
    >
      {renderGeometry()}

      <meshPhysicalMaterial
        color={mat.color}
        metalness={mat.metalness}
        roughness={mat.roughness}
        transmission={mat.transmission}
        clearcoat={mat.clearcoat}
        emissive={mat.emission}
        emissiveIntensity={mat.emissionIntensity}
        wireframe={isWireframeGlobal || mat.wireframe}
        toneMapped={false}
      />

      {/* Selection Outline */}
      {isSelected && (
        <lineSegments>
          <edgesGeometry args={[meshRef.current?.geometry || new THREE.BoxGeometry(1, 1, 1)]} />
          <lineBasicMaterial color="#f97316" linewidth={2} />
        </lineSegments>
      )}
    </mesh>
  );
};

export const Viewport3D: React.FC<Viewport3DProps> = ({
  nodes,
  selectedId,
  onSelectNode,
  transformMode,
  onTransformNode,
  sceneRef,
  cameraPreset,
  onSetCameraPreset,
  isWireframeGlobal,
  isDarkMode,
}) => {
  const [selectedMesh, setSelectedMesh] = useState<THREE.Object3D | null>(null);
  const [isDraggingGizmo, setIsDraggingGizmo] = useState<boolean>(false);
  const orbitControlsRef = useRef<any>(null);

  // Update camera presets
  useEffect(() => {
    const controls = orbitControlsRef.current;
    if (!controls) return;

    if (cameraPreset === 'top') {
      controls.object.position.set(0, 10, 0.001);
      controls.target.set(0, 0, 0);
    } else if (cameraPreset === 'front') {
      controls.object.position.set(0, 0, 10);
      controls.target.set(0, 0, 0);
    } else if (cameraPreset === 'right') {
      controls.object.position.set(10, 0, 0);
      controls.target.set(0, 0, 0);
    } else if (cameraPreset === 'isometric') {
      controls.object.position.set(6, 6, 6);
      controls.target.set(0, 0, 0);
    }
    controls.update();
  }, [cameraPreset]);

  return (
    <div
      className={`relative w-full h-full overflow-hidden transition-colors ${
        isDarkMode ? 'bg-[#121316]' : 'bg-[#e2e8f0]'
      }`}
    >
      {/* 3D Orientation Axes & View Presets HUD */}
      <CoordinateAxesHUD onSetCameraPreset={onSetCameraPreset} isDarkMode={isDarkMode} />

      <Canvas
        shadows
        camera={{ position: [5, 4, 6], fov: 45 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
        onPointerMissed={() => onSelectNode(null)}
      >
        {/* Studio Lighting */}
        <ambientLight intensity={isDarkMode ? 0.6 : 0.9} />
        <directionalLight
          position={[8, 14, 8]}
          intensity={isDarkMode ? 1.5 : 1.8}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight
          position={[-8, -5, -8]}
          intensity={0.6}
          color={isDarkMode ? '#4d78cc' : '#94a3b8'}
        />

        {/* Clean Ground Grid */}
        <Grid
          position={[0, -0.01, 0]}
          args={[30, 30]}
          cellSize={0.5}
          cellThickness={0.8}
          cellColor={isDarkMode ? '#333842' : '#cbd5e1'}
          sectionSize={2.5}
          sectionThickness={1.2}
          sectionColor={isDarkMode ? '#4d78cc' : '#64748b'}
          fadeDistance={25}
          fadeStrength={1.5}
        />

        {/* Master Scene Group */}
        <group ref={sceneRef}>
          {nodes.map((node) => (
            <MeshRenderer
              key={node.id}
              node={node}
              isSelected={node.id === selectedId}
              onSelect={() => onSelectNode(node.id)}
              onMeshMount={(mesh) => {
                if (node.id === selectedId) {
                  setSelectedMesh(mesh);
                }
              }}
              isWireframeGlobal={isWireframeGlobal}
            />
          ))}
        </group>

        {/* Interactive Transform Gizmo (Translate, Rotate, Scale) */}
        {selectedId && (
          <TransformGizmo
            selectedMesh={selectedMesh}
            mode={transformMode}
            onTransformChange={(transform) => onTransformNode(selectedId, transform)}
            onDraggingChange={setIsDraggingGizmo}
          />
        )}

        {/* Camera Orbit Controls */}
        <OrbitControls
          ref={orbitControlsRef}
          enabled={!isDraggingGizmo}
          makeDefault
          dampingFactor={0.05}
        />
      </Canvas>
    </div>
  );
};
