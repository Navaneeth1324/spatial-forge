import React from 'react';
import { CameraPreset } from '../../core/types';

interface CoordinateAxesHUDProps {
  onSetCameraPreset: (preset: CameraPreset) => void;
  isDarkMode: boolean;
}

export const CoordinateAxesHUD: React.FC<CoordinateAxesHUDProps> = ({ onSetCameraPreset, isDarkMode }) => {
  return (
    <div className="absolute top-4 right-4 z-20 flex flex-col items-end space-y-2 pointer-events-auto">
      {/* 3D Coordinate Axis Indicator Bubble */}
      <div
        className={`p-2 rounded-2xl border shadow-xl flex items-center space-x-2 transition-colors ${
          isDarkMode
            ? 'bg-studio-dark/90 backdrop-blur-md border-studio-border'
            : 'bg-white/90 backdrop-blur-md border-slate-200 shadow-md'
        }`}
      >
        <span
          className={`text-[10px] font-mono font-bold uppercase tracking-wider pl-1 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          Views
        </span>

        <button
          onClick={() => onSetCameraPreset('top')}
          className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500 text-blue-600 font-mono text-xs font-bold hover:bg-blue-500/30 transition-all"
          title="Top View (Z-Up)"
        >
          Z
        </button>

        <button
          onClick={() => onSetCameraPreset('front')}
          className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-600 font-mono text-xs font-bold hover:bg-emerald-500/30 transition-all"
          title="Front View (Y-Up)"
        >
          Y
        </button>

        <button
          onClick={() => onSetCameraPreset('right')}
          className="w-6 h-6 rounded-full bg-rose-500/20 border border-rose-500 text-rose-600 font-mono text-xs font-bold hover:bg-rose-500/30 transition-all"
          title="Right View (X-Up)"
        >
          X
        </button>

        <button
          onClick={() => onSetCameraPreset('isometric')}
          className={`px-2 py-0.5 rounded-lg border font-mono text-[10px] transition-all ${
            isDarkMode
              ? 'bg-studio-panel border-studio-border text-slate-300 hover:text-white'
              : 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-950'
          }`}
          title="Isometric Perspective"
        >
          ISO
        </button>
      </div>

      {/* Axis Color Key */}
      <div
        className={`flex items-center space-x-2 text-[10px] font-mono px-2 py-0.5 rounded-lg border ${
          isDarkMode
            ? 'bg-studio-dark/80 border-studio-border/50 text-slate-400'
            : 'bg-white/80 border-slate-200 text-slate-600 shadow-sm'
        }`}
      >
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
