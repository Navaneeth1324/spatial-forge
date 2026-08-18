import React from 'react';
import { Palette, Layers, Sun } from 'lucide-react';
import { MaterialProperties, SceneNode } from '../../core/types';

interface MaterialEditorProps {
  selectedNode: SceneNode | null;
  onUpdateMaterial: (material: MaterialProperties) => void;
  isDarkMode: boolean;
}

export const MaterialEditor: React.FC<MaterialEditorProps> = ({
  selectedNode,
  onUpdateMaterial,
  isDarkMode,
}) => {
  if (!selectedNode) return null;

  const mat = selectedNode.material;

  const quickPalette = [
    '#3b82f6', '#00e5ff', '#a855f7', '#ec4899', '#f97316',
    '#eab308', '#22c55e', '#64748b', '#1e293b', '#f8fafc'
  ];

  const updateProp = <K extends keyof MaterialProperties>(key: K, val: MaterialProperties[K]) => {
    onUpdateMaterial({
      ...mat,
      [key]: val,
    });
  };

  return (
    <div className={`p-3 border-t space-y-3.5 select-none ${isDarkMode ? 'border-studio-border' : 'border-slate-200'}`}>
      <div className="flex items-center justify-between pb-1">
        <span
          className={`text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 ${
            isDarkMode ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          <Palette className="w-3.5 h-3.5 text-cyan-500" /> PBR Material Lab
        </span>
        <span className="text-[10px] font-mono text-slate-400 uppercase">{selectedNode.type}</span>
      </div>

      {/* 1. Base Color */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>Base Color</span>
          <span className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{mat.color.toUpperCase()}</span>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="color"
            value={mat.color}
            onChange={(e) => updateProp('color', e.target.value)}
            className="w-8 h-8 rounded-lg border border-slate-300 bg-transparent cursor-pointer"
          />
          <div className="flex-1 flex items-center space-x-1 overflow-x-auto py-1">
            {quickPalette.map((c) => (
              <button
                key={c}
                onClick={() => updateProp('color', c)}
                className={`w-4 h-4 rounded-full flex-shrink-0 transition-transform ${
                  mat.color === c ? 'scale-125 ring-2 ring-blue-500' : 'opacity-80 hover:opacity-100'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 2. Metallic Slider */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>Metallic</span>
          <span className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>{(mat.metalness * 100).toFixed(0)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={mat.metalness}
          onChange={(e) => updateProp('metalness', parseFloat(e.target.value))}
          className={`w-full h-1 rounded-lg appearance-none cursor-pointer ${isDarkMode ? 'bg-studio-darkest accent-studio-cyan' : 'bg-slate-200 accent-blue-600'}`}
        />
      </div>

      {/* 3. Roughness Slider */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>Roughness</span>
          <span className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>{(mat.roughness * 100).toFixed(0)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={mat.roughness}
          onChange={(e) => updateProp('roughness', parseFloat(e.target.value))}
          className={`w-full h-1 rounded-lg appearance-none cursor-pointer ${isDarkMode ? 'bg-studio-darkest accent-studio-cyan' : 'bg-slate-200 accent-blue-600'}`}
        />
      </div>

      {/* 4. Emission Glow */}
      <div className={`space-y-1.5 pt-1 border-t ${isDarkMode ? 'border-studio-border/40' : 'border-slate-100'}`}>
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span className="flex items-center gap-1">
            <Sun className="w-3 h-3 text-orange-500" /> Emission Glow
          </span>
          <span className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>{mat.emissionIntensity.toFixed(1)}x</span>
        </div>
        <div className="flex items-center space-x-2">
          <input
            type="color"
            value={mat.emission}
            onChange={(e) => updateProp('emission', e.target.value)}
            className="w-6 h-6 rounded border border-slate-300 bg-transparent cursor-pointer"
          />
          <input
            type="range"
            min="0"
            max="5"
            step="0.2"
            value={mat.emissionIntensity}
            onChange={(e) => updateProp('emissionIntensity', parseFloat(e.target.value))}
            className={`flex-1 h-1 rounded-lg appearance-none cursor-pointer ${isDarkMode ? 'bg-studio-darkest accent-studio-orange' : 'bg-slate-200 accent-orange-500'}`}
          />
        </div>
      </div>

      {/* 5. Wireframe Toggle */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
          <Layers className="w-3 h-3 text-purple-500" /> Wireframe Shader
        </span>
        <button
          onClick={() => updateProp('wireframe', !mat.wireframe)}
          className={`px-2.5 py-1 rounded text-[10px] font-mono transition-all ${
            mat.wireframe
              ? 'bg-purple-500/20 border border-purple-500 text-purple-600 font-bold'
              : isDarkMode
              ? 'bg-studio-panel border-studio-border text-slate-400 hover:text-white'
              : 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900'
          }`}
        >
          {mat.wireframe ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
};
