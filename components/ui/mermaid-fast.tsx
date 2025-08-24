"use client";

import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { memo, useCallback, useEffect, useRef, useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { 
  IconDownload, 
  IconExternalLink, 
  IconRefresh, 
  IconAlertTriangle,
  IconLoader2 
} from "@tabler/icons-react";
import { toast } from "sonner";

export interface MermaidFastProps {
  definition: string;
  className?: string;
  title?: string;
  showToolbar?: boolean;
}

// Mermaid instance cache to avoid repeated imports
let mermaidInstance: any = null;
let mermaidPromise: Promise<any> | null = null;

// Preload mermaid library
const preloadMermaid = () => {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then(module => {
      mermaidInstance = module.default;
      return mermaidInstance;
    });
  }
  return mermaidPromise;
};

// Start preloading immediately
if (typeof window !== 'undefined') {
  preloadMermaid();
}

// Extracted PNG export function for better SVG handling
const exportSvgToPng = async (svgElement: SVGElement, title?: string, isDark?: boolean): Promise<void> => {
  try {
    // Get dimensions with fallbacks
    const rect = svgElement.getBoundingClientRect();
    let width = rect.width || 800;
    let height = rect.height || 600;

    // If dimensions are still 0, try getting from SVG attributes
    if (width === 0 || height === 0) {
      const svgWidth = svgElement.getAttribute('width');
      const svgHeight = svgElement.getAttribute('height');
      const viewBox = svgElement.getAttribute('viewBox');

      if (svgWidth && svgHeight) {
        width = parseFloat(svgWidth) || 800;
        height = parseFloat(svgHeight) || 600;
      } else if (viewBox) {
        const [, , vbWidth, vbHeight] = viewBox.split(' ').map(Number);
        width = vbWidth || 800;
        height = vbHeight || 600;
      }
    }

    // Clone and clean the SVG
    const clonedSvg = svgElement.cloneNode(true) as SVGElement;
    clonedSvg.setAttribute('width', width.toString());
    clonedSvg.setAttribute('height', height.toString());
    clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    // Create clean SVG with background
    const svgData = new XMLSerializer().serializeToString(clonedSvg);
    const cleanSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        <rect width="100%" height="100%" fill="${isDark ? '#0f172a' : '#ffffff'}"/>
        <g>
          ${svgData.replace(/<svg[^>]*>/, '').replace(/<\/svg>$/, '')}
        </g>
      </svg>
    `;

    // Create canvas with high resolution
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas not supported');

    const scale = 2; // High resolution
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);

    // Convert SVG to image
    const img = new Image();
    const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleanSvg)}`;

    await new Promise<void>((resolve, reject) => {
      img.onload = () => {
        try {
          ctx.drawImage(img, 0, 0, width, height);
          resolve();
        } catch (drawError) {
          reject(drawError);
        }
      };
      img.onerror = () => reject(new Error('Failed to load SVG image'));
      img.src = dataUrl;
    });

    // Download the image
    const link = document.createElement('a');
    link.download = `${title?.replace(/[^a-z0-9]/gi, '_') || 'mermaid-diagram'}.png`;
    link.href = canvas.toDataURL('image/png', 0.95);
    link.click();

    toast.success('Diagram exported successfully');
  } catch (error: any) {
    console.error('PNG export error:', error);
    toast.error(`Export failed: ${error.message}`);
  }
};

function MermaidFastComponent({
  definition,
  className,
  title,
  showToolbar = true,
}: MermaidFastProps) {
  const { resolvedTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [svgContent, setSvgContent] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);
  const renderIdRef = useRef(0);
  const instanceId = useRef(`mermaid-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);

  const isDark = resolvedTheme === 'dark';

  // Memoized config to prevent unnecessary re-renders
  const mermaidConfig = useMemo(() => ({
    startOnLoad: false,
    theme: isDark ? 'dark' : 'default',
    themeVariables: {
      primaryColor: isDark ? '#3b82f6' : '#3b82f6',
      primaryTextColor: isDark ? '#ffffff' : '#1f2937',
      primaryBorderColor: isDark ? '#1e40af' : '#2563eb',
      lineColor: isDark ? '#6b7280' : '#6b7280',
      background: isDark ? '#0f172a' : '#ffffff',
      mainBkg: isDark ? '#1e293b' : '#ffffff',
      secondBkg: isDark ? '#334155' : '#f8fafc',
    },
    fontFamily: 'ui-sans-serif, system-ui, sans-serif',
    fontSize: 14,
    flowchart: { useMaxWidth: true, htmlLabels: true },
    sequence: { useMaxWidth: true },
    gantt: { useMaxWidth: true },
    pie: { useMaxWidth: true },
    class: { useMaxWidth: true },
    state: { useMaxWidth: true },
    er: { useMaxWidth: true },
    gitgraph: {
      useMaxWidth: true,
      mainBranchName: 'main',
      showBranches: true,
      showCommitLabel: true,
    },
  }), [isDark]);

  // Silent render function - no error display to users
  const renderDiagram = useCallback(async () => {
    if (!definition?.trim()) {
      setIsLoading(false);
      setSvgContent(""); // Clear any previous content
      return;
    }

    const currentRenderId = ++renderIdRef.current;
    setIsLoading(true);

    try {
      // Use cached instance or wait for preload
      const mermaid = mermaidInstance || await preloadMermaid();

      // Check if this render is still current
      if (currentRenderId !== renderIdRef.current) return;

      // Initialize with memoized config
      mermaid.initialize(mermaidConfig);

      // Quick syntax validation (silently fail if invalid)
      try {
        await mermaid.parse(definition);
      } catch (parseError: any) {
        // Log error for debugging but don't show to user
        console.warn('Mermaid parse error (hidden from user):', parseError.message);
        if (currentRenderId === renderIdRef.current) {
          setIsLoading(false);
          setSvgContent(""); // Clear content on error
        }
        return;
      }

      // Check again if render is still current
      if (currentRenderId !== renderIdRef.current) return;

      // Render with unique ID combining instance and render
      const elementId = `${instanceId.current}-${currentRenderId}`;
      const { svg } = await mermaid.render(elementId, definition);

      // Final check before setting content
      if (currentRenderId === renderIdRef.current) {
        setSvgContent(svg);
      }

    } catch (err: any) {
      // Log error for debugging but don't show to user
      console.warn('Mermaid render error (hidden from user):', err.message || 'Render failed');
      if (currentRenderId === renderIdRef.current) {
        setSvgContent(""); // Clear content on error
      }
    } finally {
      if (currentRenderId === renderIdRef.current) {
        setIsLoading(false);
      }
    }
  }, [definition, mermaidConfig]);

  // Immediate render on mount and definition change
  useEffect(() => {
    renderDiagram();
  }, [renderDiagram]);

  // Fast PNG export with improved SVG handling
  const exportAsPNG = useCallback(async () => {
    if (!svgContent || !containerRef.current) {
      toast.error('No diagram to export');
      return;
    }

    try {
      // Wait a moment for DOM to settle after rapid renders
      await new Promise(resolve => setTimeout(resolve, 100));

      // Check if container still exists and is connected to DOM
      if (!containerRef.current || !containerRef.current.parentNode) {
        toast.error('Container not available - component may have been unmounted');
        return;
      }

      const svgElement = containerRef.current.querySelector('svg');
      if (!svgElement) {
        // Try to recreate SVG from stored content
        if (svgContent) {
          try {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = svgContent;
            const tempSvg = tempDiv.querySelector('svg');
            if (tempSvg) {
              // Use the SVG from stored content
              return await exportSvgToPng(tempSvg as SVGElement, title, isDark);
            }
          } catch (error) {
            console.warn('Error recreating SVG from content:', error);
          }
        }
        toast.error('SVG not found - diagram may still be rendering');
        return;
      }

      return await exportSvgToPng(svgElement, title, isDark);
    } catch (err) {
      toast.error('Export failed');
    }
  }, [svgContent, title, isDark]);

  // Open in live editor
  const openInLiveEditor = useCallback(() => {
    const url = `https://mermaid.live/edit#pako:${encodeURIComponent(definition)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [definition]);

  // Handle SVG rendering errors silently
  const handleSvgError = useCallback((e: React.SyntheticEvent<HTMLDivElement, Event>) => {
    console.warn('SVG rendering error (hidden from user):', e);
    // Don't show error to user, just clear the content
    setSvgContent("");
  }, []);

  // Early return for empty definition - clean empty state
  if (!definition?.trim()) {
    return (
      <div className={cn("flex items-center justify-center p-4 text-muted-foreground border border-dashed rounded-lg", className)}>
        <div className="text-center">
          <div className="h-6 w-6 mx-auto mb-2 opacity-30 rounded-full border-2 border-dashed border-current"></div>
          <span className="text-sm opacity-60">No diagram definition</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative group", className)}>
      {title && (
        <div className="mb-2">
          <h3 className="text-base font-medium text-foreground">{title}</h3>
        </div>
      )}
      
      {/* Optimized toolbar - show when not loading and has content */}
      {showToolbar && !isLoading && svgContent && (
        <div className="absolute top-1 right-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <div className="flex gap-1 bg-background/95 backdrop-blur-sm border rounded p-1 shadow-sm">
            <Button
              variant="ghost"
              size="sm"
              onClick={renderDiagram}
              className="h-6 w-6 p-0"
              title="Refresh"
            >
              <IconRefresh className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={exportAsPNG}
              className="h-6 w-6 p-0"
              title="Export PNG"
            >
              <IconDownload className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={openInLiveEditor}
              className="h-6 w-6 p-0"
              title="Live Editor"
            >
              <IconExternalLink className="h-3 w-3" />
            </Button>
          </div>
        </div>
      )}

      {/* Clean content container - only loading or diagram */}
      <div
        ref={containerRef}
        className={cn(
          "relative min-h-[150px] border rounded-lg overflow-hidden bg-background",
          isLoading && "flex items-center justify-center"
        )}
      >
        {isLoading && (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <IconLoader2 className="h-4 w-4 animate-spin" />
            <span>Rendering...</span>
          </div>
        )}

        {/* Show diagram when not loading and content exists */}
        {!isLoading && svgContent && (
          <div
            className="w-full h-full flex items-center justify-center p-2"
            dangerouslySetInnerHTML={{ __html: svgContent }}
            onError={handleSvgError}
          />
        )}

        {/* Show clean empty state when not loading and no content */}
        {!isLoading && !svgContent && (
          <div className="flex items-center justify-center p-4 text-muted-foreground">
            <div className="text-center">
              <div className="h-6 w-6 mx-auto mb-2 opacity-30 rounded-full border-2 border-dashed border-current"></div>
              <p className="text-sm opacity-60">No diagram available</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Memoized component with custom comparison
const MermaidFast = memo(MermaidFastComponent, (prevProps, nextProps) => {
  return (
    prevProps.definition === nextProps.definition &&
    prevProps.title === nextProps.title &&
    prevProps.showToolbar === nextProps.showToolbar &&
    prevProps.className === nextProps.className
  );
});

MermaidFast.displayName = "MermaidFast";

export { MermaidFast };
