"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
// Using safe icon imports that are guaranteed to exist
import { IconSearch, IconPhoto, IconBrain, IconTool, IconX } from "@tabler/icons-react";
import { ModelId } from "@/config/models";
import { getModelConfig, getAutoEnabledTools, modelHasToolAccess, getModelAvailableTools } from "@/lib/models";
import { cn } from "@/lib/utils";

interface ToolStatusIndicatorProps {
  modelId: ModelId;
  userToolsEnabled: {
    search: boolean;
    generateImage: boolean;
    memory: boolean;
  };
  className?: string;
  compact?: boolean;
}

interface ToolStatus {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  enabled: boolean;
  available: boolean;
  reason?: string;
}

export function ToolStatusIndicator({ 
  modelId, 
  userToolsEnabled, 
  className,
  compact = false 
}: ToolStatusIndicatorProps) {
  const modelConfig = getModelConfig(modelId);
  const autoEnabledTools = getAutoEnabledTools(modelId, userToolsEnabled);
  const availableTools = getModelAvailableTools(modelId);

  if (!modelConfig) {
    return null;
  }

  const tools: ToolStatus[] = [
    {
      id: "search",
      name: "Web Search",
      icon: IconSearch,
      enabled: autoEnabledTools.search,
      available: modelHasToolAccess(modelId, 'webSearch'),
      reason: !modelConfig.canUseTools 
        ? "Model doesn't support tools"
        : !modelHasToolAccess(modelId, 'webSearch')
        ? "Model doesn't support web search"
        : !userToolsEnabled.search
        ? "User disabled"
        : undefined,
    },
    {
      id: "generateImage",
      name: "Image Generation",
      icon: IconPhoto,
      enabled: autoEnabledTools.generateImage,
      available: modelHasToolAccess(modelId, 'imageGeneration'),
      reason: !modelConfig.canUseTools 
        ? "Model doesn't support tools"
        : !userToolsEnabled.generateImage
        ? "Requires user enablement and API key"
        : undefined,
    },
    {
      id: "memory",
      name: "Memory",
      icon: IconBrain,
      enabled: autoEnabledTools.memory,
      available: modelHasToolAccess(modelId, 'memory'),
      reason: !modelConfig.canUseTools 
        ? "Model doesn't support tools"
        : !userToolsEnabled.memory
        ? "User disabled"
        : undefined,
    },
  ];

  const enabledTools = tools.filter(tool => tool.enabled);
  const hasAnyTools = modelConfig.canUseTools;

  if (compact) {
    return (
      <TooltipProvider>
        <div className={cn("flex items-center gap-1", className)}>
          {hasAnyTools ? (
            <>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Badge variant="secondary" className="text-xs px-2 py-1 flex items-center gap-1">
                    <IconTool className="h-3 w-3" />
                    {enabledTools.length}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-xs">
                  <div className="space-y-1">
                    <p className="font-medium">Active Tools ({enabledTools.length}/{availableTools.length}):</p>
                    {enabledTools.length > 0 ? (
                      enabledTools.map(tool => (
                        <div key={tool.id} className="flex items-center gap-2 text-sm">
                          <tool.icon className="h-3 w-3 text-green-500" />
                          {tool.name}
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No tools enabled</p>
                    )}
                    {availableTools.length > enabledTools.length && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {availableTools.length - enabledTools.length} more available
                      </p>
                    )}
                  </div>
                </TooltipContent>
              </Tooltip>
            </>
          ) : (
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="text-xs px-2 py-1 flex items-center gap-1 text-muted-foreground">
                  <IconX className="h-3 w-3" />
                  No Tools
                </Badge>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p className="text-sm">This model doesn't support tools</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider>
      <div className={cn("flex flex-wrap items-center gap-2", className)}>
        {tools.map(tool => {
          const Icon = tool.icon;
          
          if (tool.enabled) {
            return (
              <Tooltip key={tool.id}>
                <TooltipTrigger asChild>
                  <Badge variant="secondary" className="text-xs px-2 py-1 flex items-center gap-1 bg-green-50 text-green-700 border-green-200">
                    <Icon className="h-3 w-3" />
                    {tool.name}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p className="text-sm">✅ {tool.name} is active</p>
                </TooltipContent>
              </Tooltip>
            );
          } else if (tool.available) {
            return (
              <Tooltip key={tool.id}>
                <TooltipTrigger asChild>
                  <Badge variant="outline" className="text-xs px-2 py-1 flex items-center gap-1 text-muted-foreground">
                    <Icon className="h-3 w-3" />
                    {tool.name}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p className="text-sm">⚪ {tool.name} available but not enabled</p>
                  {tool.reason && <p className="text-xs text-muted-foreground mt-1">{tool.reason}</p>}
                </TooltipContent>
              </Tooltip>
            );
          } else {
            return (
              <Tooltip key={tool.id}>
                <TooltipTrigger asChild>
                  <Badge variant="outline" className="text-xs px-2 py-1 flex items-center gap-1 text-muted-foreground opacity-50">
                    <Icon className="h-3 w-3" />
                    {tool.name}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p className="text-sm">❌ {tool.name} not available</p>
                  {tool.reason && <p className="text-xs text-muted-foreground mt-1">{tool.reason}</p>}
                </TooltipContent>
              </Tooltip>
            );
          }
        })}
        
        {!hasAnyTools && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Badge variant="outline" className="text-xs px-2 py-1 flex items-center gap-1 text-muted-foreground">
                <IconX className="h-3 w-3" />
                No Tool Support
              </Badge>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p className="text-sm">This model doesn't support tools</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </TooltipProvider>
  );
}

export function ModelCapabilityBadges({ modelId, className }: { modelId: ModelId; className?: string }) {
  const modelConfig = getModelConfig(modelId);
  
  if (!modelConfig) {
    return null;
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {modelConfig.capabilities.map(capability => {
        let icon: React.ComponentType<{ className?: string }>;
        let color = "text-blue-500";
        
        switch (capability) {
          case "WebSearch":
            icon = IconSearch;
            color = "text-green-500";
            break;
          case "ImageGeneration":
            icon = IconPhoto;
            color = "text-purple-500";
            break;
          case "Tools":
            icon = IconTool;
            color = "text-blue-500";
            break;
          case "Reasoning":
            icon = IconBrain;
            color = "text-orange-500";
            break;
          default:
            return null;
        }
        
        const Icon = icon;
        
        return (
          <TooltipProvider key={capability}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Icon className={cn("h-3 w-3", color)} />
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p className="text-sm">{capability}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      })}
    </div>
  );
}
