import { useState, useEffect } from "react";
import { Mic, MicOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface VoiceRecorderProps {
  onTranscript?: (text: string, emotion: string, category: string) => void;
  size?: "sm" | "md" | "lg";
}

export function VoiceRecorder({ onTranscript, size = "lg" }: VoiceRecorderProps) {
  const { t } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [waveformBars, setWaveformBars] = useState<number[]>(Array(12).fill(20));

  useEffect(() => {
    if (!isRecording) {
      setWaveformBars(Array(12).fill(20));
      return;
    }

    const interval = setInterval(() => {
      setWaveformBars(prev => prev.map(() => Math.random() * 80 + 20));
    }, 100);

    return () => clearInterval(interval);
  }, [isRecording]);

  const handleToggleRecording = async () => {
    if (isRecording) {
      setIsRecording(false);
      setIsProcessing(true);
      
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock transcript result
      const mockResults = [
        { text: "पानी की सप्लाई 3 दिनों से बंद है, कृपया जल्दी ठीक करें", emotion: "frustrated", category: "water" },
        { text: "मेरे गांव में सड़क बहुत खराब हो गई है", emotion: "concerned", category: "roads" },
        { text: "प्राथमिक स्वास्थ्य केंद्र में दवाइयां नहीं हैं", emotion: "urgent", category: "health" }
      ];
      const result = mockResults[Math.floor(Math.random() * mockResults.length)];
      
      onTranscript?.(result.text, result.emotion, result.category);
      setIsProcessing(false);
    } else {
      setIsRecording(true);
    }
  };

  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32"
  };

  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-14 h-14"
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Waveform */}
      {isRecording && (
        <div className="flex items-center justify-center gap-1 h-12">
          {waveformBars.map((height, i) => (
            <div
              key={i}
              className="w-1.5 bg-primary rounded-full transition-all duration-100"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      )}

      {/* Mic Button */}
      <Button
        onClick={handleToggleRecording}
        disabled={isProcessing}
        className={`${sizeClasses[size]} rounded-full relative ${
          isRecording 
            ? 'bg-emergency hover:bg-emergency/90 animate-pulse' 
            : 'bg-gradient-primary hover:opacity-90'
        } ${!isRecording && !isProcessing ? 'animate-pulse-ring' : ''}`}
      >
        {isProcessing ? (
          <Loader2 className={`${iconSizes[size]} text-white animate-spin`} />
        ) : isRecording ? (
          <MicOff className={`${iconSizes[size]} text-white`} />
        ) : (
          <Mic className={`${iconSizes[size]} text-white`} />
        )}
        
        {/* Ripple effect when recording */}
        {isRecording && (
          <>
            <span className="absolute inset-0 rounded-full bg-emergency/30 animate-ping" />
            <span className="absolute -inset-2 rounded-full border-2 border-emergency/50 animate-pulse" />
          </>
        )}
      </Button>

      {/* Label */}
      <p className="text-sm font-medium text-muted-foreground">
        {isProcessing 
          ? "Processing..." 
          : isRecording 
            ? t("speakNow") 
            : t("tapToSpeak")
        }
      </p>
    </div>
  );
}