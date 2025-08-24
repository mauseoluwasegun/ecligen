import { Icons } from "@/components/ui/icons";

export type Provider =
  | "google"
  | "openrouter"
  | "openai"
  | "anthropic"
  | "runware"
  | "mistral";

export type ModelCapability =
  | "WebSearch"
  | "ImageGeneration"
  | "Reasoning"
  | "Tools";

export interface ModelConfig {
  model: string;
  provider: Provider;
  modelName: string;
  canReason: boolean;
  apiKeyEnv?: string;
  supportsWebSearch: boolean;
  supportsVision: boolean;
  icon: keyof typeof Icons;
  availableWhen: "always" | "byok";
  canUseTools: boolean;
  capabilities: ModelCapability[];
}

export interface ImageGenModelConfig {
  model: string;
  provider: Provider;
  modelName: string;
  imageToImage: boolean;
  icon: keyof typeof Icons;
  apiKeyEnv?: string;
  availableWhen: "always" | "byok";
}

// Define model configurations without using modelsIds
const modelDefinitions: Record<string, ModelConfig> = {
  "gemini-2.5-pro-preview-05-06": {
    model: "gemini-2.5-pro-preview-05-06",
    provider: "google" as const,
    modelName: "Gemini 2.5 Pro Preview",
    canReason: true,
    apiKeyEnv: "GOOGLE_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "google" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools", "Reasoning"],
  },
  "gemini-2.5-flash-preview-04-17": {
    model: "gemini-2.5-flash-preview-04-17",
    provider: "google" as const,
    modelName: "Gemini 2.5 Flash Thinking",
    canReason: true,
    apiKeyEnv: "GOOGLE_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "google" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools", "Reasoning"],
  },
  "gemini-2.5-flash": {
    model: "gemini-2.5-flash-preview-04-17", // Uses same underlying model
    provider: "google" as const,
    modelName: "Gemini 2.5 Flash",
    canReason: false,
    apiKeyEnv: "GOOGLE_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "google" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools"],
  },
  "gemini-2.0-flash-thinking": {
    model: "gemini-2.0-flash-thinking",
    provider: "google" as const,
    modelName: "Gemini 2.0 Flash Thinking",
    canReason: true,
    apiKeyEnv: "GOOGLE_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "google" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools", "Reasoning"],
  },
  "gemini-2.0-flash": {
    model: "gemini-2.0-flash",
    provider: "google" as const,
    modelName: "Gemini 2.0 Flash",
    canReason: false,
    apiKeyEnv: "GOOGLE_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "google" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools", "Reasoning"],
  },
  "gemini-2.0-flash-lite": {
    model: "gemini-2.0-flash-lite",
    provider: "google" as const,
    modelName: "Gemini 2.0 Flash Lite",
    canReason: false,
    apiKeyEnv: "GOOGLE_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "google" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools"],
  },
  "gemini-1.5-pro": {
    model: "gemini-1.5-pro",
    provider: "google" as const,
    modelName: "Gemini 1.5 Pro",
    canReason: true,
    apiKeyEnv: "GOOGLE_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "google" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools", "Reasoning"],
  },
  "deepseek/deepseek-r1-0528:free": {
    model: "deepseek/deepseek-r1-0528:free",
    provider: "openrouter" as const,
    modelName: "DeepSeek R1",
    canReason: true,
    supportsWebSearch: false,
    supportsVision: false,
    icon: "deepseek" as const,
    availableWhen: "always" as const,
    apiKeyEnv: "OPENROUTER_API_KEY",
    canUseTools: false,
    capabilities: ["Reasoning"],
  },
  "qwen/qwen3-235b-a22b": {
    model: "qwen/qwen3-235b-a22b",
    provider: "openrouter" as const,
    modelName: "Qwen3 235B A22B",
    canReason: true,
    supportsWebSearch: false,
    supportsVision: false,
    icon: "qwen" as const,
    availableWhen: "always" as const,
    apiKeyEnv: "OPENROUTER_API_KEY",
    canUseTools: true,
    capabilities: ["Tools", "Reasoning"],
  },
  "google/gemma-3-27b-it": {
    model: "google/gemma-3-27b-it",
    provider: "openrouter" as const,
    modelName: "Gemma 3 27B",
    canReason: true,
    supportsWebSearch: false,
    supportsVision: true,
    icon: "gemma" as const,
    availableWhen: "always" as const,
    apiKeyEnv: "OPENROUTER_API_KEY",
    canUseTools: true,
    capabilities: ["Tools", "Reasoning"],
  },
  "moonshotai/kimi-k2:free": {
    model: "moonshotai/kimi-k2:free",
    provider: "openrouter" as const,
    modelName: "Kimi K2",
    canReason: true,
    supportsWebSearch: false,
    supportsVision: false,
    icon: "kimi" as const,
    availableWhen: "always" as const,
    apiKeyEnv: "OPENROUTER_API_KEY",
    canUseTools: true,
    capabilities: ["Tools"],
  },
  "gpt-4.1-nano": {
    model: "gpt-4.1-nano",
    provider: "openai" as const,
    modelName: "GPT-4.1 Nano",
    canReason: false,
    apiKeyEnv: "OPENAI_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "openai" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools"],
  },
  "gpt-4.1": {
    model: "gpt-4.1",
    provider: "openai" as const,
    modelName: "GPT-4.1",
    canReason: false,
    apiKeyEnv: "OPENAI_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "openai" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["WebSearch", "Tools"],
  },
  o3: {
    model: "o3",
    provider: "openai" as const,
    modelName: "o3",
    canReason: true,
    apiKeyEnv: "OPENAI_API_KEY",
    supportsWebSearch: false,
    supportsVision: false,
    icon: "openai" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["Tools", "Reasoning"],
  },
  "o3-mini": {
    model: "o3-mini",
    provider: "openai" as const,
    modelName: "o3 Mini",
    canReason: true,
    apiKeyEnv: "OPENAI_API_KEY",
    supportsWebSearch: false,
    supportsVision: false,
    icon: "openai" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["Tools", "Reasoning"],
  },
  "claude-4-sonnet": {
    model: "claude-4-sonnet-20250514",
    provider: "anthropic" as const,
    modelName: "Claude 4 Sonnet",
    canReason: false,
    apiKeyEnv: "ANTHROPIC_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "claude" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["Tools"],
  },
  "mistral-large-latest": {
    model: "mistral-large-latest",
    provider: "mistral" as const,
    modelName: "Mistral Large",
    canReason: false,
    supportsWebSearch: false,
    supportsVision: false,
    icon: "mistral" as const,
    availableWhen: "always" as const,
    apiKeyEnv: "MISTRAL_API_KEY",
    canUseTools: true,
    capabilities: ["Tools"],
  },
  "mistral-small-latest": {
    model: "mistral-small-latest",
    provider: "mistral" as const,
    modelName: "Mistral Small",
    canReason: false,
    supportsWebSearch: false,
    supportsVision: false,
    icon: "mistral" as const,
    availableWhen: "always" as const,
    apiKeyEnv: "MISTRAL_API_KEY",
    canUseTools: true,
    capabilities: ["Tools"],
  },
  "codestral-latest": {
    model: "codestral-latest",
    provider: "mistral" as const,
    modelName: "Codestral",
    canReason: false,
    supportsWebSearch: false,
    supportsVision: false,
    icon: "mistral" as const,
    availableWhen: "always" as const,
    apiKeyEnv: "MISTRAL_API_KEY",
    canUseTools: true,
    capabilities: ["Tools"],
  },
  "claude-4-sonnet-thinking": {
    model: "claude-4-sonnet-20250514",
    provider: "anthropic" as const,
    modelName: "Claude 4 Sonnet Thinking",
    canReason: true,
    apiKeyEnv: "ANTHROPIC_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "claude" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["Tools", "Reasoning"],
  },
  "claude-4-opus": {
    model: "claude-4-opus-20250514",
    provider: "anthropic" as const,
    modelName: "Claude 4 Opus",
    canReason: true,
    apiKeyEnv: "ANTHROPIC_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "claude" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["Tools", "Reasoning"],
  },
  "claude-3-7-sonnet-thinking": {
    model: "claude-3-7-sonnet-20250219",
    provider: "anthropic" as const,
    modelName: "Claude 3.7 Sonnet Thinking",
    canReason: true,
    apiKeyEnv: "ANTHROPIC_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "claude" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["Tools", "Reasoning"],
  },
  "claude-3-7-sonnet": {
    model: "claude-3-7-sonnet-20250219",
    provider: "anthropic" as const,
    modelName: "Claude 3.7 Sonnet",
    canReason: false,
    apiKeyEnv: "ANTHROPIC_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "claude" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["Tools"],
  },
  "claude-3-5-sonnet": {
    model: "claude-3-5-sonnet-20241022",
    provider: "anthropic" as const,
    modelName: "Claude 3.5 Sonnet",
    canReason: false,
    apiKeyEnv: "ANTHROPIC_API_KEY",
    supportsWebSearch: true,
    supportsVision: true,
    icon: "claude" as const,
    availableWhen: "always" as const,
    canUseTools: true,
    capabilities: ["Tools"],
  },
} as const;

// Define image generation model configurations
const imageGenModelDefinitions: Record<string, ImageGenModelConfig> = {
  "dall-e-3": {
    model: "dall-e-3",
    provider: "openai",
    modelName: "DALL-E 3",
    imageToImage: true,
    icon: "openai",
    availableWhen: "byok",
  },

  "gpt-image-1": {
    model: "gpt-image-1",
    provider: "openai",
    modelName: "GPT Image Gen",
    imageToImage: true,
    icon: "openai",
    availableWhen: "byok",
  },

  "runware:101@1": {
    model: "runware:101@1",
    provider: "runware",
    modelName: "Runware 101@1",
    imageToImage: true,
    icon: "runware",
    availableWhen: "byok",
  },

  "runware:100@1": {
    model: "runware:100@1",
    provider: "runware",
    modelName: "Runware 100@1",
    imageToImage: true,
    icon: "runware",
    availableWhen: "byok",
  },
} as const;

export type ModelId = keyof typeof modelDefinitions;
export const modelsConfig = modelDefinitions;
export const modelsIds = Object.fromEntries(
  Object.keys(modelDefinitions).map((key) => [key, key])
) as { [K in ModelId]: K };

export type ImageGenModelId = keyof typeof imageGenModelDefinitions;
export const imageGenModelsConfig = imageGenModelDefinitions;
export const imageGenModelsIds = Object.fromEntries(
  Object.keys(imageGenModelDefinitions).map((key) => [key, key])
) as { [K in ImageGenModelId]: K };

// Helper function to check if a model supports native search
export const hasNativeSearch = (modelId: ModelId): boolean => {
  const config = modelsConfig[modelId];
  if (!config) return false;

  // Check if model has WebSearch capability AND is from a provider that supports native search
  return config.capabilities.includes("WebSearch") &&
         (config.provider === "openai" || config.provider === "google");
};
