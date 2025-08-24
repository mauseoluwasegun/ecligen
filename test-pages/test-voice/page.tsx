"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { IconMicrophone } from '@tabler/icons-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function TestVoicePage() {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcribedText, setTranscribedText] = useState('');
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);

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
      toast.success('Recording started');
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
      toast.info('Recording stopped, processing...');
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
        const errorData = await response.json();
        throw new Error(errorData.error || 'Transcription failed');
      }

      const result = await response.json();
      
      if (result.success && result.text) {
        setTranscribedText(result.text);
        toast.success('Transcription completed!');
      } else {
        toast.error('No speech detected. Please try again.');
      }
    } catch (error) {
      console.error('Transcription error:', error);
      toast.error(`Failed to transcribe audio: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleVoiceInput = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const clearText = () => {
    setTranscribedText('');
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Voice Input Test</h1>
        
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Button
              variant={isRecording ? "destructive" : "default"}
              size="lg"
              className={cn(
                "flex items-center gap-2",
                isRecording && "animate-pulse",
                isTranscribing && "animate-spin"
              )}
              onClick={handleVoiceInput}
              disabled={isTranscribing}
            >
              <IconMicrophone size={20} />
              {isRecording ? 'Stop Recording' : isTranscribing ? 'Transcribing...' : 'Start Recording'}
            </Button>
            
            {transcribedText && (
              <Button variant="outline" onClick={clearText}>
                Clear Text
              </Button>
            )}
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Status:</h2>
            <p className="text-muted-foreground">
              {isRecording ? '🔴 Recording in progress...' : 
               isTranscribing ? '⏳ Processing audio...' : 
               '✅ Ready to record'}
            </p>
          </div>

          {transcribedText && (
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">Transcribed Text:</h2>
              <div className="p-4 border rounded-lg bg-muted/50">
                <p className="text-foreground">{transcribedText}</p>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Instructions:</h2>
            <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
              <li>Click "Start Recording" to begin</li>
              <li>Speak clearly into your microphone</li>
              <li>Click "Stop Recording" when finished</li>
              <li>Wait for the transcription to complete</li>
              <li>View the results above</li>
            </ol>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Requirements:</h2>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Microphone access permission</li>
              <li>Valid ElevenLabs API key in environment variables</li>
              <li>HTTPS connection (for production)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
