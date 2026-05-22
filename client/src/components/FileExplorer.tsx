import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown, FileCode, Folder, FolderOpen } from 'lucide-react';
import { useFileSystemStore } from '@/hooks/useFileSystemStore';

interface FileTreeNode {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'folder';
  children?: FileTreeNode[];
  isOpen?: boolean;
}

const mockFileTree: FileTreeNode[] = [
  {
    id: 'src',
    name: 'src',
    path: '/src',
    type: 'folder',
    children: [
      {
        id: 'src-app',
        name: 'App.tsx',
        path: '/src/App.tsx',
        type: 'file',
      },
      {
        id: 'src-main',
        name: 'main.tsx',
        path: '/src/main.tsx',
        type: 'file',
      },
      {
        id: 'src-components',
        name: 'components',
        path: '/src/components',
        type: 'folder',
        children: [
          {
            id: 'src-comp-ecos',
            name: 'EcosWorkspace.tsx',
            path: '/src/components/EcosWorkspace.tsx',
            type: 'file',
          },
          {
            id: 'src-comp-topbar',
            name: 'Topbar.tsx',
            path: '/src/components/Topbar.tsx',
            type: 'file',
          },
          {
            id: 'src-comp-monaco',
            name: 'MonacoEditor.tsx',
            path: '/src/components/MonacoEditor.tsx',
            type: 'file',
          },
        ],
      },
    ],
  },
  {
    id: 'server',
    name: 'server',
    path: '/server',
    type: 'folder',
    children: [
      {
        id: 'server-routers',
        name: 'routers.ts',
        path: '/server/routers.ts',
        type: 'file',
      },
      {
        id: 'server-db',
        name: 'db.ts',
        path: '/server/db.ts',
        type: 'file',
      },
    ],
  },
];

interface FileExplorerProps {
  onFileSelect?: (path: string, name: string) => void;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({ onFileSelect }) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['src']));
  const [selectedFileId, setSelectedFileId] = useState<string | null>('src-app');
  const { openFile, setActiveFile, openTabs, activeFileId } = useFileSystemStore();

  const toggleFolder = (id: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedFolders(newExpanded);
  };

  const handleFileClick = (node: FileTreeNode) => {
    if (node.type === 'file') {
      setSelectedFileId(node.id);
      const mockContent = `// ${node.name}\n// File content for ${node.path}\n\nexport const example = () => {\n  return "Hello from ${node.name}";\n};`;
      openFile(node.id, node.path, node.name, mockContent, 'typescript');
      onFileSelect?.(node.path, node.name);
    } else {
      toggleFolder(node.id);
    }
  };

  const renderNode = (node: FileTreeNode, depth: number = 0): React.ReactNode => {
    const isExpanded = expandedFolders.has(node.id);
    const isSelected = selectedFileId === node.id;
    const isOpen = openTabs.includes(node.id);

    return (
      <div key={node.id}>
        <button
          onClick={() => handleFileClick(node)}
          className={`w-full flex items-center gap-2 px-2 py-1 text-xs font-medium transition-smooth ${
            isSelected ? 'bg-accent/20 text-accent' : 'text-foreground hover:bg-muted/50'
          }`}
          style={{ paddingLeft: `${depth * 16 + 8}px` }}
        >
          {node.type === 'folder' ? (
            <>
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 flex-shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 flex-shrink-0" />
              )}
              {isExpanded ? (
                <FolderOpen className="w-4 h-4 flex-shrink-0 text-amber" />
              ) : (
                <Folder className="w-4 h-4 flex-shrink-0 text-amber" />
              )}
            </>
          ) : (
            <>
              <div className="w-4 h-4" />
              <FileCode className="w-4 h-4 flex-shrink-0 text-blue" />
            </>
          )}
          <span className="truncate">{node.name}</span>
          {isOpen && <div className="w-2 h-2 rounded-full bg-green ml-auto flex-shrink-0" />}
        </button>

        {node.type === 'folder' && isExpanded && node.children && (
          <div>
            {node.children.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto bg-background border-r border-border">
      <div className="p-2 space-y-1">
        {mockFileTree.map((node) => renderNode(node))}
      </div>
    </div>
  );
};
