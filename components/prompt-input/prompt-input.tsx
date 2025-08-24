"use client";

import {
  PromptInput as PromptInputUi,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@/components/ui/prompt-input";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  IconArrowUp,
  IconMicrophone,
  IconMicrophoneOff,
  IconAdjustmentsHorizontal,
  IconWorld,
  IconPhotoScan,
  IconPaperclip,
  IconX,
  IconBrain,
  IconTool,
  IconTransform,
  IconEye,
  IconFileTypePdf,
  IconPlayerStop,
} from "@tabler/icons-react";
import React from "react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { MiniSoundWaves } from "@/components/ui/sound-waves";
import { ModelId } from "@/config/models";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import {
  getAvailableImageGenModelsWithCategories,
  getAvailableModelsWithCategories,
  getImageGenModelConfig,
  getModelConfig,
} from "@/lib/models";
import { arrayIcons } from "@/components/ui/icons";
import { useConfigStore } from "@/store/use-config";
import { ToolsEnabled } from "@/components/chat";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Attachments } from "@/components/prompt-input/attachments";
import { SelectTrigger } from "@radix-ui/react-select";
import { toast } from "sonner";
import { useChatFont } from "@/hooks/use-chat-font";

// Music Equalizer Icon Component
const MusicEqualizerIcon = ({ className, ...props }: { className?: string; [key: string]: any }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 14 14"
    className={className}
    {...props}
  >
    <g>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M7.75 0.851a0.75 0.75 0 0 0 -1.5 0V13.15a0.75 0.75 0 0 0 1.5 0V0.851ZM4 2.466a0.75 0.75 0 0 1 0.75 0.75v7.568a0.75 0.75 0 1 1 -1.5 0V3.216a0.75 0.75 0 0 1 0.75 -0.75ZM1 4.831a0.75 0.75 0 0 1 0.75 0.75V8.42a0.75 0.75 0 0 1 -1.5 0V5.581a0.75 0.75 0 0 1 0.75 -0.75Zm9 -2.365a0.75 0.75 0 0 1 0.75 0.75v7.568a0.75 0.75 0 1 1 -1.5 0V3.216a0.75 0.75 0 0 1 0.75 -0.75Zm3.75 3.115a0.75 0.75 0 0 0 -1.5 0V8.42a0.75 0.75 0 0 0 1.5 0V5.581Z"
        clipRule="evenodd"
        strokeWidth="1"
      />
    </g>
  </svg>
);

// Loading icon component - circle with white square in center
const LoadingIcon = ({ className }: { className?: string }) => (
  <div className={cn("relative flex items-center justify-center", className)}>
    <div className="w-4 h-4 rounded-full bg-current animate-pulse flex items-center justify-center">
      <IconPlayerStop className="w-2 h-2 text-white" />
    </div>
  </div>
);

// Helper component to render capability icons
const CapabilityIcons = ({ modelConfig, isImageGen = false }: {
  modelConfig: any;
  isImageGen?: boolean;
}) => {
  const icons = [];

  if (!isImageGen) {
    // For regular models
    if (modelConfig.canReason) {
      icons.push(
        <IconBrain
          key="reasoning"
          className="h-3 w-3 text-blue-500"
          title="Reasoning capabilities"
        />
      );
    }
    if (modelConfig.supportsWebSearch) {
      icons.push(
        <IconWorld
          key="web-search"
          className="h-3 w-3 text-green-500"
          title="Web search support"
        />
      );
    }
    if (modelConfig.canUseTools) {
      icons.push(
        <IconTool
          key="tools"
          className="h-3 w-3 text-purple-500"
          title="Tool usage support"
        />
      );
    }
    if (modelConfig.supportsVision) {
      icons.push(
        <IconEye
          key="vision"
          className="h-3 w-3 text-purple-500"
          title="Vision/multimodal support"
        />
      );
      icons.push(
        <IconFileTypePdf
          key="pdf"
          className="h-3 w-3 text-purple-500"
          title="PDF support"
        />
      );
    }
  } else {
    // For image generation models
    if (modelConfig.imageToImage) {
      icons.push(
        <IconTransform
          key="image-to-image"
          className="h-3 w-3 text-orange-500"
          title="Image-to-image transformation"
        />
      );
    }
  }

  return icons.length > 0 ? (
    <div className="flex items-center gap-1 ml-auto">
      {icons}
    </div>
  ) : null;
};

type PromptInputProps = {
  isLoading?: boolean;
  onSubmit: (
    prompt: string,
    files?: File[],
    handleRemoveAllFiles?: () => void
  ) => void | Promise<void>;
  toolsEnabled: ToolsEnabled;
  setToolsEnabled: React.Dispatch<React.SetStateAction<ToolsEnabled>>;
  /** Whether this is in a chat conversation (not homepage) - affects width behavior */
  isInChatConversation?: boolean;
};

export function PromptInput({
  isLoading,
  onSubmit,
  toolsEnabled,
  setToolsEnabled,
  isInChatConversation = false,
}: PromptInputProps) {
  const [prompt, setPrompt] = React.useState("");
  const chatFontClass = useChatFont();
  const router = useRouter();

  const removeAllFiles = React.useCallback(() => {
    setFiles([]);
  }, []);

  const handleOnSubmit = React.useCallback(() => {
    if (!prompt.trim()) {
      return;
    }
    onSubmit(prompt, files, removeAllFiles);
    setPrompt("");
  }, [prompt, onSubmit]);

  const handleVoiceModeClick = React.useCallback(() => {
    // Navigate to voice chat page when input is empty
    router.push("/voice-chat");
  }, [router]);

  const {
    selectedModel: model,
    setSelectedModel: setModel,
    selectedImageGenModel: imageGenModel,
    setSelectedImageGenModel: setImageGenModel,
  } = useConfigStore();

  const availableModels = getAvailableModelsWithCategories();
  const availableImageGenModels = getAvailableImageGenModelsWithCategories();
  const selectedImageGenModel = getImageGenModelConfig(imageGenModel);
  const selectedModel = getModelConfig(model);
  const getKey = useConfigStore((state) => state.getKey);

  const canUseTools = selectedModel.canUseTools;

  const [files, setFiles] = React.useState<File[]>([]);
  const [isRecording, setIsRecording] = React.useState(false);
  const [isTranscribing, setIsTranscribing] = React.useState(false);
  const [mediaRecorder, setMediaRecorder] = React.useState<MediaRecorder | null>(null);

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const audioChunks: Blob[] = [];

      recorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        setIsTranscribing(true);
        await transcribeAudio(audioBlob);
        setIsTranscribing(false);

        // Stop all tracks to release the microphone
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      toast.error('Failed to start recording. Please check microphone permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      setMediaRecorder(null);
      setIsRecording(false);
    }
  };

  const transcribeAudio = async (audioBlob: Blob) => {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'recording.wav');

      const response = await fetch('/api/transcribe', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Transcription failed');
      }

      const result = await response.json();

      if (result.success && result.text) {
        // Append transcribed text to current prompt with proper spacing
        const transcribedText = result.text.trim();
        setPrompt(prev => {
          const currentText = prev.trim();
          if (!currentText) {
            return transcribedText;
          }
          // Add space if the current text doesn't end with punctuation
          const needsSpace = !/[.!?]$/.test(currentText);
          return `${currentText}${needsSpace ? ' ' : ''} ${transcribedText}`;
        });
        toast.success('Voice input transcribed successfully!');
      } else {
        toast.error('No speech detected. Please try again.');
      }
    } catch (error) {
      console.error('Transcription error:', error);
      toast.error('Failed to transcribe audio. Please try again.');
    }
  };

  const handleVoiceInput = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  // Dynamic width based on context
  const widthClass = isInChatConversation
    ? "max-w-3xl" // Match message container width in chat conversations
    : "max-w-[672px]"; // Original width for homepage/new chat

  return (
    <PromptInputUi
      isLoading={isLoading}
      value={prompt}
      onValueChange={setPrompt}
      onSubmit={handleOnSubmit}
      className={`border-border bg-popover relative z-10 w-full ${widthClass} min-h-[100px] rounded-2xl border p-0 pt-1 shadow-xs ${chatFontClass}`}
    >
      <div className="flex flex-col">
        {/* File attachments area - expands the container vertically */}
        {files.length > 0 && (
          <div className="flex flex-wrap gap-1 sm:gap-2 pb-2 px-2 sm:px-3 pt-2">
            {files.map((file, index) => (
              <div
                key={index}
                className="bg-muted border border-border flex items-center gap-2 rounded-lg p-0.5 text-sm"
              >
                {file.type.startsWith("image/") ? (
                  <div className="relative size-14">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="size-14 object-cover rounded-md"
                    />
                    <button
                      onClick={() => handleRemoveFile(index)}
                      className="bg-white rounded-full cursor-pointer absolute top-1 p-px right-1 z-50"
                    >
                      <IconX className="size-3.5 text-black" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 p-3">
                    <IconPaperclip className="size-4" />
                    <span className="max-w-[120px] truncate">{file.name}</span>
                    <button
                      onClick={() => handleRemoveFile(index)}
                      className="bg-white rounded-full cursor-pointer p-px"
                    >
                      <IconX className="size-3.5 text-black" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Main input area with fixed height for consistent button positioning */}
        <div className="flex flex-col h-[123.33px]">
          <PromptInputTextarea
            placeholder="How can I help you today?"
            className={`flex-1 pt-3 pl-3 sm:pl-4 text-sm sm:text-base leading-[1.3] overflow-y-auto ${chatFontClass}`}
          />



          {/* Fixed button area - always at the bottom */}
          <PromptInputActions className="flex w-full items-center justify-between gap-1 sm:gap-2 px-2 sm:px-3 pb-2 sm:pb-3 mt-auto">
          <div className="flex items-center gap-1.5">
            <Attachments files={files} setFiles={setFiles} />

            <Select
              value={model}
              onValueChange={(value) => setModel(value as ModelId)}
            >
              <SelectTrigger
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    size: "icon",
                  }),
                  "w-[32.22px] h-8 rounded-lg cursor-pointer"
                )}
              >
                {(() => {
                  const Icon = arrayIcons.find(
                    (icon) => icon.key === selectedModel.icon
                  )?.Icon;
                  return Icon ? <Icon /> : null;
                })()}
              </SelectTrigger>

              <SelectContent>
                {Object.entries(
                  availableModels.reduce(
                    (groups, availableModel) => {
                      const category = availableModel.category || "Other";
                      if (!groups[category]) {
                        groups[category] = [];
                      }
                      groups[category].push(availableModel);
                      return groups;
                    },
                    {} as Record<string, typeof availableModels>
                  )
                ).map(([category, models]) => (
                  <SelectGroup key={category}>
                    <SelectLabel>{category}</SelectLabel>
                    {models.map((availableModel) => {
                      const mdlConfig = getModelConfig(availableModel.model);
                      const Icon = arrayIcons.find(
                        (icon) => icon.key === mdlConfig.icon
                      )?.Icon;

                      return (
                        <SelectItem
                          key={availableModel.model}
                          value={availableModel.model}
                          className="cursor-pointer flex items-center justify-between"
                          disabled={
                            mdlConfig.availableWhen === "byok" &&
                            !getKey(mdlConfig.provider)
                          }
                        >
                          <div className="flex items-center">
                            {Icon && <Icon className="mr-2 h-4 w-4" />}
                            {availableModel.modelName}
                          </div>
                          <CapabilityIcons modelConfig={mdlConfig} />
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={imageGenModel}
              onValueChange={(value) => setImageGenModel(value as ModelId)}
            >
              <SelectTrigger
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    size: "icon",
                  }),
                  "w-[32.22px] h-8 rounded-lg cursor-pointer"
                )}
              >
                {(() => {
                  const Icon = arrayIcons.find(
                    (icon) => icon.key === selectedImageGenModel.icon
                  )?.Icon;
                  return Icon ? <Icon /> : null;
                })()}
              </SelectTrigger>

              <SelectContent>
                {Object.entries(
                  availableImageGenModels.reduce(
                    (groups, availableModel) => {
                      const category = availableModel.category || "Other";
                      if (!groups[category]) {
                        groups[category] = [];
                      }
                      groups[category].push(availableModel);
                      return groups;
                    },
                    {} as Record<string, typeof availableImageGenModels>
                  )
                ).map(([category, models]) => (
                  <SelectGroup key={category}>
                    <SelectLabel>{category}</SelectLabel>
                    {models.map((availableModel) => {
                      const mdlConfig = getImageGenModelConfig(
                        availableModel.model
                      );
                      const Icon = arrayIcons.find(
                        (icon) => icon.key === mdlConfig.icon
                      )?.Icon;

                      return (
                        <SelectItem
                          key={availableModel.model}
                          value={availableModel.model}
                          className="cursor-pointer flex items-center justify-between"
                          disabled={
                            mdlConfig.availableWhen === "byok" &&
                            !getKey(mdlConfig.provider)
                          }
                        >
                          <div className="flex items-center">
                            {Icon && <Icon className="mr-2 h-4 w-4" />}
                            {availableModel.modelName}
                          </div>
                          <CapabilityIcons modelConfig={mdlConfig} isImageGen={true} />
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                ))}
              </SelectContent>
            </Select>

            {canUseTools && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className={cn(
                      "w-[32.22px] h-8 rounded-lg cursor-pointer relative",
                      // Highlight when any tools are enabled
                      (toolsEnabled.search || toolsEnabled.generateImage || toolsEnabled.memory) &&
                      "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
                    )}
                  >
                    <IconAdjustmentsHorizontal />
                    {/* Visual indicator dot when tools are enabled */}
                    {(toolsEnabled.search || toolsEnabled.generateImage || toolsEnabled.memory) && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full" />
                    )}
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="start" className="w-56">
                  <DropdownMenuLabel>Search & Tools</DropdownMenuLabel>
                  <DropdownMenuSeparator />

                  <DropdownMenuCheckboxItem
                    checked={toolsEnabled.search}
                    onClick={(e) => {
                      e.preventDefault();
                      setToolsEnabled((prev) => ({
                        ...prev,
                        search: !prev.search,
                      }));
                    }}
                  >
                    <IconWorld />
                    Search the web for current information
                  </DropdownMenuCheckboxItem>

                  <DropdownMenuCheckboxItem
                    checked={toolsEnabled.generateImage}
                    onClick={(e) => {
                      e.preventDefault();
                      setToolsEnabled((prev) => ({
                        ...prev,
                        generateImage: !prev.generateImage,
                      }));
                    }}
                  >
                    <IconPhotoScan />
                    Create an image
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={toolsEnabled.memory}
                    onClick={(e) => {
                      e.preventDefault();
                      setToolsEnabled((prev) => ({
                        ...prev,
                        memory: !prev.memory,
                      }));
                    }}
                  >
                    <IconBrain />
                    Memory
                  </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          <div className="flex items-center gap-2">
            <PromptInputAction tooltip={
              isRecording ? "Stop recording" :
              isTranscribing ? "Transcribing..." :
              "Voice input"
            }>
              <Button
                variant={isRecording ? "default" : "outline"}
                size="icon"
                className={cn(
                  "w-[32.22px] h-8 rounded-lg transition-colors",
                  isRecording && "bg-red-500 hover:bg-red-600 text-white animate-pulse",
                  isTranscribing && "bg-blue-500 hover:bg-blue-600 text-white animate-spin"
                )}
                onClick={handleVoiceInput}
                disabled={isLoading || isTranscribing}
              >
                <IconMicrophone className="size-4 sm:size-[18px]" />
              </Button>
            </PromptInputAction>

            <Button
              size="icon"
              disabled={isLoading}
              onClick={prompt.trim() ? handleOnSubmit : handleVoiceModeClick}
              className="w-[32.22px] h-8 rounded-lg"
            >
              {isLoading ? (
                <LoadingIcon className="size-4 sm:size-[18px]" />
              ) : prompt.trim() ? (
                <IconArrowUp className="size-4 sm:size-[18px]" />
              ) : (
                <MusicEqualizerIcon className="size-4 sm:size-[18px]" />
              )}
            </Button>
          </div>
        </PromptInputActions>
        </div>
      </div>
    </PromptInputUi>
  );
}
