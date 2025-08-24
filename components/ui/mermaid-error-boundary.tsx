"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { IconAlertTriangle, IconRefresh } from "@tabler/icons-react";

interface MermaidErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: React.ErrorInfo;
}

interface MermaidErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error?: Error; resetError: () => void }>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

class MermaidErrorBoundary extends React.Component<
  MermaidErrorBoundaryProps,
  MermaidErrorBoundaryState
> {
  constructor(props: MermaidErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): MermaidErrorBoundaryState {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log the error with specific context for Mermaid issues
    console.error('MermaidErrorBoundary caught an error:', error, errorInfo);
    
    // Check if it's a DOM-related error
    const isDOMError = error.message.toLowerCase().includes('parentnode') ||
                      error.message.toLowerCase().includes('cannot read properties of null') ||
                      error.message.toLowerCase().includes('dom manipulation');
    
    if (isDOMError) {
      console.error('DOM manipulation error detected in Mermaid component');
    }
    
    // Store error info for debugging
    this.setState({ errorInfo });
    
    // Call the onError prop if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Render fallback UI
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return <FallbackComponent error={this.state.error} resetError={this.resetError} />;
      }

      // Default fallback UI for Mermaid errors
      return (
        <div className="flex flex-col items-center justify-center p-6 text-center border border-destructive/20 rounded-lg bg-destructive/5">
          <div className="mb-4">
            <IconAlertTriangle className="h-8 w-8 text-destructive mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-destructive">Diagram Rendering Error</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-md">
              {this.state.error?.message.includes('parentNode') || 
               this.state.error?.message.includes('Cannot read properties of null')
                ? 'A DOM manipulation error occurred while rendering the diagram. This is usually temporary.'
                : 'An error occurred while rendering the Mermaid diagram.'}
            </p>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-3 text-left">
                <summary className="cursor-pointer text-xs text-muted-foreground hover:text-foreground">
                  Error Details (Development)
                </summary>
                <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto max-h-32">
                  {this.state.error.message}
                  {this.state.error.stack && '\n\nStack:\n' + this.state.error.stack}
                </pre>
              </details>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              onClick={this.resetError}
              variant="outline"
              size="sm"
              className="h-8"
            >
              <IconRefresh className="h-3 w-3 mr-1" />
              Try Again
            </Button>
            <Button
              onClick={this.handleReload}
              variant="outline"
              size="sm"
              className="h-8"
            >
              Reload Page
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Hook version for functional components
export function useMermaidErrorBoundary() {
  const [error, setError] = React.useState<Error | null>(null);

  const resetError = React.useCallback(() => {
    setError(null);
  }, []);

  const captureError = React.useCallback((error: Error) => {
    // Log Mermaid-specific errors
    console.error('Mermaid error captured:', error);
    setError(error);
  }, []);

  React.useEffect(() => {
    if (error) {
      throw error;
    }
  }, [error]);

  return { captureError, resetError };
}

// Simple wrapper component for easy use
export function MermaidErrorWrapper({
  children,
  onError
}: {
  children: React.ReactNode;
  onError?: (error: Error) => void;
}) {
  const handleError = React.useCallback((error: Error, errorInfo: React.ErrorInfo) => {
    console.error('Mermaid wrapper error:', error, errorInfo);
    onError?.(error);
  }, [onError]);

  return (
    <MermaidErrorBoundary onError={handleError}>
      {children}
    </MermaidErrorBoundary>
  );
}

export default MermaidErrorBoundary;
