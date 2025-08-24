import { cn } from "@/lib/utils";
import { memo, useEffect, useState } from "react";
import ReactMarkdown, { Components } from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { CodeBlock, CodeBlockCode } from "@/components/ui/code-block";
import { MermaidFast } from "@/components/ui/mermaid-fast";
import { MermaidErrorWrapper } from "@/components/ui/mermaid-error-boundary";
import { useChatFont } from "@/hooks/use-chat-font";

export type MarkdownProps = {
  children: string;
  className?: string;
  components?: Partial<Components>;
};

function extractLanguage(className?: string): string {
  if (!className) return "plaintext";
  const match = className.match(/language-(\w+)/);
  return match ? match[1] : "plaintext";
}

// Math Block Component for rendering math code blocks
function MathBlock({ children }: { children: string }) {
  const [renderedMath, setRenderedMath] = useState<string>("");

  useEffect(() => {
    const renderMath = async () => {
      try {
        // Import katex dynamically to avoid SSR issues
        const katex = await import("katex");
        const html = katex.default.renderToString(children, {
          displayMode: true,
          throwOnError: false,
          errorColor: "#cc0000",
          strict: false,
        });
        setRenderedMath(html);
      } catch (error) {
        console.error("Error rendering math:", error);
        setRenderedMath(`<span style="color: #cc0000;">Error rendering math: ${children}</span>`);
      }
    };

    renderMath();
  }, [children]);

  return (
    <div className="my-4 p-4 bg-muted rounded-lg overflow-x-auto">
      {renderedMath ? (
        <div
          className="katex-display text-center"
          dangerouslySetInnerHTML={{ __html: renderedMath }}
        />
      ) : (
        <div className="text-center font-mono text-sm animate-pulse">
          Rendering math...
        </div>
      )}
    </div>
  );
}

const INITIAL_COMPONENTS: Partial<Components> = {
  a: function LinkComponent({ href, children, ...props }) {
    const isExternal = href?.startsWith('http');
    const isEmail = href?.startsWith('mailto:');

    // Extract domain for external links
    const getDomain = (url: string) => {
      try {
        return new URL(url).hostname.replace('www.', '');
      } catch {
        return '';
      }
    };

    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className={cn(
          // Base link styles
          "text-primary hover:text-primary/80 transition-all duration-200 font-medium",
          // Underline styles
          "underline decoration-primary/40 underline-offset-4 hover:decoration-primary/70",
          // Focus styles
          "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 rounded-sm",
          // Interactive styles
          "hover:bg-primary/5 px-1 py-0.5 -mx-1 -my-0.5 rounded-md",
          // Special styling for different link types
          {
            // External links - blue theme
            "text-blue-600 hover:text-blue-700 decoration-blue-400 hover:decoration-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:text-blue-300 dark:decoration-blue-500 dark:hover:decoration-blue-400 dark:hover:bg-blue-950/30": isExternal,
            // Email links - green theme
            "text-green-600 hover:text-green-700 decoration-green-400 hover:decoration-green-600 hover:bg-green-50 dark:text-green-400 dark:hover:text-green-300 dark:decoration-green-500 dark:hover:decoration-green-400 dark:hover:bg-green-950/30": isEmail,
          }
        )}
        title={isExternal ? `Open ${getDomain(href || '')} in new tab` : undefined}
        {...props}
      >
        {children}
        {isExternal && (
          <span className="inline-block ml-1 text-xs opacity-70 group-hover:opacity-100 transition-opacity">
            ↗
          </span>
        )}
      </a>
    );
  },
  code: function CodeComponent({ className, children, ...props }) {
    const isInline =
      !props.node?.position?.start.line ||
      props.node?.position?.start.line === props.node?.position?.end.line;

    if (isInline) {
      return (
        <span
          className={cn(
            "bg-primary-foreground rounded-sm px-1 font-mono text-sm",
            className
          )}
          {...props}
        >
          {children}
        </span>
      );
    }

    const language = extractLanguage(className);

    // Handle math code blocks
    if (language === "math") {
      return <MathBlock>{children as string}</MathBlock>;
    }

    // Handle mermaid diagrams
    if (language === "mermaid") {
      return (
        <MermaidErrorWrapper
          onError={(error) => {
            console.error('Mermaid diagram error in markdown:', error);
          }}
        >
          <MermaidFast
            definition={children as string}
            className="my-4"
            showToolbar={true}
          />
        </MermaidErrorWrapper>
      );
    }

    return (
      <CodeBlock className={className} code={children as string}>
        <CodeBlockCode code={children as string} language={language} />
      </CodeBlock>
    );
  },
  pre: function PreComponent({ children }) {
    return <>{children}</>;
  },
  // Add math components for inline and block math
  span: function SpanComponent({ className, children, ...props }) {
    if (className === "math math-inline") {
      return (
        <span className="katex-inline" {...props}>
          {children}
        </span>
      );
    }
    return <span className={className} {...props}>{children}</span>;
  },
  div: function DivComponent({ className, children, ...props }) {
    if (className === "math math-display") {
      return (
        <div className="katex-display my-4 text-center overflow-x-auto" {...props}>
          {children}
        </div>
      );
    }
    return <div className={className} {...props}>{children}</div>;
  },
};

function MarkdownComponent({
  children,
  className,
  components = INITIAL_COMPONENTS,
}: MarkdownProps) {
  const chatFontClass = useChatFont(); // Apply selected font to markdown content

  return (
    <div className={cn("min-w-0", chatFontClass, className)}>
      <ReactMarkdown
        remarkPlugins={[
          remarkGfm,
          remarkBreaks,
          [remarkMath, { singleDollarTextMath: true }]
        ]}
        rehypePlugins={[
          [rehypeKatex, {
            strict: false,
            throwOnError: false,
            errorColor: "#cc0000",
            output: "html",
            trust: true,
            macros: {
              "\\RR": "\\mathbb{R}",
              "\\NN": "\\mathbb{N}",
              "\\ZZ": "\\mathbb{Z}",
              "\\QQ": "\\mathbb{Q}",
              "\\CC": "\\mathbb{C}",
            }
          }]
        ]}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

const Markdown = memo(MarkdownComponent);
Markdown.displayName = "Markdown";

export { Markdown };
