import { ImageGenModelId, ModelId, Provider, modelsConfig } from "@/config/models";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type ConfigStore = {
  keys: Record<string, string>;
  appendKey: (key: Provider, value: string) => void;
  getKey: (key: Provider) => string | undefined;
  selectedModel: ModelId;
  setSelectedModel: (model: ModelId | ImageGenModelId) => void;
  selectedImageGenModel: ImageGenModelId;
  setSelectedImageGenModel: (model: ImageGenModelId) => void;
};

// Helper function to validate and migrate model selection
const validateModel = (model: string): ModelId => {
  // Check if the model exists in current config
  if (modelsConfig[model as ModelId]) {
    return model as ModelId;
  }

  // Handle deprecated models
  if (model === "gemini-2.0-pro") {
    console.warn("Migrating deprecated model gemini-2.0-pro to gemini-1.5-pro");
    return "gemini-1.5-pro";
  }

  // Default fallback
  console.warn(`Invalid model ${model}, falling back to gemini-2.0-flash-lite`);
  return "gemini-2.0-flash-lite";
};

export const useConfigStore = create<ConfigStore>()(
  persist(
    (set, get) => ({
      keys: {},
      appendKey: (key: Provider, value: string) =>
        set((state) => ({
          keys: { ...state.keys, [key]: value },
        })),
      getKey: (key: Provider) => get().keys[key],
      selectedModel: "gemini-2.0-flash-lite", // Default model
      setSelectedModel: (model: ModelId | ImageGenModelId) => {
        const validatedModel = validateModel(model as string);
        set({ selectedModel: validatedModel });
      },
      selectedImageGenModel: "runware:100@1", // Default image generation model
      setSelectedImageGenModel: (model: ImageGenModelId) =>
        set({ selectedImageGenModel: model }),
    }),
    {
      name: "config-storage",
      // Migration function to handle deprecated models
      migrate: (persistedState: any, version: number) => {
        if (persistedState?.selectedModel) {
          persistedState.selectedModel = validateModel(persistedState.selectedModel);
        }
        return persistedState;
      },
      version: 1,
    }
  )
);
