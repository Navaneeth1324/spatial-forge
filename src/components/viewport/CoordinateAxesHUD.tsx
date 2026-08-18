import React from 'react';
import { CameraPreset } from '../../core/types';

interface CoordinateAxesHUDProps {
  onSetCameraPreset: (preset: CameraPreset) => void;
}

export const CoordinateAxesHUD: React.FC<CoordinateAxesHUDProps> = ({ onSetCameraPreset }) => {
  return (
    <div className="absolute top-4 right-4 z-20 flex flex-col items-end space-y-2 pointer-events-auto">
      {/* 3D Coordinate Axis Indicator Bubble */}
      <div className="bg-studio-dark/90 backdrop-blur-md p-2 rounded-2xl border border-studio-border shadow-xl flex items-center space-x-2">
        <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider pl-1">
          Views
        </span>

        <button
          onClick={() => onSetCameraPreset('top')}
          className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400 text-blue-400 font-mono text-xs font-bold hover:bg-blue-500/40 transition-all"
          title="Top View (Z-Up)"
        >
          Z
        </button>

        <button
          onClick={() => onSetCameraPreset('front')}
          className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 font-mono text-xs font-bold hover:bg-emerald-500/40 transition-all"
          title="Front View (Y-Up)"
        >
          Y
        </button>

        <button
          onClick={() => onSetCameraPreset('right')}
          className="w-6 h-6 rounded-full bg-rose-500/20 border border-rose-400 text-rose-400 font-mono text-xs font-bold hover:bg-rose-500/40 transition-all"
          title="Right View (X-Up)"
        >
          X
        </button>

        <button
          onClick={() => onSetCameraPreset('isometric')}
          className="px-2 py-0.5 rounded-lg bg-studio-panel border border-studio-border text-slate-300 font-mono text-[10px] hover:text-white hover:border-studio-accent transition-all"
          title="Isometric Perspective"
        >
          ISO
        </button>
      </div>

      {/* Axis Color Key */}
      <div className="flex items-center space-x-2 text-[10px] font-mono bg-studio-dark/80 px-2 py-0.5 rounded-lg border border-studio-border/50 text-slate-400">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-red-500" /> X
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-green-500" /> Y
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-blue-500" /> Z
        </span>
      </div>
    </div>
  );
};
