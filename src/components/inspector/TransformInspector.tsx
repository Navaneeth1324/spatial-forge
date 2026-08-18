import React from 'react';
import { Move, RotateCw, Maximize2, RotateCcw } from 'lucide-react';
import { SceneNode, Transform3D, TransformMode } from '../../core/types';

interface TransformInspectorProps {
  selectedNode: SceneNode | null;
  transformMode: TransformMode;
  onSetTransformMode: (mode: TransformMode) => void;
  onUpdateTransform: (transform: Transform3D) => void;
  isDarkMode: boolean;
}

export const TransformInspector: React.FC<TransformInspectorProps> = ({
  selectedNode,
  transformMode,
  onSetTransformMode,
  onUpdateTransform,
  isDarkMode,
}) => {
  if (!selectedNode) {
    return (
      <div className="p-4 text-center text-xs text-slate-400 font-mono">
        Select an object in the viewport to inspect its X, Y, Z coordinates.
      </div>
    );
  }

  const { position, rotation, scale } = selectedNode.transform;

  // Convert radians to degrees for human-readable display
  const radToDeg = (rad: number) => Math.round((rad * 180) / Math.PI);
  const degToRad = (deg: number) => (deg * Math.PI) / 180;

  const handlePosChange = (axisIdx: number, val: number) => {
    const nextPos: [number, number, number] = [...position];
    nextPos[axisIdx] = val;
    onUpdateTransform({ position: nextPos, rotation, scale });
  };

  const handleRotChange = (axisIdx: number, degVal: number) => {
    const nextRot: [number, number, number] = [...rotation];
    nextRot[axisIdx] = degToRad(degVal);
    onUpdateTransform({ position, rotation: nextRot, scale });
  };

  const handleScaleChange = (axisIdx: number, val: number) => {
    const nextScale: [number, number, number] = [...scale];
    nextScale[axisIdx] = Math.max(0.01, val);
    onUpdateTransform({ position, rotation, scale: nextScale });
  };

  const resetTransforms = () => {
    onUpdateTransform({
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
    });
  };

  return (
    <div className="p-3 space-y-3.5 select-none">
      {/* Gizmo Mode Switcher */}
      <div className={`flex items-center justify-between pb-2 border-b ${isDarkMode ? 'border-studio-border/50' : 'border-slate-200'}`}>
        <span
          className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
            isDarkMode ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          Transform Gizmo
        </span>
        <div
          className={`flex items-center space-x-1 p-1 rounded-lg border ${
            isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            onClick={() => onSetTransformMode('translate')}
            className={`p-1.5 rounded text-xs transition-all ${
              transformMode === 'translate'
                ? isDarkMode
                  ? 'bg-studio-accent text-white shadow-sm'
                  : 'bg-white text-blue-600 shadow-sm border border-slate-200 font-bold'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            title="Translate (Move) [G]"
          >
            <Move className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onSetTransformMode('rotate')}
            className={`p-1.5 rounded text-xs transition-all ${
              transformMode === 'rotate'
                ? isDarkMode
                  ? 'bg-studio-accent text-white shadow-sm'
                  : 'bg-white text-blue-600 shadow-sm border border-slate-200 font-bold'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            title="Rotate [R]"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onSetTransformMode('scale')}
            className={`p-1.5 rounded text-xs transition-all ${
              transformMode === 'scale'
                ? isDarkMode
                  ? 'bg-studio-accent text-white shadow-sm'
                  : 'bg-white text-blue-600 shadow-sm border border-slate-200 font-bold'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            title="Scale (Resize) [S]"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 1. Position X, Y, Z */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center justify-between">
          <span>Position (m)</span>
          <span className="text-[9px] font-normal">X / Y / Z</span>
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-red-500/20 text-red-600 px-1.5 py-1 text-[10px] font-mono font-bold">X</span>
            <input
              type="number"
              step="0.1"
              value={Number(position[0].toFixed(2))}
              onChange={(e) => handlePosChange(0, parseFloat(e.target.value) || 0)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-green-500/20 text-green-600 px-1.5 py-1 text-[10px] font-mono font-bold">Y</span>
            <input
              type="number"
              step="0.1"
              value={Number(position[1].toFixed(2))}
              onChange={(e) => handlePosChange(1, parseFloat(e.target.value) || 0)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-blue-500/20 text-blue-600 px-1.5 py-1 text-[10px] font-mono font-bold">Z</span>
            <input
              type="number"
              step="0.1"
              value={Number(position[2].toFixed(2))}
              onChange={(e) => handlePosChange(2, parseFloat(e.target.value) || 0)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
        </div>
      </div>

      {/* 2. Rotation X, Y, Z (in degrees) */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center justify-between">
          <span>Rotation (deg)</span>
          <span className="text-[9px] font-normal">Euler</span>
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-red-500/20 text-red-600 px-1.5 py-1 text-[10px] font-mono font-bold">X</span>
            <input
              type="number"
              step="5"
              value={radToDeg(rotation[0])}
              onChange={(e) => handleRotChange(0, parseFloat(e.target.value) || 0)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-green-500/20 text-green-600 px-1.5 py-1 text-[10px] font-mono font-bold">Y</span>
            <input
              type="number"
              step="5"
              value={radToDeg(rotation[1])}
              onChange={(e) => handleRotChange(1, parseFloat(e.target.value) || 0)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-blue-500/20 text-blue-600 px-1.5 py-1 text-[10px] font-mono font-bold">Z</span>
            <input
              type="number"
              step="5"
              value={radToDeg(rotation[2])}
              onChange={(e) => handleRotChange(2, parseFloat(e.target.value) || 0)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
        </div>
      </div>

      {/* 3. Scale X, Y, Z */}
      <div className="space-y-1.5">
        <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider flex items-center justify-between">
          <span>Scale</span>
          <span className="text-[9px] font-normal">Factor</span>
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-red-500/20 text-red-600 px-1.5 py-1 text-[10px] font-mono font-bold">X</span>
            <input
              type="number"
              step="0.1"
              value={Number(scale[0].toFixed(2))}
              onChange={(e) => handleScaleChange(0, parseFloat(e.target.value) || 1)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-green-500/20 text-green-600 px-1.5 py-1 text-[10px] font-mono font-bold">Y</span>
            <input
              type="number"
              step="0.1"
              value={Number(scale[1].toFixed(2))}
              onChange={(e) => handleScaleChange(1, parseFloat(e.target.value) || 1)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
          <div className={`flex items-center rounded-md border overflow-hidden ${isDarkMode ? 'bg-studio-darkest border-studio-border' : 'bg-slate-50 border-slate-200'}`}>
            <span className="bg-blue-500/20 text-blue-600 px-1.5 py-1 text-[10px] font-mono font-bold">Z</span>
            <input
              type="number"
              step="0.1"
              value={Number(scale[2].toFixed(2))}
              onChange={(e) => handleScaleChange(2, parseFloat(e.target.value) || 1)}
              className={`w-full bg-transparent px-1.5 py-1 text-xs font-mono focus:outline-none ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}
            />
          </div>
        </div>
      </div>

      {/* Reset button */}
      <button
        onClick={resetTransforms}
        className={`w-full flex items-center justify-center space-x-1.5 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
          isDarkMode
            ? 'bg-studio-panel border-studio-border text-slate-300 hover:text-white hover:bg-studio-hover'
            : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-200'
        }`}
      >
        <RotateCcw className="w-3 h-3 text-orange-500" />
        <span>Reset Transforms</span>
      </button>
    </div>
  );
};
