import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function VoiceRecorder({ onTranscript, isDisabled = false }) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef(null);
  const { toast } = useToast();

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-IN";

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onTranscript(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      
      if (event.error === "no-speech") {
        toast({
          title: "No speech detected",
          description: "Please try speaking again.",
          variant: "destructive",
        });
      } else if (event.error === "not-allowed") {
        toast({
          title: "Microphone access denied",
          description: "Please allow microphone access to use voice input.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Voice recognition error",
          description: "Please try again or use manual input.",
          variant: "destructive",
        });
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onTranscript, toast]);

  const startListening = () => {
    if (!isSupported) {
      toast({
        title: "Not supported",
        description: "Voice recognition is not supported in your browser.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsListening(true);
      recognitionRef.current.start();
    } catch (error) {
      console.error("Error starting recognition:", error);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const handleClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return (
      <div className="text-center text-sm text-muted-foreground" data-testid="text-voice-not-supported">
        Voice recognition not supported in this browser
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`transition-all ${isListening ? "animate-pulse" : ""}`}>
        <Button
          type="button"
          variant={isListening ? "destructive" : "default"}
          onClick={handleClick}
          disabled={isDisabled}
          className="h-24 w-24 rounded-full p-0"
          data-testid="button-voice-recorder"
        >
          {isListening ? (
            <Loader2 className="h-10 w-10 animate-spin" data-testid="icon-listening" />
          ) : isDisabled ? (
            <MicOff className="h-10 w-10" data-testid="icon-mic-off" />
          ) : (
            <Mic className="h-10 w-10" data-testid="icon-mic" />
          )}
        </Button>
      </div>
      <p className="text-sm font-medium text-muted-foreground" data-testid="text-voice-status">
        {isListening ? "Listening..." : "Click to speak"}
      </p>
    </div>
  );
}
