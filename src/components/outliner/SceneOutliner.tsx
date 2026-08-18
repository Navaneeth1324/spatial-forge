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
  isDarkMode: boolean;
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
  isDarkMode,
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
    <div
      className={`w-64 h-full border-r flex flex-col select-none transition-colors ${
        isDarkMode
          ? 'bg-studio-darker border-studio-border'
          : 'bg-white border-slate-200'
      }`}
    >
      {/* Outliner Header */}
      <div
        className={`p-3 border-b flex items-center justify-between transition-colors ${
          isDarkMode
            ? 'bg-studio-dark border-studio-border'
            : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center space-x-2">
          <FolderTree className="w-4 h-4 text-orange-500" />
          <span
            className={`text-xs font-bold uppercase tracking-wider font-mono ${
              isDarkMode ? 'text-slate-200' : 'text-slate-800'
            }`}
          >
            Scene Outliner
          </span>
        </div>
        <span
          className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
            isDarkMode
              ? 'bg-studio-panel border-studio-border text-slate-400'
              : 'bg-white border-slate-300 text-slate-600'
          }`}
        >
          {nodes.length} items
        </span>
      </div>

      {/* Search Bar */}
      <div className={`p-2 border-b ${isDarkMode ? 'border-studio-border/50' : 'border-slate-100'}`}>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter meshes..."
            className={`w-full pl-8 pr-2.5 py-1 rounded-md border text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-500 ${
              isDarkMode
                ? 'bg-studio-darkest border-studio-border text-slate-200'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          />
        </div>
      </div>

      {/* Outliner Mesh List */}
      <div className="flex-1 overflow-y-auto p-1.5 space-y-1">
        {filteredNodes.length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-400 font-mono">
            No meshes in scene.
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
                    ? isDarkMode
                      ? 'bg-studio-accent/20 border border-studio-accent text-white font-medium shadow-sm'
                      : 'bg-blue-50 border border-blue-400 text-blue-900 font-medium shadow-sm'
                    : isDarkMode
                    ? 'hover:bg-studio-hover text-slate-300 border border-transparent'
                    : 'hover:bg-slate-100 text-slate-700 border border-transparent'
                }`}
              >
                {/* Node Name & Icon */}
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <div
                    className="w-3 h-3 rounded-sm flex-shrink-0 border border-black/10 shadow-inner"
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
                      className="bg-white px-1 py-0.5 rounded border border-blue-500 text-xs text-slate-900 focus:outline-none w-28"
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

                {/* Action Buttons */}
                <div className="flex items-center space-x-1 opacity-60 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleVisibility(node.id);
                    }}
                    className="p-1 hover:text-blue-600"
                    title={node.visible ? 'Hide Mesh' : 'Show Mesh'}
                  >
                    {node.visible ? (
                      <Eye className="w-3 h-3 text-slate-400 hover:text-slate-600" />
                    ) : (
                      <EyeOff className="w-3 h-3 text-slate-300" />
                    )}
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDuplicateNode(node.id);
                    }}
                    className="p-1 hover:text-cyan-600"
                    title="Duplicate Mesh"
                  >
                    <Copy className="w-3 h-3 text-slate-400 hover:text-cyan-600" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteNode(node.id);
                    }}
                    className="p-1 hover:text-rose-600"
                    title="Delete Mesh"
                  >
                    <Trash2 className="w-3 h-3 text-slate-400 hover:text-rose-600" />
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
