import React, { useState } from 'react';
import {
  Layers,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Trash2,
  Copy,
  Box,
  Circle,
  Search,
  ChevronRight,
  FolderTree,
} from 'lucide-react';
import { SceneNode } from '../../core/types';

interface SceneOutlinerProps {
  nodes: SceneNode[];
  selectedId: string | null;
  onSelectNode: (id: string | null) => void;
  onToggleVisibility: (id: string) => void;
  onToggleLock: (id: string) => void;
  onDeleteNode: (id: string) => void;
  onDuplicateNode: (id: string) => void;
  onRenameNode: (id: string, newName: string) => void;
}

export const SceneOutliner: React.FC<SceneOutlinerProps> = ({
  nodes,
  selectedId,
  onSelectNode,
  onToggleVisibility,
  onToggleLock,
  onDeleteNode,
  onDuplicateNode,
  onRenameNode,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState<string>('');

  const filteredNodes = nodes.filter((n) =>
    n.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startRename = (node: SceneNode, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(node.id);
    setEditName(node.name);
  };

  const saveRename = () => {
    if (editingId && editName.trim()) {
      onRenameNode(editingId, editName.trim());
    }
    setEditingId(null);
  };

  return (
    <div className="w-64 h-full bg-studio-darker border-r border-studio-border flex flex-col select-none">
      {/* Outliner Header */}
      <div className="p-3 border-b border-studio-border flex items-center justify-between bg-studio-dark">
        <div className="flex items-center space-x-2">
          <FolderTree className="w-4 h-4 text-studio-orange" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
            Scene Outliner
          </span>
        </div>
        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-studio-panel border border-studio-border text-slate-400">
          {nodes.length} items
        </span>
      </div>

      {/* Search Bar */}
      <div className="p-2 border-b border-studio-border/50">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter meshes..."
            className="w-full pl-8 pr-2.5 py-1 rounded-md bg-studio-darkest border border-studio-border text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-studio-accent"
          />
        </div>
      </div>

      {/* Outliner Mesh List */}
      <div className="flex-1 overflow-y-auto p-1.5 space-y-1">
        {filteredNodes.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 font-mono">
            No meshes in scene. Add one from top bar or prompt AI!
          </div>
        ) : (
          filteredNodes.map((node) => {
            const isSelected = node.id === selectedId;

            return (
              <div
                key={node.id}
                onClick={() => onSelectNode(node.id)}
                className={`group flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-studio-accent/20 border border-studio-accent text-white font-medium shadow-sm'
                    : 'hover:bg-studio-hover text-slate-300 border border-transparent'
                }`}
              >
                {/* Node Name & Icon */}
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <div
                    className="w-3 h-3 rounded-sm flex-shrink-0 border border-white/20"
                    style={{ backgroundColor: node.material.color }}
                  />

                  {editingId === node.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onBlur={saveRename}
                      onKeyDown={(e) => e.key === 'Enter' && saveRename()}
                      autoFocus
                      className="bg-studio-darkest px-1 py-0.5 rounded border border-studio-accent text-xs text-white focus:outline-none w-28"
                    />
                  ) : (
                    <span
                      onDoubleClick={(e) => startRename(node, e)}
                      className="truncate text-[11px] font-mono"
                      title="Double-click to rename"
                    >
                      {node.name}
                    </span>
                  )}
                </div>

                {/* Action Buttons (Visibility, Lock, Duplicate, Delete) */}
                <div className="flex items-center space-x-1 opacity-60 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleVisibility(node.id);
                    }}
                    className="p-1 hover:text-white"
                    title={node.visible ? 'Hide Mesh' : 'Show Mesh'}
                  >
                    {node.visible ? (
                      <Eye className="w-3 h-3 text-slate-400 hover:text-white" />
                    ) : (
                      <EyeOff className="w-3 h-3 text-slate-600" />
                    )}
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicateNode(node.id);
                    }}
                    className="p-1 hover:text-cyan-400"
                    title="Duplicate Mesh"
                  >
                    <Copy className="w-3 h-3 text-slate-400" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteNode(node.id);
                    }}
                    className="p-1 hover:text-rose-400"
                    title="Delete Mesh"
                  >
                    <Trash2 className="w-3 h-3 text-slate-400 hover:text-rose-400" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
