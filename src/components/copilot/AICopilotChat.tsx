import React, { useState } from 'react';
import { Sparkles, Send, Bot, Terminal, Zap, Compass, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { MeshSynthesizer } from '../../core/ai/MeshSynthesizer';
import { SceneNode } from '../../core/types';

interface AICopilotChatProps {
  onAddGeneratedNodes: (nodes: SceneNode[], description: string) => void;
  onClearScene: () => void;
}

export const AICopilotChat: React.FC<AICopilotChatProps> = ({
  onAddGeneratedNodes,
  onClearScene,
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

    // Add user message
    setLogs((prev) => [...prev, { sender: 'user', text: query, time: now }]);

    setTimeout(() => {
      const result = MeshSynthesizer.synthesizeFromPrompt(query);

      // Trigger celebratory confetti in the UI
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

      // Add AI response message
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
    <div className="h-44 bg-studio-darker border-t border-studio-border flex flex-col select-none">
      {/* Copilot Header */}
      <div className="px-3 py-1.5 bg-studio-dark border-b border-studio-border flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bot className="w-4 h-4 text-studio-cyan animate-pulse" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
            SpatialForge AI Copilot & 3D Mesh Synthesizer
          </span>
        </div>

        <div className="flex items-center space-x-1.5">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-studio-cyan/10 border border-studio-cyan/30 text-studio-cyan">
            GPU WebGL Native
          </span>
        </div>
      </div>

      {/* Suggestion Chips */}
      <div className="px-3 py-1.5 bg-studio-darkest border-b border-studio-border/50 flex items-center space-x-1.5 overflow-x-auto">
        <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1 flex-shrink-0">
          <Zap className="w-3 h-3 text-studio-orange" /> Quick Presets:
        </span>
        {promptSuggestions.map((s, idx) => (
          <button
            key={idx}
            onClick={() => handleGenerate(s.query)}
            className="flex-shrink-0 px-2 py-0.5 rounded-full bg-studio-panel border border-studio-border text-[10px] font-mono text-slate-300 hover:text-white hover:border-studio-cyan hover:bg-studio-cyan/10 transition-all"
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
              log.sender === 'user' ? 'text-studio-cyan' : 'text-slate-300'
            }`}
          >
            <span className="text-slate-500 select-none text-[9px] mt-0.5">[{log.time}]</span>
            <span className="font-bold select-none text-[10px]">
              {log.sender === 'user' ? '👤 User:' : '🤖 AI:'}
            </span>
            <span className="flex-1">{log.text}</span>
          </div>
        ))}
      </div>

      {/* Prompt Input Bar */}
      <div className="p-2 bg-studio-dark border-t border-studio-border flex items-center space-x-2">
        <div className="relative flex-1">
          <Sparkles className="w-4 h-4 absolute left-3 top-2.5 text-studio-cyan" />
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="Ask AI to generate any 3D model (e.g. 'Build a futuristic flying car with cyan neon glow')..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-studio-darkest border border-studio-border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-studio-cyan focus:ring-1 focus:ring-studio-cyan/40"
          />
        </div>

        <button
          onClick={() => handleGenerate()}
          disabled={isGenerating || !prompt.trim()}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-studio-cyan text-slate-900 font-bold text-xs hover:bg-cyan-300 disabled:opacity-30 disabled:pointer-events-none transition-all shadow-md shadow-studio-cyan/20"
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
