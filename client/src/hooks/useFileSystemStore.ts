import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export interface FileModel {
  id: string;
  path: string;
  name: string;
  content: string;
  language: string;
  cursorPosition: { line: number; column: number };
  undoStack: string[];
  redoStack: string[];
  isDirty: boolean;
  lastModified: Date;
}

interface FileSystemStore {
  files: Map<string, FileModel>;
  activeFileId: string | null;
  openTabs: string[];

  // File operations
  openFile: (id: string, path: string, name: string, content: string, language: string) => void;
  closeFile: (id: string) => void;
  setActiveFile: (id: string) => void;
  updateFileContent: (id: string, content: string) => void;
  updateCursorPosition: (id: string, line: number, column: number) => void;

  // Undo/Redo operations
  undo: (id: string) => void;
  redo: (id: string) => void;
  canUndo: (id: string) => boolean;
  canRedo: (id: string) => boolean;

  // Utility
  getActiveFile: () => FileModel | null;
  getFile: (id: string) => FileModel | null;
  getAllFiles: () => FileModel[];
}

export const useFileSystemStore = create<FileSystemStore>()(
  immer((set, get) => ({
    files: new Map(),
    activeFileId: null,
    openTabs: [],

    openFile: (id, path, name, content, language) => {
      set((state) => {
        if (!state.files.has(id)) {
          state.files.set(id, {
            id,
            path,
            name,
            content,
            language,
            cursorPosition: { line: 0, column: 0 },
            undoStack: [],
            redoStack: [],
            isDirty: false,
            lastModified: new Date(),
          });
          state.openTabs.push(id);
        }
        state.activeFileId = id;
      });
    },

    closeFile: (id) => {
      set((state) => {
        state.files.delete(id);
        state.openTabs = state.openTabs.filter((tabId) => tabId !== id);
        if (state.activeFileId === id) {
          state.activeFileId = state.openTabs[0] || null;
        }
      });
    },

    setActiveFile: (id) => {
      set((state) => {
        if (state.files.has(id)) {
          state.activeFileId = id;
        }
      });
    },

    updateFileContent: (id, content) => {
      set((state) => {
        const file = state.files.get(id);
        if (file) {
          file.undoStack.push(file.content);
          file.redoStack = [];
          file.content = content;
          file.isDirty = true;
          file.lastModified = new Date();
        }
      });
    },

    updateCursorPosition: (id, line, column) => {
      set((state) => {
        const file = state.files.get(id);
        if (file) {
          file.cursorPosition = { line, column };
        }
      });
    },

    undo: (id) => {
      set((state) => {
        const file = state.files.get(id);
        if (file && file.undoStack.length > 0) {
          const previousContent = file.undoStack.pop();
          if (previousContent !== undefined) {
            file.redoStack.push(file.content);
            file.content = previousContent;
            file.lastModified = new Date();
          }
        }
      });
    },

    redo: (id) => {
      set((state) => {
        const file = state.files.get(id);
        if (file && file.redoStack.length > 0) {
          const nextContent = file.redoStack.pop();
          if (nextContent !== undefined) {
            file.undoStack.push(file.content);
            file.content = nextContent;
            file.lastModified = new Date();
          }
        }
      });
    },

    canUndo: (id) => {
      const file = get().files.get(id);
      return file ? file.undoStack.length > 0 : false;
    },

    canRedo: (id) => {
      const file = get().files.get(id);
      return file ? file.redoStack.length > 0 : false;
    },

    getActiveFile: () => {
      const state = get();
      return state.activeFileId ? state.files.get(state.activeFileId) || null : null;
    },

    getFile: (id) => {
      return get().files.get(id) || null;
    },

    getAllFiles: () => {
      return Array.from(get().files.values());
    },
  }))
);
