import React, { useRef, useEffect, useState } from 'react';
import Editor, { DiffEditor } from '@monaco-editor/react';
import type { Monaco } from '@monaco-editor/react';

interface MonacoEditorProps {
  value: string;
  onChange?: (value: string) => void;
  language?: string;
  theme?: 'vs-dark' | 'vs-light';
  isDiff?: boolean;
  originalValue?: string;
  readOnly?: boolean;
  height?: string;
}

export const MonacoEditorComponent: React.FC<MonacoEditorProps> = ({
  value,
  onChange,
  language = 'typescript',
  theme = 'vs-dark',
  isDiff = false,
  originalValue = '',
  readOnly = false,
  height = '100%',
}) => {
  const editorRef = useRef<any>(null);
  const monacoRef = useRef<Monaco | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Suppress ResizeObserver warnings globally
  useEffect(() => {
    const originalError = console.error;
    const errorHandler = (...args: any[]) => {
      if (
        args[0]?.message?.includes('ResizeObserver') ||
        (typeof args[0] === 'string' && args[0].includes('ResizeObserver'))
      ) {
        return;
      }
      originalError(...args);
    };

    console.error = errorHandler;

    return () => {
      console.error = originalError;
    };
  }, []);

  const handleEditorMount = (editor: any, monaco: Monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;
    setIsReady(true);

    // Define custom Warm Dark Workshop theme
    monaco.editor.defineTheme('warm-dark-workshop', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '8a8178', fontStyle: 'italic' },
        { token: 'string', foreground: '10b981' },
        { token: 'number', foreground: 'f59e0b' },
        { token: 'keyword', foreground: '3b82f6', fontStyle: 'bold' },
        { token: 'type', foreground: 'd97706' },
        { token: 'variable', foreground: 'f5f0e8' },
      ],
      colors: {
        'editor.background': '#14110d',
        'editor.foreground': '#f5f0e8',
        'editor.lineNumbersBackground': '#1a1612',
        'editor.lineNumbersForeground': '#6b6258',
        'editor.selectionBackground': '#f59e0b40',
        'editor.lineHighlightBackground': '#201d1940',
        'editorCursor.foreground': '#f59e0b',
        'editorWhitespace.foreground': '#6b625840',
        'editorBracketMatch.background': '#f59e0b20',
        'editorBracketMatch.border': '#f59e0b',
        'editor.findMatchBackground': '#f59e0b40',
        'editor.findMatchHighlightBackground': '#f59e0b20',
      },
    });

    monaco.editor.setTheme('warm-dark-workshop');

    // Layout editor after mount to avoid resize issues
    requestAnimationFrame(() => {
      editor?.layout();
    });
  };

  const handleDiffEditorMount = (editor: any, monaco: Monaco) => {
    monacoRef.current = monaco;
    setIsReady(true);

    monaco.editor.defineTheme('warm-dark-workshop', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '8a8178', fontStyle: 'italic' },
        { token: 'string', foreground: '10b981' },
        { token: 'number', foreground: 'f59e0b' },
        { token: 'keyword', foreground: '3b82f6', fontStyle: 'bold' },
        { token: 'type', foreground: 'd97706' },
        { token: 'variable', foreground: 'f5f0e8' },
      ],
      colors: {
        'editor.background': '#14110d',
        'editor.foreground': '#f5f0e8',
        'editor.lineNumbersBackground': '#1a1612',
        'editor.lineNumbersForeground': '#6b6258',
        'editor.selectionBackground': '#f59e0b40',
        'editor.lineHighlightBackground': '#201d1940',
        'editorCursor.foreground': '#f59e0b',
        'editorWhitespace.foreground': '#6b625840',
        'editorBracketMatch.background': '#f59e0b20',
        'editorBracketMatch.border': '#f59e0b',
        'editor.findMatchBackground': '#f59e0b40',
        'editor.findMatchHighlightBackground': '#f59e0b20',
        'diffEditor.insertedTextBackground': '#10b98120',
        'diffEditor.removedTextBackground': '#ef444420',
      },
    });

    monaco.editor.setTheme('warm-dark-workshop');

    // Layout editor after mount to avoid resize issues
    requestAnimationFrame(() => {
      editor?.layout();
    });
  };

  if (isDiff) {
    return (
      <DiffEditor
        height={height}
        language={language}
        original={originalValue}
        modified={value}
        onMount={handleDiffEditorMount}
        options={{
          readOnly: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          renderSideBySide: true,
          wordWrap: 'on',
          fontSize: 12,
          fontFamily: "'JetBrains Mono', monospace",
          lineNumbers: 'on',
          glyphMargin: true,
          folding: true,
          lineDecorationsWidth: 0,
          lineNumbersMinChars: 3,
        }}
      />
    );
  }

  return (
    <Editor
      height={height}
      language={language}
      value={value}
      onChange={(val) => onChange?.(val || '')}
      onMount={handleEditorMount}
      options={{
        readOnly,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        wordWrap: 'on',
        fontSize: 12,
        fontFamily: "'JetBrains Mono', monospace",
        lineNumbers: 'on',
        glyphMargin: true,
        folding: true,
        lineDecorationsWidth: 0,
        lineNumbersMinChars: 3,
        formatOnPaste: true,
        formatOnType: true,
      }}
    />
  );
};
