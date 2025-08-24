"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { IconWorld, IconSearch, IconBrain, IconSettings } from "@tabler/icons-react";

export const ThinkingMessage = () => {
  const role = "assistant";

  return (
    <motion.div
      data-testid="message-assistant-loading"
      className="group/message mx-auto min-h-96 w-full max-w-3xl px-4"
      initial={{ y: 5, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay: 0.5 } }}
      data-role={role}
    >
      <div
        className={cn(
          "flex w-full gap-4 rounded-xl group-data-[role=user]/message:ml-auto group-data-[role=user]/message:w-fit group-data-[role=user]/message:max-w-2xl group-data-[role=user]/message:px-3 group-data-[role=user]/message:py-2",
          {
            "group-data-[role=user]/message:bg-muted": true,
          },
        )}
      >
        <div className="flex w-full flex-col gap-2">
          <div className="text-muted-foreground mt-0.5 flex items-center gap-3">
            <motion.div
              animate={{
                rotate: [0, 15, -15, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <IconBrain className="size-5" />
            </motion.div>
            <AnimatedShinyText className="w-fit font-medium">
              Thinking...
            </AnimatedShinyText>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Web Search specific thinking message
export const WebSearchThinkingMessage = () => {
  const role = "assistant";

  return (
    <motion.div
      data-testid="message-web-search-loading"
      className="group/message mx-auto w-full max-w-3xl px-4"
      initial={{ y: 5, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
      data-role={role}
    >
      <div className="flex w-full gap-4 rounded-xl">
        <div className="flex w-full flex-col gap-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <motion.div
              animate={{
                rotate: 360
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <IconWorld className="size-4" />
            </motion.div>
            <AnimatedShinyText className="w-fit font-medium text-sm">
              Searching the web...
            </AnimatedShinyText>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Image Generation thinking message
export const ImageGenThinkingMessage = () => {
  const role = "assistant";

  return (
    <motion.div
      data-testid="message-image-gen-loading"
      className="group/message mx-auto w-full max-w-3xl px-4"
      initial={{ y: 5, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
      data-role={role}
    >
      <div className="flex w-full gap-4 rounded-xl">
        <div className="flex w-full flex-col gap-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <motion.div
              animate={{
                rotate: 360
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <IconSettings className="size-4" />
            </motion.div>
            <AnimatedShinyText className="w-fit font-medium text-sm">
              Generating image...
            </AnimatedShinyText>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// General tool invocation thinking message
export const ToolThinkingMessage = ({ toolName }: { toolName?: string }) => {
  const role = "assistant";

  return (
    <motion.div
      data-testid="message-tool-loading"
      className="group/message mx-auto w-full max-w-3xl px-4"
      initial={{ y: 5, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
      data-role={role}
    >
      <div className="flex w-full gap-4 rounded-xl">
        <div className="flex w-full flex-col gap-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <motion.div
              animate={{
                rotate: 360
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              <IconSettings className="size-4" />
            </motion.div>
            <AnimatedShinyText className="w-fit font-medium text-sm">
              {toolName ? `Using ${toolName}...` : "Invoking tool..."}
            </AnimatedShinyText>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
