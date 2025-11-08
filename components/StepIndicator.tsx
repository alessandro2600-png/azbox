
import React from 'react';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  const steps = [
    "Intro",
    "Connessione",
    "Backup",
    "Download",
    "Fine"
  ];
    
  return (
    <div className="flex items-center justify-between">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;

        return (
          <React.Fragment key={stepNumber}>
            <div className="flex flex-col items-center text-center">
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300
                  ${isActive ? 'bg-cyan-500 text-gray-900 scale-110' : ''}
                  ${isCompleted ? 'bg-green-500 text-gray-900' : ''}
                  ${!isActive && !isCompleted ? 'bg-gray-700 text-gray-400' : ''}
                `}
              >
                {isCompleted ? '✓' : stepNumber}
              </div>
              <p className={`mt-2 text-xs sm:text-sm font-medium ${isActive ? 'text-cyan-400' : 'text-gray-400'}`}>{label}</p>
            </div>
            {stepNumber < totalSteps && (
              <div className={`flex-1 h-1 mx-2 rounded-full ${isCompleted ? 'bg-green-500' : 'bg-gray-700'}`}></div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default StepIndicator;
