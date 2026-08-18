import React, { useState } from 'react';
import {
  Box,
  Circle,
  Cylinder,
  Cone,
  Donut,
  Square,
  Plus,
  Download,
  Trash2,
  Undo,
  Layers,
  Sparkles,
  Github,
  ChevronDown,
  Printer,
} from 'lucide-react';
import { GeometryType } from '../../core/types';

interface TopToolbarProps {
  onAddPrimitive: (type: GeometryType) => void;
  onClearScene: () => void;
  onUndo: () => void;
  canUndo: boolean;
  isWireframeGlobal: boolean;
  onToggleWireframeGlobal: () => void;
  onExport: (format: 'glb' | 'gltf' | 'stl' | 'obj') => void;
  nodesCount: number;
}

export const TopToolbar: React.FC<TopToolbarProps> = ({
  onAddPrimitive,
  onClearScene,
  onUndo,
  canUndo,
  isWireframeGlobal,
  onToggleWireframeGlobal,
  onExport,
  nodesCount,
}) => {
  const [showAddMenu, setShowAddMenu] = useState<boolean>(false);
  const [showExportMenu, setShowExportMenu] = useState<boolean>(false);

  const primitives: Array<{ type: GeometryType; label: string; icon: React.ReactNode }> = [
    { type: 'box', label: 'Cube', icon: <Box className="w-3.5 h-3.5" /> },
    { type: 'sphere', label: 'Sphere', icon: <Circle className="w-3.5 h-3.5" /> },
    { type: 'cylinder', label: 'Cylinder', icon: <Cylinder className="w-3.5 h-3.5" /> },
    { type: 'cone', label: 'Cone', icon: <Cone className="w-3.5 h-3.5" /> },
    { type: 'torus', label: 'Torus (Donut)', icon: <Donut className="w-3.5 h-3.5" /> },
    { type: 'plane', label: 'Ground Plane', icon: <Square className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="h-12 bg-studio-darker border-b border-studio-border px-3 flex items-center justify-between select-none z-30">
      {/* Left: Branding */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-studio-orange to-studio-cyan flex items-center justify-center shadow-md">
            <Box className="w-4 h-4 text-slate-950 font-bold" />
          </div>
          <div>
            <span className="font-mono font-bold text-sm tracking-tight text-white flex items-center gap-1.5">
              SpatialForge <span className="text-[10px] text-studio-orange font-normal">3D Studio</span>
            </span>
          </div>
        </div>

        <div className="h-4 w-px bg-studio-border mx-1" />

        {/* Add Primitive Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowAddMenu(!showAddMenu)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-studio-panel border border-studio-border text-xs font-medium text-slate-200 hover:text-white hover:bg-studio-hover transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-studio-cyan" />
            <span>Add Mesh</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showAddMenu && (
            <div
              className="absolute left-0 top-10 w-44 bg-studio-dark border border-studio-border rounded-xl shadow-2xl p-1.5 space-y-1 z-50 animate-in fade-in zoom-in-95"
              onMouseLeave={() => setShowAddMenu(false)}
            >
              {primitives.map((p) => (
                <button
                  key={p.type}
                  onClick={() => {
                    onAddPrimitive(p.type);
                    setShowAddMenu(false);
                  }}
                  className="w-full flex items-center space-x-2 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-studio-accent/20 transition-colors text-left"
                >
                  <span className="text-studio-cyan">{p.icon}</span>
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Undo & Clear Scene */}
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="p-1.5 rounded-lg bg-studio-panel border border-studio-border text-slate-300 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Undo [Ctrl+Z]"
        >
          <Undo className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onClearScene}
          disabled={nodesCount === 0}
          className="p-1.5 rounded-lg bg-studio-panel border border-studio-border text-rose-400 hover:bg-rose-500/20 disabled:opacity-30 disabled:pointer-events-none transition-colors"
          title="Clear Entire 3D Scene"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Right: Shading & Export */}
      <div className="flex items-center space-x-2">
        {/* Wireframe View Toggle */}
        <button
          onClick={onToggleWireframeGlobal}
          className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-all ${
            isWireframeGlobal
              ? 'bg-purple-500/20 border-purple-400 text-purple-300'
              : 'bg-studio-panel border-studio-border text-slate-400 hover:text-white'
          }`}
          title="Toggle Global Wireframe"
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Wireframe</span>
        </button>

        {/* Export 3D File Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            disabled={nodesCount === 0}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-studio-orange to-amber-500 text-slate-950 font-bold text-xs hover:opacity-95 disabled:opacity-30 disabled:pointer-events-none transition-all shadow-md"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export 3D</span>
            <ChevronDown className="w-3 h-3 text-slate-900" />
          </button>

          {showExportMenu && (
            <div
              className="absolute right-0 top-10 w-52 bg-studio-dark border border-studio-border rounded-xl shadow-2xl p-1.5 space-y-1 z-50 animate-in fade-in zoom-in-95"
              onMouseLeave={() => setShowExportMenu(false)}
            >
              <button
                onClick={() => {
                  onExport('glb');
                  setShowExportMenu(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-white hover:bg-studio-hover transition-colors"
              >
                <span>Binary .GLB</span>
                <span className="text-[10px] font-mono text-studio-cyan">Web / Games</span>
              </button>

              <button
                onClick={() => {
                  onExport('gltf');
                  setShowExportMenu(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-white hover:bg-studio-hover transition-colors"
              >
                <span>JSON .GLTF</span>
                <span className="text-[10px] font-mono text-slate-400">Three.js</span>
              </button>

              <button
                onClick={() => {
                  onExport('stl');
                  setShowExportMenu(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-white hover:bg-studio-hover transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5 text-studio-orange" />
                  .STL Format
                </span>
                <span className="text-[10px] font-mono text-studio-orange">3D Printing</span>
              </button>

              <button
                onClick={() => {
                  onExport('obj');
                  setShowExportMenu(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-slate-200 hover:text-white hover:bg-studio-hover transition-colors"
              >
                <span>Wavefront .OBJ</span>
                <span className="text-[10px] font-mono text-slate-400">Blender / Maya</span>
              </button>
            </div>
          )}
        </div>

        {/* GitHub Link */}
        <a
          href="https://github.com/Navaneeth1324/spatial-forge"
          target="_blank"
          rel="noreferrer"
          className="p-1.5 rounded-lg bg-studio-panel border border-studio-border text-slate-400 hover:text-white transition-colors"
          title="View on GitHub"
        >
          <Github className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
};
