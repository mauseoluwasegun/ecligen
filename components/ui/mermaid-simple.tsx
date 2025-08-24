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
import { isElementConnected, safeQuerySelector } from "@/lib/dom-utils";

export interface MermaidSimpleProps {
  definition: string;
  className?: string;
  title?: string;
  showToolbar?: boolean;
}

function MermaidSimpleComponent({
  definition,
  className,
  title,
  showToolbar = true,
}: MermaidSimpleProps) {
  const { resolvedTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [svgContent, setSvgContent] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted (client-side only)
  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === 'dark';

  const renderDiagram = useCallback(async () => {
    if (!mounted || !definition?.trim()) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log('Rendering Mermaid diagram:', {
        title,
        definitionLength: definition.length,
        definitionStart: definition.substring(0, 50) + '...'
      });

      // Dynamic import of mermaid
      const mermaid = await import('mermaid');
      
      // Initialize with basic config
      mermaid.default.initialize({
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
        flowchart: {
          useMaxWidth: true,
          htmlLabels: true,
        },
        sequence: {
          useMaxWidth: true,
        },
        gantt: {
          useMaxWidth: true,
        },
        pie: {
          useMaxWidth: true,
        },
        class: {
          useMaxWidth: true,
        },
        state: {
          useMaxWidth: true,
        },
        er: {
          useMaxWidth: true,
        },
        gitgraph: {
          useMaxWidth: true,
          mainBranchName: 'main',
          showBranches: true,
          showCommitLabel: true,
        },
      });

      // Validate syntax with better error handling
      try {
        const isValid = await mermaid.default.parse(definition);
        if (!isValid) {
          throw new Error('Invalid Mermaid syntax - diagram failed validation');
        }
      } catch (parseError: any) {
        // Provide more specific error information
        const errorMessage = parseError.message || 'Unknown parse error';
        throw new Error(`Mermaid parse error: ${errorMessage}`);
      }

      // Render diagram
      const elementId = `mermaid-simple-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const { svg } = await mermaid.default.render(elementId, definition);
      
      setSvgContent(svg);
      
    } catch (err: any) {
      console.error('Mermaid render error:', err);
      setError(err.message || 'Failed to render diagram');
    } finally {
      setIsLoading(false);
    }
  }, [definition, isDark, mounted]);

  // Render when definition or theme changes
  useEffect(() => {
    if (mounted) {
      renderDiagram();
    }
  }, [renderDiagram]);

  // Export as PNG - Pure SVG approach without html2canvas
  const exportAsPNG = useCallback(async () => {
    if (!svgContent || !containerRef.current) {
      toast.error('No diagram to export');
      return;
    }

    try {
      // Check if container still exists and is connected to DOM
      if (!isElementConnected(containerRef.current)) {
        toast.error('Container not available - component may have been unmounted');
        return;
      }

      const svgElement = safeQuerySelector<SVGElement>(containerRef.current, 'svg');

      if (!svgElement || !isElementConnected(svgElement)) {
        toast.error('No SVG element found or SVG not properly attached');
        return;
      }

      // Enhanced SVG to PNG conversion with taint protection
      const convertSvgToPng = async (): Promise<string> => {
        // Clone the SVG to avoid modifying the original
        const clonedSvg = svgElement.cloneNode(true) as SVGElement;

        // Get SVG dimensions
        const svgRect = svgElement.getBoundingClientRect();
        let width = svgRect.width;
        let height = svgRect.height;

        // Fallback to viewBox if dimensions are 0
        if (width === 0 || height === 0) {
          const viewBox = clonedSvg.getAttribute('viewBox');
          if (viewBox) {
            const [, , vbWidth, vbHeight] = viewBox.split(' ').map(Number);
            width = vbWidth || 800;
            height = vbHeight || 600;
          } else {
            width = 800;
            height = 600;
          }
        }

        // Clean the SVG to prevent taint issues
        const cleanSvg = (element: Element) => {
          // Remove any external references that could cause taint
          element.removeAttribute('href');
          element.removeAttribute('xlink:href');

          // Process all child elements
          Array.from(element.children).forEach(child => cleanSvg(child));
        };

        cleanSvg(clonedSvg);

        // Set explicit dimensions and namespaces
        clonedSvg.setAttribute('width', width.toString());
        clonedSvg.setAttribute('height', height.toString());
        clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

        // Add background rectangle
        const bgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        bgRect.setAttribute('width', '100%');
        bgRect.setAttribute('height', '100%');
        bgRect.setAttribute('fill', isDark ? '#0f172a' : '#ffffff');
        clonedSvg.insertBefore(bgRect, clonedSvg.firstChild);

        // Create a data URL directly from SVG string to avoid blob taint issues
        const svgData = new XMLSerializer().serializeToString(clonedSvg);
        const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgData)}`;

        // Create canvas
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });

        if (!ctx) {
          throw new Error('Could not get canvas context');
        }

        // Set high resolution
        const scale = 2;
        canvas.width = width * scale;
        canvas.height = height * scale;
        ctx.scale(scale, scale);

        // Load and draw image
        const img = new Image();

        return new Promise((resolve, reject) => {
          img.onload = () => {
            try {
              // Fill background first
              ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
              ctx.fillRect(0, 0, width, height);

              // Draw the SVG
              ctx.drawImage(img, 0, 0, width, height);

              // Try to export - if it fails due to taint, we'll catch it
              const dataUrl = canvas.toDataURL('image/png', 1.0);
              resolve(dataUrl);
            } catch (drawError: any) {
              // If canvas is tainted, reject with specific error
              if (drawError.name === 'SecurityError') {
                reject(new Error('Canvas tainted - cannot export PNG'));
              } else {
                reject(drawError);
              }
            }
          };

          img.onerror = () => {
            reject(new Error('Failed to load SVG image'));
          };

          // Use data URL instead of blob to avoid CORS issues
          img.src = svgDataUrl;
        });
      };

      // Try the enhanced SVG conversion
      try {
        const dataUrl = await convertSvgToPng();

        // Download the image
        const link = document.createElement('a');
        link.download = `${title?.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'mermaid-diagram'}.png`;
        link.href = dataUrl;
        link.click();

        toast.success('Diagram exported successfully');
        return;

      } catch (svgError) {
        console.warn('Enhanced SVG export failed, trying simple method:', svgError);

        // Method 2: Alternative approach using OffscreenCanvas if available
        const alternativeSvgToPng = async (): Promise<string> => {
          // Get SVG content and clean it
          let svgData = new XMLSerializer().serializeToString(svgElement);

          // Remove any potential taint sources
          svgData = svgData.replace(/href="[^"]*"/g, '');
          svgData = svgData.replace(/xlink:href="[^"]*"/g, '');

          // Create a clean SVG with embedded background
          const cleanSvg = `
            <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
              <defs>
                <style>
                  .bg { fill: ${isDark ? '#0f172a' : '#ffffff'}; }
                  .content { font-family: ui-sans-serif, system-ui, sans-serif; }
                </style>
              </defs>
              <rect class="bg" width="100%" height="100%"/>
              <g class="content" transform="translate(50, 50) scale(0.8)">
                ${svgData.replace(/<svg[^>]*>/, '').replace(/<\/svg>$/, '')}
              </g>
            </svg>
          `;

          // Try OffscreenCanvas first (if available)
          if (typeof OffscreenCanvas !== 'undefined') {
            try {
              const offscreenCanvas = new OffscreenCanvas(1600, 1200);
              const ctx = offscreenCanvas.getContext('2d');

              if (ctx) {
                const img = new Image();
                const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleanSvg)}`;

                return new Promise((resolve, reject) => {
                  img.onload = async () => {
                    try {
                      ctx.drawImage(img, 0, 0, 1600, 1200);
                      const blob = await offscreenCanvas.convertToBlob({ type: 'image/png' });
                      const reader = new FileReader();
                      reader.onload = () => resolve(reader.result as string);
                      reader.onerror = () => reject(new Error('Failed to read blob'));
                      reader.readAsDataURL(blob);
                    } catch (err) {
                      reject(err);
                    }
                  };
                  img.onerror = () => reject(new Error('Failed to load image in OffscreenCanvas'));
                  img.src = dataUrl;
                });
              }
            } catch (offscreenError) {
              console.warn('OffscreenCanvas failed:', offscreenError);
            }
          }

          // Fallback to regular canvas with data URL
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          if (!ctx) {
            throw new Error('Could not get canvas context');
          }

          canvas.width = 1600;
          canvas.height = 1200;

          const img = new Image();
          const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleanSvg)}`;

          return new Promise((resolve, reject) => {
            img.onload = () => {
              try {
                ctx.drawImage(img, 0, 0, 1600, 1200);
                const result = canvas.toDataURL('image/png', 1.0);
                resolve(result);
              } catch (canvasError: any) {
                if (canvasError.name === 'SecurityError') {
                  reject(new Error('Canvas security error - cannot export'));
                } else {
                  reject(canvasError);
                }
              }
            };
            img.onerror = () => reject(new Error('Alternative SVG conversion failed'));
            img.src = dataUrl;
          });
        };

        try {
          const dataUrl = await alternativeSvgToPng();

          const link = document.createElement('a');
          link.download = `${title?.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'mermaid-diagram'}.png`;
          link.href = dataUrl;
          link.click();

          toast.success('Diagram exported successfully (alternative method)');
        } catch (alternativeError) {
          console.error('All export methods failed:', alternativeError);

          // Final fallback: offer SVG download
          const svgData = new XMLSerializer().serializeToString(svgElement);
          const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
          const svgUrl = URL.createObjectURL(svgBlob);

          const link = document.createElement('a');
          link.download = `${title?.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'mermaid-diagram'}.svg`;
          link.href = svgUrl;
          link.click();

          URL.revokeObjectURL(svgUrl);
          toast.success('Exported as SVG (PNG conversion failed)');
        }
      }

    } catch (err: any) {
      console.error('Export error:', err);
      toast.error(`Failed to export diagram: ${err.message}`);
    }
  }, [svgContent, title, isDark]);

  // Open in live editor
  const openInLiveEditor = useCallback(() => {
    try {
      const encodedDefinition = encodeURIComponent(definition);
      const url = `https://mermaid.live/edit#pako:${encodedDefinition}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      toast.error('Failed to open live editor');
    }
  }, [definition]);

  // Don't render anything until mounted (prevents SSR issues)
  if (!mounted) {
    return (
      <div className={cn("relative min-h-[200px] border rounded-lg overflow-hidden bg-background", className)}>
        <div className="flex items-center justify-center h-32 text-muted-foreground">
          <IconLoader2 className="h-4 w-4 animate-spin mr-2" />
          Loading...
        </div>
      </div>
    );
  }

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
      
      {showToolbar && (
        <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="flex gap-1 bg-background/90 backdrop-blur-sm border rounded-md p-1 shadow-lg">
            <Button
              variant="ghost"
              size="sm"
              onClick={renderDiagram}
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

      <div 
        ref={containerRef}
        className={cn(
          "relative min-h-[200px] border rounded-lg overflow-hidden bg-background",
          isLoading && "flex items-center justify-center",
          error && "border-destructive/50 bg-destructive/5"
        )}
      >
        {isLoading && (
          <div className="flex items-center gap-2 text-muted-foreground">
            <IconLoader2 className="h-4 w-4 animate-spin" />
            <span className="text-sm">Rendering diagram...</span>
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center p-8 text-destructive">
            <div className="text-center">
              <IconAlertTriangle className="h-8 w-8 mx-auto mb-2" />
              <p className="font-medium">Failed to render diagram</p>
              <p className="text-sm text-muted-foreground mt-1">{error}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={renderDiagram}
                className="mt-3"
              >
                <IconRefresh className="h-3 w-3 mr-1" />
                Try Again
              </Button>
            </div>
          </div>
        )}

        {!isLoading && !error && svgContent && (
          <div 
            className="w-full h-full flex items-center justify-center p-4"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        )}
      </div>
    </div>
  );
}

const MermaidSimple = memo(MermaidSimpleComponent);
MermaidSimple.displayName = "MermaidSimple";

export { MermaidSimple };
