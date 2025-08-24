"use client"

import { useState, useEffect, useRef } from "react"
import { Mic, MicOff, Phone, User, Bot, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useRouter } from "next/navigation"

type SpeakerType = "user" | "assistant" | null

export default function Component() {
  const router = useRouter()
  const [isMuted, setIsMuted] = useState(false)
  const [callDuration, setCallDuration] = useState("00:34")
  const [currentSpeaker, setCurrentSpeaker] = useState<SpeakerType>(null)
  const [userRipples, setUserRipples] = useState<string[]>([])
  const [assistantPulses, setAssistantPulses] = useState<string[]>([])
  const [isAssistantSpeaking, setIsAssistantSpeaking] = useState(false)

  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    if (!isMuted) {
      startVoiceDetection()
    } else {
      stopVoiceDetection()
    }

    return () => {
      stopVoiceDetection()
    }
  }, [isMuted])

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      stopVoiceDetection()
    }
  }, [])

  const startVoiceDetection = async () => {
    try {
      // Clean up any existing audio context first
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close()
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      audioContextRef.current = new AudioContext()
      analyserRef.current = audioContextRef.current.createAnalyser()
      microphoneRef.current = audioContextRef.current.createMediaStreamSource(stream)

      analyserRef.current.fftSize = 256
      microphoneRef.current.connect(analyserRef.current)

      detectVoice()
    } catch (error) {
      console.error("Error accessing microphone:", error)
      // Clean up on error
      stopVoiceDetection()
    }
  }

  const stopVoiceDetection = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = undefined
    }

    if (audioContextRef.current) {
      // Check if AudioContext is not already closed before closing
      if (audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close()
      }
      audioContextRef.current = null
    }

    // Clean up microphone reference
    if (microphoneRef.current) {
      microphoneRef.current.disconnect()
      microphoneRef.current = null
    }

    // Clean up analyser reference
    if (analyserRef.current) {
      analyserRef.current.disconnect()
      analyserRef.current = null
    }

    setCurrentSpeaker(null)
    setUserRipples([])
    setAssistantPulses([])
  }

  const detectVoice = () => {
    if (!analyserRef.current || !audioContextRef.current) return

    const bufferLength = analyserRef.current.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)

    const checkAudio = () => {
      // Check if analyser is still available and audio context is not closed
      if (!analyserRef.current || !audioContextRef.current || audioContextRef.current.state === 'closed') {
        return
      }

      try {
        analyserRef.current.getByteFrequencyData(dataArray)

        const average = dataArray.reduce((sum, value) => sum + value, 0) / bufferLength
        const threshold = 20

        const voiceDetected = average > threshold

        if (voiceDetected && currentSpeaker !== "user") {
          setCurrentSpeaker("user")
          createUserRipple()

          // Simulate assistant response after user stops speaking
          setTimeout(() => {
            if (!voiceDetected) {
              simulateAssistantSpeech()
            }
          }, 1500)
        } else if (!voiceDetected && currentSpeaker === "user") {
          setCurrentSpeaker(null)
        }

        animationRef.current = requestAnimationFrame(checkAudio)
      } catch (error) {
        console.error("Error in voice detection:", error)
        // Stop detection on error
        stopVoiceDetection()
      }
    }

    checkAudio()
  }

  const createUserRipple = () => {
    const newRipple = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    setUserRipples((prev) => [...prev, newRipple])

    setTimeout(() => {
      setUserRipples((prev) => prev.filter((id) => id !== newRipple))
    }, 2000)
  }

  const simulateAssistantSpeech = () => {
    setCurrentSpeaker("assistant")
    setIsAssistantSpeaking(true)

    // Create multiple assistant pulses during speech
    const createPulse = () => {
      const newPulse = `assistant-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      setAssistantPulses((prev) => [...prev, newPulse])

      setTimeout(() => {
        setAssistantPulses((prev) => prev.filter((id) => id !== newPulse))
      }, 1500)
    }

    // Create pulses at intervals
    createPulse()
    setTimeout(createPulse, 300)
    setTimeout(createPulse, 600)
    setTimeout(createPulse, 900)

    // Stop assistant speech after 3 seconds
    setTimeout(() => {
      setCurrentSpeaker(null)
      setIsAssistantSpeaking(false)
    }, 3000)
  }

  const handleMute = () => {
    setIsMuted(!isMuted)
  }

  const handleEndCall = () => {
    stopVoiceDetection()
    setIsAssistantSpeaking(false)
    setCurrentSpeaker(null)
    setUserRipples([])
    setAssistantPulses([])
    console.log("Call ended")
    router.push("/")
  }

  const handleBackClick = () => {
    stopVoiceDetection()
    setIsAssistantSpeaking(false)
    setCurrentSpeaker(null)
    setUserRipples([])
    setAssistantPulses([])
    router.push("/")
  }

  // Demo button to trigger assistant speech
  const triggerAssistantDemo = () => {
    simulateAssistantSpeech()
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBackClick}
          className="w-8 h-8 rounded-full hover:bg-gray-200"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </Button>
        <div className="text-center">
          <h1 className="text-lg font-medium text-gray-800">Miles {callDuration}</h1>
          <p className="text-sm text-gray-500">by sesame</p>
          {currentSpeaker && (
            <p className="text-xs text-blue-600 mt-1">
              {currentSpeaker === "user" ? "🎤 You are speaking" : "🤖 Assistant responding"}
            </p>
          )}
        </div>
        <Avatar className="w-8 h-8">
          <AvatarFallback className="bg-gray-300">
            <User className="w-4 h-4 text-gray-600" />
          </AvatarFallback>
        </Avatar>
      </div>

      {/* Main content area with different effects */}
      <div className="flex-1 flex items-center justify-center relative">
        {/* User Ripples - Expanding outward */}
        {userRipples.map((rippleId) => (
          <div key={rippleId} className="absolute">
            <div className="user-ripple-1" />
            <div className="user-ripple-2" />
            <div className="user-ripple-3" />
          </div>
        ))}

        {/* Assistant Pulses - Inward flowing and pulsing */}
        {assistantPulses.map((pulseId) => (
          <div key={pulseId} className="absolute">
            <div className="assistant-pulse-1" />
            <div className="assistant-pulse-2" />
            <div className="assistant-pulse-3" />
            <div className="assistant-inward-1" />
            <div className="assistant-inward-2" />
          </div>
        ))}

        {/* Main avatar */}
        <div
          className={`w-48 h-48 rounded-full flex items-center justify-center transition-all duration-300 ${
            currentSpeaker === "user"
              ? "bg-green-300 bg-opacity-60 scale-105 shadow-lg"
              : currentSpeaker === "assistant"
                ? "bg-blue-300 bg-opacity-60 scale-110 shadow-xl"
                : "bg-green-300 bg-opacity-60"
          }`}
        >
          <div
            className={`w-40 h-40 rounded-full transition-all duration-300 flex items-center justify-center ${
              currentSpeaker === "user"
                ? "bg-green-400 bg-opacity-90 shadow-inner"
                : currentSpeaker === "assistant"
                  ? "bg-blue-400 bg-opacity-90 shadow-inner"
                  : "bg-green-400 bg-opacity-80"
            }`}
          >
            {currentSpeaker === "assistant" && <Bot className="w-12 h-12 text-white animate-pulse" />}
          </div>
        </div>
      </div>

      {/* Call controls */}
      <div className="flex items-center justify-center gap-8 pb-12">
        <Button
          variant="outline"
          size="lg"
          className="rounded-full w-16 h-16 bg-white border-gray-200 hover:bg-gray-50"
          onClick={handleMute}
        >
          {isMuted ? <MicOff className="w-6 h-6 text-gray-600" /> : <Mic className="w-6 h-6 text-gray-600" />}
        </Button>

        <span className="text-sm text-gray-500 font-medium">{isMuted ? "Unmute" : "Mute"}</span>

        {/* Demo button */}
        <Button
          variant="outline"
          size="sm"
          className="rounded-full bg-blue-50 border-blue-200 hover:bg-blue-100"
          onClick={triggerAssistantDemo}
        >
          <Bot className="w-4 h-4 text-blue-600 mr-1" />
          Demo AI
        </Button>

        <Button
          size="lg"
          className="rounded-full w-16 h-16 bg-red-500 hover:bg-red-600 text-white ml-8"
          onClick={handleEndCall}
        >
          <Phone className="w-6 h-6" />
        </Button>

        <span className="text-sm text-gray-500 font-medium">End call</span>
      </div>

      <style jsx>{`
        /* User Speech - Expanding Green Ripples */
        .user-ripple-1, .user-ripple-2, .user-ripple-3 {
          position: absolute;
          border: 2px solid rgba(34, 197, 94, 0.6);
          border-radius: 50%;
          animation: expandRipple 2s ease-out forwards;
          pointer-events: none;
        }

        .user-ripple-1 {
          width: 100px;
          height: 100px;
          margin: -50px;
          animation-delay: 0s;
        }

        .user-ripple-2 {
          width: 100px;
          height: 100px;
          margin: -50px;
          animation-delay: 0.3s;
          border-color: rgba(34, 197, 94, 0.4);
        }

        .user-ripple-3 {
          width: 100px;
          height: 100px;
          margin: -50px;
          animation-delay: 0.6s;
          border-color: rgba(34, 197, 94, 0.2);
        }

        /* Assistant Speech - Inward Blue Pulses */
        .assistant-pulse-1, .assistant-pulse-2, .assistant-pulse-3 {
          position: absolute;
          border: 3px solid rgba(59, 130, 246, 0.8);
          border-radius: 50%;
          animation: assistantPulse 1.5s ease-in-out infinite;
          pointer-events: none;
        }

        .assistant-pulse-1 {
          width: 200px;
          height: 200px;
          margin: -100px;
          animation-delay: 0s;
        }

        .assistant-pulse-2 {
          width: 160px;
          height: 160px;
          margin: -80px;
          animation-delay: 0.2s;
          border-color: rgba(59, 130, 246, 0.6);
        }

        .assistant-pulse-3 {
          width: 120px;
          height: 120px;
          margin: -60px;
          animation-delay: 0.4s;
          border-color: rgba(59, 130, 246, 0.4);
        }

        .assistant-inward-1, .assistant-inward-2 {
          position: absolute;
          border: 2px solid rgba(147, 51, 234, 0.7);
          border-radius: 50%;
          animation: inwardFlow 1.5s ease-in forwards;
          pointer-events: none;
        }

        .assistant-inward-1 {
          width: 300px;
          height: 300px;
          margin: -150px;
          animation-delay: 0s;
        }

        .assistant-inward-2 {
          width: 250px;
          height: 250px;
          margin: -125px;
          animation-delay: 0.3s;
          border-color: rgba(147, 51, 234, 0.5);
        }

        @keyframes expandRipple {
          0% {
            transform: scale(0.5);
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            transform: scale(4);
            opacity: 0;
          }
        }

        @keyframes assistantPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.4;
          }
        }

        @keyframes inwardFlow {
          0% {
            transform: scale(2);
            opacity: 0.8;
          }
          100% {
            transform: scale(0.3);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
