export type GeometryType =
  | 'box'
  | 'sphere'
  | 'cylinder'
  | 'cone'
  | 'torus'
  | 'plane'
  | 'capsule'
  | 'dodecahedron'
  | 'compound';

export interface MaterialProperties {
  color: string;
  metalness: number;
  roughness: number;
  transmission: number; // For glass/acrylic materials
  clearcoat: number;
  emission: string;
  emissionIntensity: number;
  wireframe: boolean;
}

export interface Transform3D {
  position: [number, number, number]; // [x, y, z]
  rotation: [number, number, number]; // [rotX, rotY, rotZ] in radians
  scale: [number, number, number]; // [scaleX, scaleY, scaleZ]
}

export interface SceneNode {
  id: string;
  name: string;
  type: GeometryType;
  params?: Record<string, number | boolean | string>;
  transform: Transform3D;
  material: MaterialProperties;
  children?: SceneNode[];
  visible: boolean;
  locked: boolean;
  parentId?: string | null;
}

export type TransformMode = 'translate' | 'rotate' | 'scale';

export type CameraPreset = 'perspective' | 'top' | 'front' | 'right' | 'isometric';

export interface AIPromptResponse {
  name: string;
  description: string;
  nodes: SceneNode[];
}
