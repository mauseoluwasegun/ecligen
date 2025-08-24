# Voice Input Feature Setup

## Overview

The voice input feature allows users to record audio using their microphone and automatically transcribe it to text using ElevenLabs' speech-to-text API. The transcribed text is then inserted into the chat input field.

## Features

- **One-click recording**: Click the microphone button to start/stop recording
- **Visual feedback**: The microphone button changes appearance and pulses when recording
- **Automatic transcription**: Audio is sent to ElevenLabs for transcription
- **Seamless integration**: Transcribed text is automatically inserted into the input field
- **Error handling**: Proper error messages for permission issues and API failures

## Setup Instructions

### 1. Get ElevenLabs API Key

1. Go to [ElevenLabs](https://elevenlabs.io/)
2. Sign up for an account or log in
3. Navigate to your profile settings
4. Go to the API section
5. Copy your API key

### 2. Configure Environment Variable

1. Open your `.env.local` file
2. Replace the placeholder with your actual API key:
   ```
   ELEVENLABS_API_KEY=your_actual_api_key_here
   ```

### 3. Restart Development Server

After updating the environment variable, restart your development server:
```bash
npm run dev
```

## How It Works

### Frontend (React Component)

1. **MediaRecorder API**: Uses the browser's built-in MediaRecorder to capture audio
2. **Permission Handling**: Requests microphone access from the user
3. **State Management**: Tracks recording state and provides visual feedback
4. **Audio Processing**: Converts recorded audio to a Blob and sends to API

### Backend (API Route)

1. **File Reception**: Receives audio file via FormData
2. **ElevenLabs Integration**: Forwards audio to ElevenLabs speech-to-text API
3. **Response Processing**: Returns transcribed text to the frontend
4. **Error Handling**: Provides detailed error messages for debugging

## API Endpoint

**POST** `/api/transcribe`

**Request**: FormData with audio file
**Response**: JSON with transcribed text

```typescript
{
  text: string;
  success: boolean;
}
```

## Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support (iOS 14.3+)
- **Edge**: Full support

**Note**: HTTPS is required for microphone access in production.

## Testing

1. Open the application in your browser
2. Click the microphone button in the chat input
3. Allow microphone permissions when prompted
4. Speak clearly into your microphone
5. Click the microphone button again to stop recording
6. The transcribed text should appear in the input field

### Test Page

A test page is available at `/test-transcription.html` for isolated testing of the voice input functionality.

## Troubleshooting

### Common Issues

1. **"ElevenLabs API key not configured"**
   - Ensure you've added your API key to `.env.local`
   - Restart the development server after adding the key

2. **"Failed to start recording"**
   - Check microphone permissions in your browser
   - Ensure you're using HTTPS (required for microphone access)

3. **"Transcription failed"**
   - Check your ElevenLabs API key is valid
   - Ensure you have sufficient API credits
   - Check the browser console for detailed error messages

4. **No speech detected**
   - Speak more clearly or closer to the microphone
   - Ensure your microphone is working properly
   - Try recording for a longer duration

### Debug Mode

Check the browser console and server logs for detailed error information when troubleshooting issues.

## Security Considerations

- API keys are stored server-side only
- Audio data is transmitted securely to ElevenLabs
- No audio data is stored permanently on your servers
- Microphone access requires user permission

## Future Enhancements

- Support for multiple languages
- Real-time transcription streaming
- Voice command recognition
- Audio quality optimization
- Offline transcription capabilities
