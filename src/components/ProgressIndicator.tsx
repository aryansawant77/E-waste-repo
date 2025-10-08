import React from 'react';
import { CheckCircle, Circle, AlertCircle } from 'lucide-react';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface Step {
  id: string;
  name: string;
  completed: boolean;
  current: boolean;
}

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  completionPercentage: number;
  answeredQuestions: number;
  totalQuestions: number;
}

export function ProgressIndicator({
  currentStep,
  totalSteps,
  completionPercentage,
  answeredQuestions,
  totalQuestions
}: ProgressIndicatorProps) {
  
  const steps: Step[] = [
    { id: 'basic', name: 'Basic Info', completed: completionPercentage >= 25, current: currentStep === 1 },
    { id: 'specs', name: 'Specifications', completed: completionPercentage >= 50, current: currentStep === 2 },
    { id: 'condition', name: 'Condition', completed: completionPercentage >= 75, current: currentStep === 3 },
    { id: 'final', name: 'Final Details', completed: completionPercentage >= 100, current: currentStep === 4 }
  ];

  return (
    <div className="bg-white border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-gray-900">Progress</h3>
        <Badge 
          variant={completionPercentage >= 100 ? "default" : "secondary"}
          className={completionPercentage >= 100 ? "bg-green-600" : ""}
        >
          {Math.round(completionPercentage)}% Complete
        </Badge>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-4">
        <Progress value={completionPercentage} className="h-2" />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>{answeredQuestions} of {totalQuestions} questions answered</span>
          <span>{totalQuestions - answeredQuestions} remaining</span>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors
              ${step.completed 
                ? 'bg-green-600 border-green-600 text-white' 
                : step.current 
                  ? 'border-blue-600 text-blue-600 bg-blue-50' 
                  : 'border-gray-300 text-gray-400'
              }
            `}>
              {step.completed ? (
                <CheckCircle className="h-4 w-4" />
              ) : step.current ? (
                <AlertCircle className="h-4 w-4" />
              ) : (
                <Circle className="h-4 w-4" />
              )}
            </div>
            <span className={`
              text-xs mt-1 font-medium
              ${step.completed 
                ? 'text-green-600' 
                : step.current 
                  ? 'text-blue-600' 
                  : 'text-gray-400'
              }
            `}>
              {step.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}