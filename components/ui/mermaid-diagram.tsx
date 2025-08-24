"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  IconDownload,
  IconExternalLink,
  IconRefresh,
  IconAlertTriangle,
  IconLoader2
} from "@tabler/icons-react";
import { toast } from "sonner";
import dynamic from "next/dynamic";

export interface MermaidDiagramProps {
  /** The Mermaid diagram definition */
  definition: string;
  /** Optional CSS class name */
  className?: string;
  /** Optional title for the diagram */
  title?: string;
  /** Whether to show the toolbar with export/edit options */
  showToolbar?: boolean;
  /** Debounce delay for live updates in milliseconds */
  debounceDelay?: number;
  /** Custom theme configuration */
  customTheme?: Record<string, any>;
}

interface MermaidAPI {
  initialize: (config: any) => void;
  render: (id: string, definition: string) => Promise<{ svg: string; bindFunctions?: (element: Element) => void }>;
  parse: (definition: string) => Promise<boolean>;
}

// Comprehensive Mermaid configuration for different themes
const getMermaidConfig = (isDark: boolean, customTheme?: Record<string, any>) => ({
  startOnLoad: false,
  theme: isDark ? 'dark' : 'default',
  themeVariables: {
    ...(isDark ? {
      // Dark theme colors
      primaryColor: '#3b82f6',
      primaryTextColor: '#ffffff',
      primaryBorderColor: '#1e40af',
      lineColor: '#6b7280',
      sectionBkgColor: '#374151',
      altSectionBkgColor: '#4b5563',
      gridColor: '#6b7280',
      secondaryColor: '#1f2937',
      tertiaryColor: '#111827',
      background: '#0f172a',
      mainBkg: '#1e293b',
      secondBkg: '#334155',
      tertiaryBkg: '#475569',
      // Node colors
      cScale0: '#3b82f6',
      cScale1: '#10b981',
      cScale2: '#f59e0b',
      cScale3: '#ef4444',
      cScale4: '#8b5cf6',
      cScale5: '#06b6d4',
      cScale6: '#f97316',
      cScale7: '#84cc16',
      // Text colors
      labelTextColor: '#ffffff',
      nodeTextColor: '#ffffff',
      edgeLabelBackground: '#374151',
    } : {
      // Light theme colors
      primaryColor: '#3b82f6',
      primaryTextColor: '#1f2937',
      primaryBorderColor: '#2563eb',
      lineColor: '#6b7280',
      sectionBkgColor: '#f8fafc',
      altSectionBkgColor: '#f1f5f9',
      gridColor: '#e2e8f0',
      secondaryColor: '#e2e8f0',
      tertiaryColor: '#f8fafc',
      background: '#ffffff',
      mainBkg: '#ffffff',
      secondBkg: '#f8fafc',
      tertiaryBkg: '#f1f5f9',
      // Node colors
      cScale0: '#3b82f6',
      cScale1: '#10b981',
      cScale2: '#f59e0b',
      cScale3: '#ef4444',
      cScale4: '#8b5cf6',
      cScale5: '#06b6d4',
      cScale6: '#f97316',
      cScale7: '#84cc16',
      // Text colors
      labelTextColor: '#1f2937',
      nodeTextColor: '#1f2937',
      edgeLabelBackground: '#ffffff',
    }),
    ...customTheme,
  },
  fontFamily: 'ui-sans-serif, system-ui, sans-serif',
  fontSize: 14,
  // Comprehensive diagram type configurations
  flowchart: {
    useMaxWidth: true,
    htmlLabels: true,
    curve: 'basis',
    padding: 10,
  },
  sequence: {
    useMaxWidth: true,
    wrap: true,
    width: 150,
    height: 65,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
  },
  gantt: {
    useMaxWidth: true,
    leftPadding: 75,
    gridLineStartPadding: 35,
    fontSize: 11,
    sectionFontSize: 24,
    numberSectionStyles: 4,
  },
  journey: {
    useMaxWidth: true,
  },
  timeline: {
    useMaxWidth: true,
  },
  gitgraph: {
    useMaxWidth: true,
    mainBranchName: 'main',
    showBranches: true,
    showCommitLabel: true,
  },
  c4: {
    useMaxWidth: true,
    diagramMarginX: 50,
    diagramMarginY: 10,
  },
  sankey: {
    useMaxWidth: true,
  },
  xyChart: {
    useMaxWidth: true,
    width: 700,
    height: 500,
  },
  requirement: {
    useMaxWidth: true,
  },
  mindmap: {
    useMaxWidth: true,
    padding: 10,
  },
  quadrantChart: {
    useMaxWidth: true,
  },
  er: {
    useMaxWidth: true,
    diagramPadding: 20,
    layoutDirection: 'TB',
    minEntityWidth: 100,
    minEntityHeight: 75,
    entityPadding: 15,
    stroke: 'gray',
    fill: 'honeydew',
    fontSize: 12,
  },
  pie: {
    useMaxWidth: true,
    textPosition: 0.75,
  },
  class: {
    useMaxWidth: true,
  },
  state: {
    useMaxWidth: true,
  },
  git: {
    useMaxWidth: true,
  },
});

function MermaidDiagramComponent({
  definition,
  className,
  title,
  showToolbar = true,
  debounceDelay = 500,
  customTheme,
}: MermaidDiagramProps) {
  const { theme, resolvedTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const [mermaidAPI, setMermaidAPI] = useState<MermaidAPI | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>();
  const renderCountRef = useRef(0);

  // Determine if we're in dark mode
  const isDark = resolvedTheme === 'dark' || (theme === 'system' && resolvedTheme === 'dark');

  // Load Mermaid dynamically
  useEffect(() => {
    const loadMermaid = async () => {
      try {
        console.log('Loading Mermaid...');
        const mermaid = await import('mermaid');
        console.log('Mermaid loaded:', mermaid);

        // Check if we got the right object
        const mermaidInstance = mermaid.default || mermaid;
        console.log('Mermaid instance:', mermaidInstance);

        setMermaidAPI(mermaidInstance);
      } catch (err) {
        console.error('Failed to load Mermaid:', err);
        setError(`Failed to load Mermaid library: ${err}`);
        setIsLoading(false);
      }
    };

    loadMermaid();
  }, []);

  // Debounced render function for smooth updates
  const debouncedRender = useCallback(
    (def: string) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        renderDiagram(def);
      }, debounceDelay);
    },
    [debounceDelay]
  );

  // Main render function with comprehensive error handling
  const renderDiagram = useCallback(
    async (def: string) => {
      console.log('renderDiagram called with:', { mermaidAPI: !!mermaidAPI, def: def.substring(0, 50) + '...' });

      if (!mermaidAPI || !def.trim()) {
        console.log('Early return: no mermaidAPI or empty definition');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        console.log('Initializing Mermaid with theme:', isDark ? 'dark' : 'light');

        // Initialize Mermaid with current theme configuration
        const config = getMermaidConfig(isDark, customTheme);
        mermaidAPI.initialize(config);
        console.log('Mermaid initialized with config');

        // Validate syntax first
        console.log('Validating syntax...');
        const isValid = await mermaidAPI.parse(def);
        console.log('Syntax validation result:', isValid);

        if (!isValid) {
          throw new Error('Invalid Mermaid syntax');
        }

        // Generate unique ID for this render to avoid conflicts
        const renderCount = ++renderCountRef.current;
        const elementId = `mermaid-${renderCount}-${Date.now()}`;
        console.log('Rendering with ID:', elementId);

        // Render the diagram
        const result = await mermaidAPI.render(elementId, def);
        console.log('Render result:', { svgLength: result.svg?.length, hasBindFunctions: !!result.bindFunctions });

        setSvgContent(result.svg);

        // Apply any interactive bindings after a short delay with safety checks
        if (result.bindFunctions && containerRef.current) {
          setTimeout(() => {
            try {
              // Check if container still exists and is connected to DOM
              if (containerRef.current && containerRef.current.parentNode) {
                const svgElement = containerRef.current.querySelector('svg');
                if (svgElement && svgElement.parentNode) {
                  result.bindFunctions!(svgElement);
                }
              }
            } catch (error) {
              console.warn('Error applying Mermaid bindings:', error);
              // Ignore binding errors to prevent crashes
            }
          }, 100);
        }

      } catch (err: any) {
        console.error('Mermaid render error:', err);
        setError(err.message || 'Failed to render diagram');
      } finally {
        setIsLoading(false);
      }
    },
    [mermaidAPI, isDark, customTheme]
  );

  // Effect to handle definition changes with debouncing
  useEffect(() => {
    if (mermaidAPI && definition) {
      debouncedRender(definition);
    }

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [definition, mermaidAPI, debouncedRender]);

  // Effect to re-render when theme changes
  useEffect(() => {
    if (mermaidAPI && definition && !isLoading) {
      renderDiagram(definition);
    }
  }, [isDark, mermaidAPI, definition, renderDiagram]);

  // High-quality PNG export functionality
  const exportAsPNG = useCallback(async () => {
    if (!svgContent || !containerRef.current) {
      toast.error('No diagram to export');
      return;
    }

    try {
      const html2canvas = await import('html2canvas');
      const svgElement = containerRef.current.querySelector('svg');
      
      if (!svgElement) {
        toast.error('No SVG element found');
        return;
      }

      // Create a temporary container with proper background for export
      const tempContainer = document.createElement('div');
      tempContainer.style.cssText = `
        position: absolute;
        top: -9999px;
        left: -9999px;
        background: ${isDark ? '#0f172a' : '#ffffff'};
        padding: 20px;
        border-radius: 8px;
        font-family: ui-sans-serif, system-ui, sans-serif;
      `;
      
      const clonedSvg = svgElement.cloneNode(true) as SVGElement;
      tempContainer.appendChild(clonedSvg);
      document.body.appendChild(tempContainer);

      // Generate high-quality canvas
      const canvas = await html2canvas.default(tempContainer, {
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
        scale: 2, // 2x resolution for crisp images
        useCORS: true,
        allowTaint: true,
        logging: false,
      });

      document.body.removeChild(tempContainer);

      // Create and trigger download
      const link = document.createElement('a');
      link.download = `${title?.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'mermaid-diagram'}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();

      toast.success('Diagram exported successfully');
    } catch (err) {
      console.error('Export error:', err);
      toast.error('Failed to export diagram');
    }
  }, [svgContent, title, isDark]);

  // Integration with Mermaid Live Editor
  const openInLiveEditor = useCallback(() => {
    try {
      const encodedDefinition = encodeURIComponent(definition);
      const url = `https://mermaid.live/edit#pako:${encodedDefinition}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error('Failed to open live editor:', err);
      toast.error('Failed to open live editor');
    }
  }, [definition]);

  // Refresh diagram functionality
  const refreshDiagram = useCallback(() => {
    if (definition) {
      renderDiagram(definition);
    }
  }, [definition, renderDiagram]);

  // Handle empty definition
  if (!definition?.trim()) {
    return (
      <div className={cn(
        "flex items-center justify-center p-8 text-muted-foreground border border-dashed rounded-lg",
        className
      )}>
        <div className="text-center">
          <IconAlertTriangle className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p>No diagram definition provided</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative group", className)}>
      {title && (
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        </div>
      )}
      
      {/* Interactive toolbar - appears on hover */}
      {showToolbar && (
        <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="flex gap-1 bg-background/90 backdrop-blur-sm border rounded-md p-1 shadow-lg">
            <Button
              variant="ghost"
              size="sm"
              onClick={refreshDiagram}
              disabled={isLoading}
              className="h-7 w-7 p-0"
              title="Refresh diagram"
            >
              <IconRefresh className={cn("h-3 w-3", isLoading && "animate-spin")} />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={exportAsPNG}
              disabled={isLoading || !!error}
              className="h-7 w-7 p-0"
              title="Export as PNG"
            >
              <IconDownload className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={openInLiveEditor}
              className="h-7 w-7 p-0"
              title="Open in Mermaid Live Editor"
            >
              <IconExternalLink className="h-3 w-3" />
            </Button>
          </div>
        </div>
      )}

      {/* Main diagram container */}
      <div 
        ref={containerRef}
        className={cn(
          "relative min-h-[200px] border rounded-lg overflow-hidden",
          "bg-background transition-colors duration-200",
          isLoading && "flex items-center justify-center",
          error && "border-destructive/50 bg-destructive/5"
        )}
      >
        {/* Loading state */}
        {isLoading && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <IconLoader2 className="h-4 w-4 animate-spin" />
            <span className="text-sm">Rendering diagram...</span>
          </div>
        )}

        {/* Error state with retry option */}
        {error && (
          <div className="flex items-center justify-center p-8 text-destructive">
            <div className="text-center">
              <IconAlertTriangle className="h-8 w-8 mx-auto mb-2" />
              <p className="font-medium">Failed to render diagram</p>
              <p className="text-sm text-muted-foreground mt-1">{error}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={refreshDiagram}
                className="mt-3"
              >
                <IconRefresh className="h-3 w-3 mr-1" />
                Try Again
              </Button>
            </div>
          </div>
        )}

        {/* Rendered diagram */}
        {!isLoading && !error && svgContent && (
          <div
            className="w-full h-full flex items-center justify-center p-4"
            dangerouslySetInnerHTML={{ __html: svgContent }}
            onError={(e) => {
              console.warn('SVG rendering error:', e);
              setError('SVG rendering failed');
            }}
          />
        )}
      </div>
    </div>
  );
}

// Memoized component for performance
const MermaidDiagram = memo(MermaidDiagramComponent);
MermaidDiagram.displayName = "MermaidDiagram";

export { MermaidDiagram };
