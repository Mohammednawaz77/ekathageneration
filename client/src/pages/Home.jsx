import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2 } from "lucide-react";
import bbmpLogo from "@assets/stock_images/bbmp_bengaluru_logo__2da18202.jpg";
import VoiceRecorder from "@/components/VoiceRecorder";
import QuestionFlow from "@/components/QuestionFlow";
import PdfPreview from "@/components/PdfPreview";

const questions = [
  {
    id: "name",
    question: "What is your full name?",
    placeholder: "e.g., Rajesh Kumar",
    label: "Full Name",
  },
  {
    id: "phone",
    question: "What is your registered phone number?",
    placeholder: "e.g., 9876543210",
    label: "Phone Number",
  },
  {
    id: "propertyId",
    question: "What is your property ID?",
    placeholder: "e.g., PROP-2024-12345",
    label: "Property ID",
  },
  {
    id: "address",
    question: "What is the address of the property?",
    placeholder: "e.g., 123, MG Road, Bangalore - 560001",
    label: "Property Address",
  },
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    propertyId: "",
    address: "",
  });
  const [isComplete, setIsComplete] = useState(false);
  const [generatedKatha, setGeneratedKatha] = useState(null);

  const handleAnswer = (value) => {
    const currentQuestion = questions[currentStep];
    setFormData((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setFormData({
      name: "",
      phone: "",
      propertyId: "",
      address: "",
    });
    setIsComplete(false);
    setGeneratedKatha(null);
  };

  const currentQuestion = questions[currentStep];
  const currentValue = formData[currentQuestion?.id] || "";
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <img
              src={bbmpLogo}
              alt="BBMP Bengaluru Logo"
              className="h-12 w-auto object-contain"
              data-testid="img-bbmp-logo"
            />
            <div>
              <h1 className="text-2xl font-semibold text-foreground" data-testid="text-app-title">
                e-Katha Generator
              </h1>
              <p className="text-sm text-muted-foreground" data-testid="text-app-subtitle">
                Bruhat Bengaluru Mahanagara Palike
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {!isComplete ? (
          <div className="mx-auto max-w-2xl space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground" data-testid="text-progress-label">
                  Step {currentStep + 1} of {questions.length}
                </h2>
                <span className="text-sm text-muted-foreground" data-testid="text-progress-percentage">
                  {Math.round(progress)}% Complete
                </span>
              </div>
              <Progress value={progress} className="h-2" data-testid="progress-bar" />
            </div>

            <div className="flex flex-wrap gap-2">
              {questions.map((q, index) => (
                <div
                  key={q.id}
                  className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm ${
                    index < currentStep
                      ? "bg-primary/10 text-primary"
                      : index === currentStep
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                  data-testid={`step-indicator-${index}`}
                >
                  {index < currentStep && (
                    <CheckCircle2 className="h-4 w-4" data-testid={`icon-check-${index}`} />
                  )}
                  <span>{q.label}</span>
                </div>
              ))}
            </div>

            <Card className="overflow-hidden">
              <QuestionFlow
                question={currentQuestion}
                value={currentValue}
                onAnswer={handleAnswer}
                onNext={handleNext}
                onPrevious={handlePrevious}
                canGoNext={currentValue.trim().length > 0}
                canGoPrevious={currentStep > 0}
                isLastQuestion={currentStep === questions.length - 1}
              />
            </Card>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl">
            <PdfPreview
              formData={formData}
              onReset={handleReset}
              onKathaGenerated={setGeneratedKatha}
            />
          </div>
        )}
      </main>
    </div>
  );
}
