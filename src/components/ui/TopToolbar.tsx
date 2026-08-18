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
  Sun,
  Moon,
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
  isDarkMode: boolean;
  onToggleTheme: () => void;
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
  isDarkMode,
  onToggleTheme,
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
    <header
      className={`h-12 border-b px-3 flex items-center justify-between select-none z-30 transition-colors ${
        isDarkMode
          ? 'bg-studio-darker border-studio-border text-slate-200'
          : 'bg-white border-slate-200 text-slate-800 shadow-sm'
      }`}
    >
      {/* Left: Branding & Add Primitives */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-orange-500 to-cyan-500 flex items-center justify-center shadow-md">
            <Box className="w-4 h-4 text-white font-bold" />
          </div>
          <div>
            <span
              className={`font-mono font-bold text-sm tracking-tight flex items-center gap-1.5 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              SpatialForge <span className="text-[10px] text-orange-500 font-normal">3D Studio</span>
            </span>
          </div>
        </div>

        <div className={`h-4 w-px mx-1 ${isDarkMode ? 'bg-studio-border' : 'bg-slate-200'}`} />

        {/* Add Primitive Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowAddMenu(!showAddMenu)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
              isDarkMode
                ? 'bg-studio-panel border-studio-border text-slate-200 hover:text-white hover:bg-studio-hover'
                : 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-950 hover:bg-slate-200'
            }`}
          >
            <Plus className="w-3.5 h-3.5 text-cyan-500" />
            <span>Add Mesh</span>
            <ChevronDown className="w-3 h-3 opacity-60" />
          </button>

          {showAddMenu && (
            <div
              className={`absolute left-0 top-10 w-44 border rounded-xl shadow-2xl p-1.5 space-y-1 z-50 animate-in fade-in zoom-in-95 ${
                isDarkMode
                  ? 'bg-studio-dark border-studio-border text-slate-200'
                  : 'bg-white border-slate-200 text-slate-800 shadow-xl'
              }`}
              onMouseLeave={() => setShowAddMenu(false)}
            >
              {primitives.map((p) => (
                <button
                  key={p.type}
                  onClick={() => {
                    onAddPrimitive(p.type);
                    setShowAddMenu(false);
                  }}
                  className={`w-full flex items-center space-x-2 px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left ${
                    isDarkMode
                      ? 'hover:bg-studio-hover hover:text-white'
                      : 'hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="text-cyan-500">{p.icon}</span>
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
          className={`p-1.5 rounded-lg border transition-colors disabled:opacity-30 disabled:pointer-events-none ${
            isDarkMode
              ? 'bg-studio-panel border-studio-border text-slate-300 hover:text-white'
              : 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
          }`}
          title="Undo [Ctrl+Z]"
        >
          <Undo className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onClearScene}
          disabled={nodesCount === 0}
          className={`p-1.5 rounded-lg border text-rose-500 hover:bg-rose-500/10 disabled:opacity-30 disabled:pointer-events-none transition-colors ${
            isDarkMode ? 'bg-studio-panel border-studio-border' : 'bg-slate-100 border-slate-300'
          }`}
          title="Clear Entire 3D Scene"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Right: Theme Toggle & Export */}
      <div className="flex items-center space-x-2">
        {/* Light / Dark Mode Toggle */}
        <button
          onClick={onToggleTheme}
          className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-all ${
            isDarkMode
              ? 'bg-studio-panel border-studio-border text-amber-400 hover:text-amber-300'
              : 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-950 hover:bg-slate-200'
          }`}
          title={isDarkMode ? 'Switch to Light Studio Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{isDarkMode ? 'Light' : 'Dark'}</span>
        </button>

        {/* Wireframe View Toggle */}
        <button
          onClick={onToggleWireframeGlobal}
          className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-all ${
            isWireframeGlobal
              ? 'bg-purple-500/20 border-purple-400 text-purple-600 font-bold'
              : isDarkMode
              ? 'bg-studio-panel border-studio-border text-slate-400 hover:text-white'
              : 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900'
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
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs hover:opacity-95 disabled:opacity-30 disabled:pointer-events-none transition-all shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export 3D</span>
            <ChevronDown className="w-3 h-3 text-white" />
          </button>

          {showExportMenu && (
            <div
              className={`absolute right-0 top-10 w-52 border rounded-xl shadow-2xl p-1.5 space-y-1 z-50 animate-in fade-in zoom-in-95 ${
                isDarkMode
                  ? 'bg-studio-dark border-studio-border text-slate-200'
                  : 'bg-white border-slate-200 text-slate-800 shadow-xl'
              }`}
              onMouseLeave={() => setShowExportMenu(false)}
            >
              <button
                onClick={() => {
                  onExport('glb');
                  setShowExportMenu(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                  isDarkMode ? 'hover:bg-studio-hover hover:text-white' : 'hover:bg-slate-100'
                }`}
              >
                <span>Binary .GLB</span>
                <span className="text-[10px] font-mono text-cyan-500">Web / Games</span>
              </button>

              <button
                onClick={() => {
                  onExport('gltf');
                  setShowExportMenu(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                  isDarkMode ? 'hover:bg-studio-hover hover:text-white' : 'hover:bg-slate-100'
                }`}
              >
                <span>JSON .GLTF</span>
                <span className="text-[10px] font-mono opacity-60">Three.js</span>
              </button>

              <button
                onClick={() => {
                  onExport('stl');
                  setShowExportMenu(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                  isDarkMode ? 'hover:bg-studio-hover hover:text-white' : 'hover:bg-slate-100'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5 text-orange-500" />
                  .STL Format
                </span>
                <span className="text-[10px] font-mono text-orange-500 font-bold">3D Printing</span>
              </button>

              <button
                onClick={() => {
                  onExport('obj');
                  setShowExportMenu(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                  isDarkMode ? 'hover:bg-studio-hover hover:text-white' : 'hover:bg-slate-100'
                }`}
              >
                <span>Wavefront .OBJ</span>
                <span className="text-[10px] font-mono opacity-60">Blender / Maya</span>
              </button>
            </div>
          )}
        </div>

        {/* GitHub Link */}
        <a
          href="https://github.com/Navaneeth1324/spatial-forge"
          target="_blank"
          rel="noreferrer"
          className={`p-1.5 rounded-lg border transition-colors ${
            isDarkMode
              ? 'bg-studio-panel border-studio-border text-slate-400 hover:text-white'
              : 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900'
          }`}
          title="View on GitHub"
        >
          <Github className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
};
