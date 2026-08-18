import React, { useRef, useEffect } from 'react';
import { TransformControls } from '@react-three/drei';
import * as THREE from 'three';
import { Transform3D, TransformMode } from '../../core/types';

interface TransformGizmoProps {
  selectedMesh: THREE.Object3D | null;
  mode: TransformMode;
  onTransformChange: (transform: Transform3D) => void;
  onDraggingChange: (isDragging: boolean) => void;
}

export const TransformGizmo: React.FC<TransformGizmoProps> = ({
  selectedMesh,
  mode,
  onTransformChange,
  onDraggingChange,
}) => {
  const transformRef = useRef<any>(null);

  useEffect(() => {
    const controls = transformRef.current;
    if (!controls) return;

    const callback = () => {
      if (selectedMesh) {
        onTransformChange({
          position: [selectedMesh.position.x, selectedMesh.position.y, selectedMesh.position.z],
          rotation: [selectedMesh.rotation.x, selectedMesh.rotation.y, selectedMesh.rotation.z],
          scale: [selectedMesh.scale.x, selectedMesh.scale.y, selectedMesh.scale.z],
        });
      }
    };

    const draggingCallback = (event: any) => {
      onDraggingChange(event.value);
    };

    controls.addEventListener('objectChange', callback);
    controls.addEventListener('dragging-changed', draggingCallback);

    return () => {
      controls.removeEventListener('objectChange', callback);
      controls.removeEventListener('dragging-changed', draggingCallback);
    };
  }, [selectedMesh, onTransformChange, onDraggingChange]);

  if (!selectedMesh) return null;

  return (
    <TransformControls
      ref={transformRef}
      object={selectedMesh}
      mode={mode}
      size={0.8}
      space="world"
    />
  );
};
