import React from 'react';
import { X, FileCode } from 'lucide-react';
import { useFileSystemStore } from '@/hooks/useFileSystemStore';

export const FileTabBar: React.FC = () => {
  const { openTabs, activeFileId, closeFile, setActiveFile, getFile } = useFileSystemStore();

  return (
    <div className="flex items-center gap-1 px-2 py-2 border-b border-border bg-background overflow-x-auto">
      {openTabs.length === 0 ? (
        <div className="text-xs text-muted-foreground">No files open</div>
      ) : (
        openTabs.map((fileId) => {
          const file = getFile(fileId);
          if (!file) return null;

          const isActive = fileId === activeFileId;

          return (
            <button
              key={fileId}
              onClick={() => setActiveFile(fileId)}
              className={`flex items-center gap-2 px-3 py-1 rounded-t border-b-2 transition-smooth whitespace-nowrap ${
                isActive
                  ? 'border-accent bg-card text-foreground'
                  : 'border-transparent bg-muted/30 text-muted-foreground hover:bg-muted/50'
              }`}
            >
              <FileCode className="w-3 h-3" />
              <span className="text-xs font-medium">{file.name}</span>
              {file.isDirty && <div className="w-2 h-2 rounded-full bg-amber" />}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeFile(fileId);
                }}
                className="ml-1 p-0.5 rounded hover:bg-muted/50 transition-smooth"
              >
                <X className="w-3 h-3" />
              </button>
            </button>
          );
        })
      )}
    </div>
  );
};
