"use client";

import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";
import React, { useEffect, useState, createContext, useContext } from "react";
import { codeToHtml } from "shiki";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconFile,
  IconBrandJavascript,
  IconBrandTypescript,
  IconBrandReact,
  IconBrandPython,
  IconBrandHtml5,
  IconBrandCss3,
  IconFileTypePdf,
  IconTerminal,
  IconCode,
  IconBraces,
  IconFileText,
} from "@tabler/icons-react";

// File type icon mapping using Tabler icons
const getFileIcon = (filename: string) => {
  const ext = filename.split('.').pop()?.toLowerCase();
  const iconMap: Record<string, React.ComponentType<any>> = {
    js: IconBrandJavascript,
    jsx: IconBrandReact,
    ts: IconBrandTypescript,
    tsx: IconBrandReact,
    py: IconBrandPython,
    html: IconBrandHtml5,
    css: IconBrandCss3,
    json: IconBraces, // Using IconBraces for JSON files
    md: IconFileText, // Using IconFileText for Markdown files
    txt: IconFileText,
    pdf: IconFileTypePdf,
    sh: IconTerminal,
    bash: IconTerminal,
    zsh: IconTerminal,
    fish: IconTerminal,
    ps1: IconTerminal,
  };

  return iconMap[ext || ''] || IconFile;
};

// Multi-file support types
export type CodeBlockFile = {
  language: string;
  filename: string;
  code: string;
};

// Context for multi-file code blocks
type CodeBlockContextType = {
  files: CodeBlockFile[];
  activeFile: string;
  setActiveFile: (filename: string) => void;
  showLineNumbers: boolean;
  theme: string;
};

const CodeBlockContext = createContext<CodeBlockContextType>({
  files: [],
  activeFile: '',
  setActiveFile: () => {},
  showLineNumbers: true,
  theme: 'github-dark',
});

// Enhanced CodeBlock props supporting both single and multi-file modes
export type CodeBlockProps = {
  children?: React.ReactNode;
  className?: string;
  // Single file mode (backward compatibility)
  code?: string;
  language?: string;
  filename?: string;
  // Multi-file mode
  files?: CodeBlockFile[];
  defaultFile?: string;
  // Common options
  showLineNumbers?: boolean;
  theme?: string;
} & React.HTMLProps<HTMLDivElement>;

function CodeBlock({
  children,
  className,
  code,
  language = "tsx",
  filename,
  files,
  defaultFile,
  showLineNumbers = true,
  theme = "github-dark",
  ...props
}: CodeBlockProps) {
  // Convert single file props to multi-file format for consistency
  const normalizedFiles: CodeBlockFile[] = files || (code ? [{
    language,
    filename: filename || `code.${language}`,
    code
  }] : []);

  const [activeFile, setActiveFile] = useState(
    defaultFile || normalizedFiles[0]?.filename || ''
  );

  // If children are provided, use legacy mode
  if (children) {
    return (
      <div className="w-full relative">
        <div
          className={cn(
            "not-prose flex w-full min-w-0 flex-col overflow-hidden border",
            "border-border bg-card text-card-foreground rounded-xl",
            className
          )}
          {...props}
        >
          {children}
        </div>

        <div className="flex items-center justify-between py-2 absolute top-1 right-3">
          <CopyButton
            content={code || ''}
            size="icon"
            className="h-8 w-8"
            variant="ghost"
          />
        </div>
      </div>
    );
  }

  // Enhanced mode with multi-file support
  return (
    <CodeBlockContext.Provider value={{
      files: normalizedFiles,
      activeFile,
      setActiveFile,
      showLineNumbers,
      theme
    }}>
      <div className="w-full relative">
        <div
          className={cn(
            "not-prose flex w-full min-w-0 flex-col overflow-hidden border",
            "border-border bg-card text-card-foreground rounded-xl",
            className
          )}
          {...props}
        >
          <CodeBlockHeader />
          <CodeBlockBody />
        </div>
      </div>
    </CodeBlockContext.Provider>
  );
}

// Header component with file selector and copy button
const CodeBlockHeader = () => {
  const { files, activeFile, setActiveFile } = useContext(CodeBlockContext);
  const currentFile = files.find(file => file.filename === activeFile);

  if (!currentFile) return null;

  const FileIcon = getFileIcon(currentFile.filename);

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-muted/30 border-b border-border">
      <div className="flex items-center gap-2 min-w-0">
        <FileIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground truncate">
          {currentFile.filename}
        </span>
        {files.length > 1 && (
          <Select value={activeFile} onValueChange={setActiveFile}>
            <SelectTrigger className="w-auto h-6 text-xs border-0 bg-transparent p-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {files.map((file) => {
                const Icon = getFileIcon(file.filename);
                return (
                  <SelectItem key={file.filename} value={file.filename}>
                    <div className="flex items-center gap-2">
                      <Icon className="h-3 w-3" />
                      {file.filename}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        )}
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <CopyButton
          content={currentFile.code}
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0"
        />
      </div>
    </div>
  );
};

// Body component with syntax highlighted code and line numbers
const CodeBlockBody = () => {
  const { files, activeFile, showLineNumbers, theme } = useContext(CodeBlockContext);
  const currentFile = files.find(file => file.filename === activeFile);
  const [highlightedHtml, setHighlightedHtml] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!currentFile) return;

    const highlightCode = async () => {
      setIsLoading(true);
      try {
        const html = await codeToHtml(currentFile.code, {
          lang: currentFile.language as any,
          themes: {
            light: 'github-light',
            dark: 'github-dark',
          },
        });
        setHighlightedHtml(html);
      } catch (error) {
        console.error('Syntax highlighting error:', error);
        setHighlightedHtml(`<pre><code>${currentFile.code}</code></pre>`);
      } finally {
        setIsLoading(false);
      }
    };

    highlightCode();
  }, [currentFile, theme]);

  if (!currentFile) return null;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="relative overflow-auto">
      <div className="flex">
        {/* Line Numbers */}
        {showLineNumbers && (
          <div className="select-none bg-muted/20 px-3 py-4 text-xs font-mono text-muted-foreground border-r border-border">
            {currentFile.code.split('\n').map((_, index) => (
              <div key={index + 1} className="leading-6 text-right min-w-[2ch]">
                {index + 1}
              </div>
            ))}
          </div>
        )}

        {/* Code Content */}
        <div className="flex-1 min-w-0">
          {highlightedHtml ? (
            <div
              className={cn(
                "text-[13px] font-mono leading-6",
                "[&>pre]:px-4 [&>pre]:py-4 [&>pre]:!bg-transparent [&>pre]:m-0",
                "[&>pre>code]:block [&>pre>code]:whitespace-pre",
                "overflow-x-auto custom-scrollbar",
                // Dark mode support
                "dark:[&_.shiki]:!text-[var(--shiki-dark)]",
                "dark:[&_.shiki]:!bg-[var(--shiki-dark-bg)]",
                "dark:[&_.shiki_span]:!text-[var(--shiki-dark)]"
              )}
              dangerouslySetInnerHTML={{ __html: highlightedHtml }}
            />
          ) : (
            <div className="px-4 py-4">
              <pre className="text-[13px] font-mono leading-6 whitespace-pre-wrap">
                <code>{currentFile.code}</code>
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export type CodeBlockCodeProps = {
  code: string;
  language?: string;
  theme?: string;
  className?: string;
} & React.HTMLProps<HTMLDivElement>;

function CodeBlockCode({
  code,
  language = "tsx",
  theme = "github-dark",
  className,
  ...props
}: CodeBlockCodeProps) {
  const [highlightedHtml, setHighlightedHtml] = useState<string | null>(null);

  useEffect(() => {
    async function highlight() {
      if (!code) {
        setHighlightedHtml("<pre><code></code></pre>");
        return;
      }

      try {
        const html = await codeToHtml(code, {
          lang: language,
          themes: {
            light: 'github-light',
            dark: 'github-dark',
          }
        });
        setHighlightedHtml(html);
      } catch (error) {
        console.error('Syntax highlighting error:', error);
        setHighlightedHtml(`<pre><code>${code}</code></pre>`);
      }
    }
    highlight();
  }, [code, language, theme]);

  const classNames = cn(
    "min-w-0 overflow-x-auto custom-scrollbar text-[13px] bg-inherit font-mono [&>pre]:px-4 [&>pre]:py-4 [&>pre]:!bg-transparent [&>pre]:m-0",
    // Dark mode support
    "dark:[&_.shiki]:!text-[var(--shiki-dark)]",
    "dark:[&_.shiki]:!bg-[var(--shiki-dark-bg)]",
    "dark:[&_.shiki_span]:!text-[var(--shiki-dark)]",
    className
  );

  // SSR fallback: render plain code if not hydrated yet
  return highlightedHtml ? (
    <div
      className={classNames}
      dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      {...props}
    />
  ) : (
    <div className={classNames} {...props}>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export type CodeBlockGroupProps = React.HTMLAttributes<HTMLDivElement>;

function CodeBlockGroup({
  children,
  className,
  ...props
}: CodeBlockGroupProps) {
  return (
    <div
      className={cn("flex items-center justify-between", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export { CodeBlockGroup, CodeBlockCode, CodeBlock };
