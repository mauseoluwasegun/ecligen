import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  console.log('Transcription API called - v2');

  try {
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;

    console.log('Audio file received:', {
      name: audioFile?.name,
      type: audioFile?.type,
      size: audioFile?.size
    });

    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided' },
        { status: 400 }
      );
    }

    const elevenLabsApiKey = process.env.ELEVENLABS_API_KEY;
    if (!elevenLabsApiKey || elevenLabsApiKey === 'your_elevenlabs_api_key_here') {
      return NextResponse.json(
        {
          error: 'ElevenLabs API key not configured',
          details: 'Please add your ElevenLabs API key to the .env.local file'
        },
        { status: 500 }
      );
    }

    // Convert the audio file to a buffer
    const audioBuffer = await audioFile.arrayBuffer();
    const audioBlob = new Blob([audioBuffer], { type: audioFile.type });

    // Create form data for ElevenLabs API
    const elevenLabsFormData = new FormData();
    elevenLabsFormData.append('file', audioBlob, audioFile.name);
    elevenLabsFormData.append('model_id', 'scribe_v1');

    // Send to ElevenLabs transcription API
    const response = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
      method: 'POST',
      headers: {
        'xi-api-key': elevenLabsApiKey,
      },
      body: elevenLabsFormData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('ElevenLabs API error:', errorText);
      return NextResponse.json(
        { error: 'Transcription failed' },
        { status: response.status }
      );
    }

    const result = await response.json();
    
    return NextResponse.json({
      text: result.text || '',
      success: true,
    });

  } catch (error) {
    console.error('Transcription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
