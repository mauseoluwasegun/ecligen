"use client";

import * as React from "react";
import { AnimatePresence, HTMLMotionProps, motion } from "motion/react";
import { IconVolume, IconVolumeOff, IconLoader } from "@tabler/icons-react";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { toast } from "sonner";

type ReadAloudButtonProps = Omit<HTMLMotionProps<"button">, "children" | "onPlay"> &
  VariantProps<typeof buttonVariants> & {
    content?: string;
    voiceId?: string;
    onPlay?: (content: string) => void;
    isPlaying?: boolean;
    onPlayingChange?: (isPlaying: boolean) => void;
  };

function ReadAloudButton({
  content,
  voiceId = 'pNInz6obpgDQGcFmaJgB', // Default to Adam voice
  className,
  size = "icon",
  variant = "ghost",
  onClick,
  onPlay,
  isPlaying,
  onPlayingChange,
  ...props
}: ReadAloudButtonProps) {
  const [localIsPlaying, setLocalIsPlaying] = React.useState(isPlaying ?? false);
  const [isLoading, setIsLoading] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    setLocalIsPlaying(isPlaying ?? false);
  }, [isPlaying]);

  const handleIsPlaying = React.useCallback(
    (playing: boolean) => {
      setLocalIsPlaying(playing);
      onPlayingChange?.(playing);
    },
    [onPlayingChange]
  );

  const stopAudio = React.useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    handleIsPlaying(false);
    setIsLoading(false);
  }, [handleIsPlaying]);

  const playAudio = React.useCallback(async () => {
    if (!content) {
      toast.error('No content to read aloud');
      return;
    }

    if (localIsPlaying) {
      stopAudio();
      return;
    }

    try {
      setIsLoading(true);
      handleIsPlaying(true);

      const response = await fetch('/api/text-to-speech', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: content,
          voice_id: voiceId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || 'Text-to-speech failed');
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      
      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
        handleIsPlaying(false);
        setIsLoading(false);
        audioRef.current = null;
      };

      audio.onerror = () => {
        URL.revokeObjectURL(audioUrl);
        handleIsPlaying(false);
        setIsLoading(false);
        audioRef.current = null;
        toast.error('Failed to play audio');
      };

      await audio.play();
      setIsLoading(false);
      onPlay?.(content);

    } catch (error) {
      console.error('Read aloud error:', error);
      toast.error(`Failed to read aloud: ${error instanceof Error ? error.message : 'Unknown error'}`);
      handleIsPlaying(false);
      setIsLoading(false);
    }
  }, [content, voiceId, localIsPlaying, stopAudio, handleIsPlaying, onPlay]);

  const handleClick = React.useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      playAudio();
      onClick?.(e);
    },
    [playAudio, onClick]
  );

  // Cleanup audio on unmount
  React.useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const getIcon = () => {
    if (isLoading) return IconLoader;
    if (localIsPlaying) return IconVolumeOff;
    return IconVolume;
  };

  const Icon = getIcon();

  return (
    <motion.button
      data-slot="read-aloud-button"
      whileTap={{ scale: 0.95 }}
      className={cn(
        buttonVariants({ variant, size }),
        "cursor-pointer h-8 w-8",
        className
      )}
      onClick={handleClick}
      disabled={isLoading}
      {...props}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={isLoading ? "loading" : localIsPlaying ? "stop" : "play"}
          data-slot="read-aloud-button-icon"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          transition={{ duration: 0.15 }}
          className={cn(isLoading && "animate-spin")}
        >
          <Icon />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export { ReadAloudButton, type ReadAloudButtonProps };
