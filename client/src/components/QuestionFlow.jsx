import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight, ArrowLeft, Edit3 } from "lucide-react";
import VoiceRecorder from "./VoiceRecorder";

export default function QuestionFlow({
  question,
  value,
  onAnswer,
  onNext,
  onPrevious,
  canGoNext,
  canGoPrevious,
  isLastQuestion,
}) {
  const [localValue, setLocalValue] = useState(value);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleVoiceTranscript = (transcript) => {
    setLocalValue(transcript);
    onAnswer(transcript);
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    onAnswer(newValue);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const isAddressField = question.id === "address";

  return (
    <div className="space-y-8 p-8">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-medium text-foreground" data-testid="text-question">
            {question.question}
          </h3>
          <p className="text-sm text-muted-foreground" data-testid="text-question-help">
            Use voice input or type your answer below
          </p>
        </div>
      </div>

      {!localValue || isEditing ? (
        <div className="space-y-6">
          <VoiceRecorder onTranscript={handleVoiceTranscript} />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or type manually</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor={question.id} data-testid={`label-${question.id}`}>
              {question.label}
            </Label>
            {isAddressField ? (
              <Textarea
                id={question.id}
                value={localValue}
                onChange={handleInputChange}
                placeholder={question.placeholder}
                className="min-h-24 resize-none"
                data-testid={`input-${question.id}`}
              />
            ) : (
              <Input
                id={question.id}
                type="text"
                value={localValue}
                onChange={handleInputChange}
                placeholder={question.placeholder}
                data-testid={`input-${question.id}`}
              />
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-lg border-2 border-primary/20 bg-primary/5 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <p className="text-sm font-medium text-muted-foreground" data-testid="text-captured-label">
                  Your answer:
                </p>
                <p className="text-lg font-medium text-foreground" data-testid="text-captured-value">
                  {localValue}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleEdit}
                data-testid="button-edit-answer"
              >
                <Edit3 className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          data-testid="button-previous"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        <Button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          data-testid="button-next"
        >
          {isLastQuestion ? "Generate Katha" : "Next"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
