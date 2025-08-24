"use client";

import React from 'react';
import { ReadAloudButton } from '@/components/read-aloud-button';
import { Button } from '@/components/ui/button';

export default function TestReadAloudPage() {
  const sampleTexts = [
    "Hello! This is a test of the read aloud functionality using ElevenLabs text-to-speech API.",
    "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet.",
    "Welcome to Incligen, your AI-powered chat assistant. I can help you with various tasks including answering questions, writing content, and solving problems.",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "This is a longer text to test the read aloud functionality with more content. The text-to-speech feature should be able to handle longer passages of text and convert them into natural-sounding speech using ElevenLabs' advanced AI voice synthesis technology."
  ];

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Read Aloud Feature Test</h1>
        
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Instructions:</h2>
            <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
              <li>Click the volume icon (🔊) next to any text to hear it read aloud</li>
              <li>Click the volume off icon (🔇) to stop playback</li>
              <li>The loading spinner indicates the audio is being generated</li>
              <li>Only one audio can play at a time</li>
            </ol>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Sample Texts:</h2>
            
            {sampleTexts.map((text, index) => (
              <div key={index} className="border rounded-lg p-4 bg-card">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <p className="text-foreground leading-relaxed">{text}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <ReadAloudButton 
                      content={text}
                      className="h-10 w-10"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Custom Text Test:</h2>
            <CustomTextTest />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Requirements:</h2>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Valid ElevenLabs API key in environment variables</li>
              <li>Browser audio support</li>
              <li>Internet connection for API calls</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomTextTest() {
  const [customText, setCustomText] = React.useState('');
  const [savedText, setSavedText] = React.useState('');

  const handleSaveText = () => {
    if (customText.trim()) {
      setSavedText(customText.trim());
    }
  };

  const handleClearText = () => {
    setCustomText('');
    setSavedText('');
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="custom-text" className="text-sm font-medium">
          Enter your own text to test:
        </label>
        <textarea
          id="custom-text"
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder="Type any text here to test the read aloud functionality..."
          className="w-full min-h-[100px] p-3 border rounded-lg bg-background resize-none focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
      
      <div className="flex gap-2">
        <Button onClick={handleSaveText} disabled={!customText.trim()}>
          Save Text
        </Button>
        <Button variant="outline" onClick={handleClearText}>
          Clear
        </Button>
      </div>

      {savedText && (
        <div className="border rounded-lg p-4 bg-card">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <p className="text-foreground leading-relaxed">{savedText}</p>
            </div>
            <div className="flex-shrink-0">
              <ReadAloudButton 
                content={savedText}
                className="h-10 w-10"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
