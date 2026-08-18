import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SceneNode, GeometryType, Transform3D, TransformMode, CameraPreset, MaterialProperties } from './core/types';
import { MeshSynthesizer } from './core/ai/MeshSynthesizer';
import { SceneExporter } from './core/exporters/SceneExporter';
import { TopToolbar } from './components/ui/TopToolbar';
import { SceneOutliner } from './components/outliner/SceneOutliner';
import { TransformInspector } from './components/inspector/TransformInspector';
import { MaterialEditor } from './components/inspector/MaterialEditor';
import { AICopilotChat } from './components/copilot/AICopilotChat';
import { Viewport3D } from './components/viewport/Viewport3D';

export function App() {
  const sceneGroupRef = useRef<THREE.Group | null>(null);

  // Default to Light Studio Mode
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Initialize with a default futuristic Sci-Fi ship
  const initialData = MeshSynthesizer.synthesizeFromPrompt('spaceship');
  const [nodes, setNodes] = useState<SceneNode[]>(initialData.nodes);
  const [selectedId, setSelectedId] = useState<string | null>(initialData.nodes[0]?.id || null);
  const [transformMode, setTransformMode] = useState<TransformMode>('translate');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('perspective');
  const [isWireframeGlobal, setIsWireframeGlobal] = useState<boolean>(false);
  const [history, setHistory] = useState<SceneNode[][]>([]);

  const selectedNode = nodes.find((n) => n.id === selectedId) || null;

  // Push state to history for Undo
  const saveStateToHistory = (newNodes: SceneNode[]) => {
    setHistory((prev) => [...prev.slice(-20), nodes]);
    setNodes(newNodes);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setNodes(previous);
    if (selectedId && !previous.some((n) => n.id === selectedId)) {
      setSelectedId(previous[0]?.id || null);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        handleUndo();
      } else if (e.key === 'g' || e.key === 'G') {
        setTransformMode('translate');
      } else if (e.key === 'r' || e.key === 'R') {
        setTransformMode('rotate');
      } else if (e.key === 's' || e.key === 'S') {
        setTransformMode('scale');
      } else if (e.key === 'Delete' || e.key === 'Backspace' || e.key === 'x' || e.key === 'X') {
        if (selectedId) {
          handleDeleteNode(selectedId);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, history, nodes]);

  // Node CRUD operations
  const handleAddPrimitive = (type: GeometryType) => {
    const newNode = MeshSynthesizer.createPrimitive(type, [0, 1.0, 0]);
    saveStateToHistory([...nodes, newNode]);
    setSelectedId(newNode.id);
  };

  const handleAddGeneratedNodes = (newNodes: SceneNode[]) => {
    saveStateToHistory(newNodes);
    setSelectedId(newNodes[0]?.id || null);
  };

  const handleClearScene = () => {
    saveStateToHistory([]);
    setSelectedId(null);
  };

  const handleDeleteNode = (id: string) => {
    const next = nodes.filter((n) => n.id !== id);
    saveStateToHistory(next);
    if (selectedId === id) {
      setSelectedId(next[0]?.id || null);
    }
  };

  const handleDuplicateNode = (id: string) => {
    const target = nodes.find((n) => n.id === id);
    if (!target) return;

    const cloned: SceneNode = {
      ...target,
      id: MeshSynthesizer.genId(target.type),
      name: `${target.name}_Copy`,
      transform: {
        ...target.transform,
        position: [
          target.transform.position[0] + 0.5,
          target.transform.position[1],
          target.transform.position[2] + 0.5,
        ],
      },
    };

    saveStateToHistory([...nodes, cloned]);
    setSelectedId(cloned.id);
  };

  const handleToggleVisibility = (id: string) => {
    setNodes(nodes.map((n) => (n.id === id ? { ...n, visible: !n.visible } : n)));
  };

  const handleToggleLock = (id: string) => {
    setNodes(nodes.map((n) => (n.id === id ? { ...n, locked: !n.locked } : n)));
  };

  const handleRenameNode = (id: string, newName: string) => {
    setNodes(nodes.map((n) => (n.id === id ? { ...n, name: newName } : n)));
  };

  const handleTransformNode = (id: string, transform: Transform3D) => {
    setNodes(nodes.map((n) => (n.id === id ? { ...n, transform } : n)));
  };

  const handleUpdateMaterial = (material: MaterialProperties) => {
    if (!selectedId) return;
    setNodes(nodes.map((n) => (n.id === selectedId ? { ...n, material } : n)));
  };

  const handleExport = (format: 'glb' | 'gltf' | 'stl' | 'obj') => {
    if (!sceneGroupRef.current) return;

    if (format === 'glb') {
      SceneExporter.exportGLTF(sceneGroupRef.current, 'spatial-model.glb', true);
    } else if (format === 'gltf') {
      SceneExporter.exportGLTF(sceneGroupRef.current, 'spatial-model.gltf', false);
    } else if (format === 'stl') {
      SceneExporter.exportSTL(sceneGroupRef.current, 'spatial-model.stl');
    } else if (format === 'obj') {
      SceneExporter.exportOBJ(sceneGroupRef.current, 'spatial-model.obj');
    }
  };

  return (
    <div
      className={`w-screen h-screen flex flex-col overflow-hidden font-sans transition-colors ${
        isDarkMode ? 'theme-dark bg-studio-darkest text-slate-200' : 'theme-light bg-slate-100 text-slate-800'
      }`}
    >
      {/* Top Menu & Tools Bar */}
      <TopToolbar
        onAddPrimitive={handleAddPrimitive}
        onClearScene={handleClearScene}
        onUndo={handleUndo}
        canUndo={history.length > 0}
        isWireframeGlobal={isWireframeGlobal}
        onToggleWireframeGlobal={() => setIsWireframeGlobal(!isWireframeGlobal)}
        onExport={handleExport}
        nodesCount={nodes.length}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      {/* Main Studio Workspace (Left Outliner, Center 3D Viewport, Right Properties) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Blender-Style Scene Hierarchy Outliner */}
        <SceneOutliner
          nodes={nodes}
          selectedId={selectedId}
          onSelectNode={setSelectedId}
          onToggleVisibility={handleToggleVisibility}
          onToggleLock={handleToggleLock}
          onDeleteNode={handleDeleteNode}
          onDuplicateNode={handleDuplicateNode}
          onRenameNode={handleRenameNode}
          isDarkMode={isDarkMode}
        />

        {/* Center: 3D Viewport */}
        <div className="flex-1 relative flex flex-col">
          <Viewport3D
            nodes={nodes}
            selectedId={selectedId}
            onSelectNode={setSelectedId}
            transformMode={transformMode}
            onTransformNode={handleTransformNode}
            sceneRef={sceneGroupRef}
            cameraPreset={cameraPreset}
            onSetCameraPreset={setCameraPreset}
            isWireframeGlobal={isWireframeGlobal}
            isDarkMode={isDarkMode}
          />
        </div>

        {/* Right: Coordinate & Transform Inspector + PBR Material Lab */}
        <div
          className={`w-72 h-full border-l flex flex-col overflow-y-auto transition-colors ${
            isDarkMode ? 'bg-studio-darker border-studio-border' : 'bg-white border-slate-200'
          }`}
        >
          <TransformInspector
            selectedNode={selectedNode}
            transformMode={transformMode}
            onSetTransformMode={setTransformMode}
            onUpdateTransform={(transform) => {
              if (selectedId) handleTransformNode(selectedId, transform);
            }}
            isDarkMode={isDarkMode}
          />

          <MaterialEditor
            selectedNode={selectedNode}
            onUpdateMaterial={handleUpdateMaterial}
            isDarkMode={isDarkMode}
          />
        </div>
      </div>

      {/* Bottom: AI 3D Copilot & Mesh Synthesizer Console */}
      <AICopilotChat
        onAddGeneratedNodes={handleAddGeneratedNodes}
        onClearScene={handleClearScene}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}

export default App;
