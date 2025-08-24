# Read Aloud Feature Documentation

## Overview

The read aloud feature allows users to listen to AI-generated responses using ElevenLabs' advanced text-to-speech API. Users can click the volume icon next to any assistant message to have it read aloud with natural-sounding AI voices.

## Features

- **One-click playback**: Click the volume icon (🔊) to start reading
- **Stop/pause control**: Click the volume off icon (🔇) to stop playback
- **Visual feedback**: Loading spinner during audio generation, different icons for play/stop states
- **High-quality voices**: Uses ElevenLabs' premium AI voices for natural speech
- **Automatic cleanup**: Audio resources are properly managed and cleaned up
- **Error handling**: Graceful error handling with user-friendly messages

## Implementation Details

### Components Added

1. **ReadAloudButton** (`components/read-aloud-button.tsx`)
   - Reusable button component for text-to-speech functionality
   - Handles audio playback, loading states, and error management
   - Similar API to CopyButton for consistency

2. **Text-to-Speech API** (`app/api/text-to-speech/route.ts`)
   - Server-side endpoint that interfaces with ElevenLabs API
   - Converts text to audio and streams it back to the client
   - Handles authentication and error responses

3. **Enhanced AssistantMessageActions** 
   - Added read aloud button to assistant message actions
   - Positioned between copy and regenerate buttons

### File Structure

```
components/
├── read-aloud-button.tsx          # Main read aloud component
├── assistant-message-actions.tsx  # Updated with read aloud button
└── copy-button.tsx                # Reference implementation

app/
├── api/
│   └── text-to-speech/
│       └── route.ts               # TTS API endpoint
└── test-read-aloud/
    └── page.tsx                   # Test page for functionality
```

## API Configuration

### ElevenLabs Settings

- **Default Voice**: Adam (`pNInz6obpgDQGcFmaJgB`)
- **Model**: `eleven_monolingual_v1`
- **Voice Settings**:
  - Stability: 0.5
  - Similarity Boost: 0.5
- **Output Format**: MP3 audio

### Environment Variables

The feature uses the existing `ELEVENLABS_API_KEY` environment variable:

```env
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

## Usage

### In Chat Interface

1. Send a message to the AI assistant
2. Wait for the response to be generated
3. Look for the volume icon (🔊) in the message actions
4. Click the volume icon to start playback
5. Click the volume off icon (🔇) to stop playback

### Button States

- **🔊 Volume Icon**: Ready to play
- **⏳ Loading Spinner**: Generating audio (animated)
- **🔇 Volume Off Icon**: Currently playing (click to stop)

## Testing

### Test Page

Visit `http://localhost:3000/test-read-aloud` for comprehensive testing:

- **Sample Texts**: Pre-defined texts of varying lengths
- **Custom Text Input**: Test with your own content
- **Multiple Buttons**: Test concurrent usage scenarios

### Manual Testing Steps

1. Open the main chat interface
2. Send a message to get an AI response
3. Click the read aloud button
4. Verify audio plays correctly
5. Test stop functionality
6. Test error handling (disconnect internet, invalid API key)

## Technical Implementation

### Audio Handling

```typescript
// Audio creation and playback
const audioBlob = await response.blob();
const audioUrl = URL.createObjectURL(audioBlob);
const audio = new Audio(audioUrl);

// Cleanup
audio.onended = () => {
  URL.revokeObjectURL(audioUrl);
  // Update state
};
```

### State Management

```typescript
const [localIsPlaying, setLocalIsPlaying] = useState(false);
const [isLoading, setIsLoading] = useState(false);
const audioRef = useRef<HTMLAudioElement | null>(null);
```

### API Integration

```typescript
const response = await fetch('/api/text-to-speech', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: content,
    voice_id: voiceId,
  }),
});
```

## Error Handling

### Common Scenarios

1. **No API Key**: Clear error message about configuration
2. **Network Issues**: Timeout and connection error handling
3. **Audio Playback Issues**: Browser compatibility and audio format errors
4. **Empty Content**: Validation for text content
5. **Concurrent Playback**: Only one audio plays at a time

### Error Messages

- "No content to read aloud"
- "ElevenLabs API key not configured"
- "Text-to-speech conversion failed"
- "Failed to play audio"

## Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support

**Note**: Requires modern browser with Audio API support.

## Performance Considerations

### Optimization Features

1. **Audio Cleanup**: Automatic cleanup of audio URLs and objects
2. **Single Instance**: Only one audio can play at a time
3. **Loading States**: Clear feedback during audio generation
4. **Error Recovery**: Graceful handling of failed requests

### Resource Management

- Audio URLs are revoked after playback
- Audio objects are nullified on cleanup
- Event listeners are properly removed

## Customization Options

### Voice Selection

The default voice can be changed by modifying the `voiceId` prop:

```typescript
<ReadAloudButton 
  content={message.content}
  voiceId="different_voice_id"
/>
```

### Voice Settings

Modify the API endpoint to adjust voice parameters:

```typescript
voice_settings: {
  stability: 0.5,        // 0.0 to 1.0
  similarity_boost: 0.5, // 0.0 to 1.0
  style: 0.0,           // 0.0 to 1.0 (if supported)
  use_speaker_boost: true
}
```

## Future Enhancements

- **Voice Selection UI**: Allow users to choose different voices
- **Playback Speed Control**: Adjust reading speed
- **Highlight Text**: Highlight text as it's being read
- **Keyboard Shortcuts**: Space bar to play/pause
- **Queue Management**: Queue multiple texts for continuous playback
- **Offline Support**: Cache frequently used audio
- **Language Detection**: Automatic voice selection based on content language

## Troubleshooting

### Common Issues

1. **No audio plays**: Check browser audio permissions and volume
2. **API errors**: Verify ElevenLabs API key and account credits
3. **Loading forever**: Check network connection and API status
4. **Button not appearing**: Ensure component is properly imported

### Debug Mode

Check browser console and server logs for detailed error information.

## Security Notes

- API key is stored server-side only
- Audio data is streamed securely
- No audio content is permanently stored
- Client-side audio cleanup prevents memory leaks
