"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Markdown } from "@/components/ui/markdown";
import { cleanSearchResult } from "@/lib/content-cleaner";

interface ToolkitCardProps {
  clientToolkit: {
    icon: React.ComponentType<{ className?: string }>;
    name: string;
  };
  toolInvocation: {
    state: "call" | "partial-call" | "result";
  };
  argsDefined?: boolean;
  children: React.ReactNode;
}

export function ToolkitCard({
  clientToolkit,
  toolInvocation,
  argsDefined = true,
  children,
}: ToolkitCardProps) {
  return (
    <Card className="gap-0 overflow-hidden p-0">
      <HStack className="border-b p-2">
        <clientToolkit.icon className="size-4" />
        {toolInvocation.state === "result" ? (
          <span className="text-lg font-medium">
            {clientToolkit.name} Toolkit
          </span>
        ) : (
          <AnimatedShinyText className="text-lg font-medium">
            {clientToolkit.name} Toolkit
          </AnimatedShinyText>
        )}
        <AnimatePresence>
          {(toolInvocation.state === "call" ||
            toolInvocation.state === "partial-call") && (
            <motion.div
              initial={{
                opacity: argsDefined ? 1 : 0,
                scale: argsDefined ? 1 : 0.8,
              }}
              animate={{ opacity: 1, scale: argsDefined ? 1 : 1 }}
              // exit={{ opacity: 0, scale: argsDefined ? 1 : 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <Loader2 className="size-4 animate-spin opacity-60" />
            </motion.div>
          )}
        </AnimatePresence>
      </HStack>
      <motion.div
        className="p-2"
        layout={!argsDefined ? true : undefined}
      >
        {children}
      </motion.div>
    </Card>
  );
}

// Results List Component
interface Result {
  title: string;
  url: string;
  snippet?: string;
  content?: string;
  favicon?: string;
  image?: string;
  publishedDate?: string;
  author?: string;
  [key: string]: any;
}

interface ResultItemProps {
  result: Result;
  index: number;
  linkText?: string;
}

function ResultItem({ result, index, linkText = "View" }: ResultItemProps) {
  const cleanedResult = cleanSearchResult(result);

  return (
    <Dialog key={index}>
      <DialogTrigger asChild>
        <HStack className="group w-full items-center border-b py-2 last:border-b-0 last:pb-0">
          <div className="mt-1 size-4 shrink-0 overflow-hidden rounded-sm">
            {cleanedResult.favicon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={cleanedResult.favicon}
                alt="Favicon"
                className="size-full"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="bg-gradient-to-br from-blue-100 to-blue-200 size-full rounded-sm flex items-center justify-center border border-blue-300">
                        <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                      </div>
                    `;
                  }
                }}
              />
            ) : (
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 size-full rounded-sm flex items-center justify-center border border-blue-300">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              </div>
            )}
          </div>
          <VStack className="flex w-full items-start gap-0">
            <h3 className="line-clamp-2 cursor-pointer hover:text-primary transition-colors duration-200 font-medium">
              {cleanedResult.title}
            </h3>
            <p className="text-muted-foreground text-xs">
              {cleanedResult.publishedDate
                ? new Date(cleanedResult.publishedDate).toLocaleDateString()
                : "No published date"}
              {cleanedResult.author && <> • {cleanedResult.author}</>}
            </p>
          </VStack>
          <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
            {cleanedResult.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={cleanedResult.image}
                alt={`Image for ${cleanedResult.title}`}
                className="h-full w-full object-cover rounded-lg transition-opacity duration-200"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center border border-blue-300">
                        <div class="w-4 h-4 bg-blue-500 rounded-full"></div>
                      </div>
                    `;
                  }
                }}
              />
            ) : (
              <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center border border-blue-300">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              </div>
            )}
          </div>
        </HStack>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{cleanedResult.title}</DialogTitle>
          <DialogDescription>
            {cleanedResult.publishedDate
              ? new Date(cleanedResult.publishedDate).toLocaleDateString()
              : "No published date"}
            {cleanedResult.author && <> • {cleanedResult.author}</>}
          </DialogDescription>
        </DialogHeader>
        <div className="w-full overflow-hidden">
          <Markdown>{cleanedResult.content || cleanedResult.snippet || "No content available"}</Markdown>
        </div>
        <DialogFooter>
          <Link
            href={cleanedResult.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary/80 hover:bg-primary/10 rounded-md px-3 py-2 transition-colors duration-200 font-medium cursor-pointer inline-flex items-center gap-2"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              window.open(cleanedResult.url, '_blank', 'noopener,noreferrer');
            }}
          >
            {linkText}
          </Link>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface ResultsListProps {
  results: Result[];
  title?: string;
  emptyMessage?: string;
  linkText?: string;
}

export function ResultsList({
  results,
  title = "Results",
  emptyMessage = "No results found",
  linkText = "View",
}: ResultsListProps) {
  if (!results || results.length === 0) {
    return <div className="text-gray-500">{emptyMessage}</div>;
  }
  
  return (
    <div className="">
      <h1 className="text-muted-foreground text-sm font-medium">{title}</h1>
      <div className="flex flex-col">
        {results.map((result, index) => (
          <ResultItem
            key={index}
            result={result}
            index={index}
            linkText={linkText}
          />
        ))}
      </div>
    </div>
  );
}
