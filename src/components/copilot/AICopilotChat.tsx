import React, { useState } from 'react';
import { Sparkles, Send, Bot, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MeshSynthesizer } from '../../core/ai/MeshSynthesizer';
import { SceneNode } from '../../core/types';

interface AICopilotChatProps {
  onAddGeneratedNodes: (nodes: SceneNode[], description: string) => void;
  onClearScene: () => void;
  isDarkMode: boolean;
}

export const AICopilotChat: React.FC<AICopilotChatProps> = ({
  onAddGeneratedNodes,
  onClearScene,
  isDarkMode,
}) => {
  const [prompt, setPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [logs, setLogs] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: 'Welcome to SpatialForge Copilot. Describe any 3D object, vehicle, or structure, and I will generate and position the parametric 3D meshes along X, Y, Z coordinates.',
      time: '12:00',
    },
  ]);

  const promptSuggestions = [
    { label: '🚀 Sci-Fi Interceptor', query: 'Generate an aerodynamic sci-fi spaceship with dual plasma engines and swept wings' },
    { label: '🤖 Cyber Mech Titan', query: 'Build a heavy armored bipedal mech robot with shoulder cannons and glowing reactor' },
    { label: '🏰 Medieval Castle Tower', query: 'Create a medieval stone watchtower with timber battlements and conical roof' },
    { label: '🚁 Quadcopter Drone', query: 'Design an autonomous carbon-fiber drone with four rotor rings and camera' },
    { label: '🪑 Modern Eames Chair', query: 'Generate a mid-century modern lounge chair with curved walnut veneer and aluminum base' },
    { label: '🪐 Kinetic Orbital Art', query: 'Create a kinetic abstract sculpture with floating golden core and rotating gimbal rings' },
  ];

  const handleGenerate = (customPrompt?: string) => {
    const query = customPrompt || prompt;
    if (!query.trim()) return;

    setIsGenerating(true);
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setLogs((prev) => [...prev, { sender: 'user', text: query, time: now }]);

    setTimeout(() => {
      const result = MeshSynthesizer.synthesizeFromPrompt(query);

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.85, x: 0.5 },
          colors: ['#00e5ff', '#ff9800', '#4d78cc'],
        });
      } catch {
        // ignore
      }

      onAddGeneratedNodes(result.nodes, result.description);

      setLogs((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `✨ Generated ${result.name} (${result.nodes.length} compound meshes): ${result.description}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);

      setIsGenerating(false);
      setPrompt('');
    }, 600);
  };

  return (
    <div
      className={`h-44 border-t flex flex-col select-none transition-colors ${
        isDarkMode
          ? 'bg-studio-darker border-studio-border text-slate-200'
          : 'bg-white border-slate-200 text-slate-800'
      }`}
    >
      {/* Copilot Header */}
      <div
        className={`px-3 py-1.5 border-b flex items-center justify-between transition-colors ${
          isDarkMode
            ? 'bg-studio-dark border-studio-border'
            : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center space-x-2">
          <Bot className="w-4 h-4 text-cyan-500 animate-pulse" />
          <span
            className={`text-xs font-mono font-bold uppercase tracking-wider ${
              isDarkMode ? 'text-slate-200' : 'text-slate-800'
            }`}
          >
            SpatialForge AI Copilot & 3D Mesh Synthesizer
          </span>
        </div>

        <div className="flex items-center space-x-1.5">
          <span
            className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
              isDarkMode
                ? 'bg-studio-cyan/10 border-studio-cyan/30 text-studio-cyan'
                : 'bg-cyan-50 border-cyan-200 text-cyan-700 font-bold'
            }`}
          >
            GPU WebGL Native
          </span>
        </div>
      </div>

      {/* Suggestion Chips */}
      <div
        className={`px-3 py-1.5 border-b flex items-center space-x-1.5 overflow-x-auto ${
          isDarkMode
            ? 'bg-studio-darkest border-studio-border/50'
            : 'bg-slate-50/50 border-slate-100'
        }`}
      >
        <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1 flex-shrink-0">
          <Zap className="w-3 h-3 text-orange-500" /> Quick Presets:
        </span>
        {promptSuggestions.map((s, idx) => (
          <button
            key={idx}
            onClick={() => handleGenerate(s.query)}
            className={`flex-shrink-0 px-2.5 py-0.5 rounded-full border text-[10px] font-mono transition-all ${
              isDarkMode
                ? 'bg-studio-panel border-studio-border text-slate-300 hover:text-white hover:border-studio-cyan'
                : 'bg-white border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-400 shadow-xs'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Chat Logs Display */}
      <div className="flex-1 overflow-y-auto px-3 py-1.5 space-y-1 font-mono text-xs">
        {logs.map((log, idx) => (
          <div
            key={idx}
            className={`flex items-start space-x-2 text-[11px] leading-relaxed ${
              log.sender === 'user'
                ? isDarkMode
                  ? 'text-studio-cyan'
                  : 'text-blue-600 font-semibold'
                : isDarkMode
                ? 'text-slate-300'
                : 'text-slate-700'
            }`}
          >
            <span className="text-slate-400 select-none text-[9px] mt-0.5">[{log.time}]</span>
            <span className="font-bold select-none text-[10px]">
              {log.sender === 'user' ? '👤 User:' : '🤖 AI:'}
            </span>
            <span className="flex-1">{log.text}</span>
          </div>
        ))}
      </div>

      {/* Prompt Input Bar */}
      <div
        className={`p-2 border-t flex items-center space-x-2 ${
          isDarkMode
            ? 'bg-studio-dark border-studio-border'
            : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="relative flex-1">
          <Sparkles className="w-4 h-4 absolute left-3 top-2.5 text-cyan-500" />
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="Ask AI to generate any 3D model (e.g. 'Build a futuristic flying car with cyan neon glow')..."
            className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 ${
              isDarkMode
                ? 'bg-studio-darkest border-studio-border text-white'
                : 'bg-white border-slate-300 text-slate-900 shadow-sm'
            }`}
          />
        </div>

        <button
          onClick={() => handleGenerate()}
          disabled={isGenerating || !prompt.trim()}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 disabled:opacity-30 disabled:pointer-events-none transition-all shadow-sm"
        >
          {isGenerating ? (
            <span>Generating...</span>
          ) : (
            <>
              <span>Synthesize 3D</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
