
import React, { useState } from 'react';
import StepIndicator from './components/StepIndicator';
import Step1Intro from './components/steps/Step1Intro';
import Step2Connection from './components/steps/Step2Connection';
import Step3Backup from './components/steps/Step3Backup';
import Step4Download from './components/steps/Step4Download';
import Step5Finish from './components/steps/Step5Finish';
import ChevronLeftIcon from './components/icons/ChevronLeftIcon';
import ChevronRightIcon from './components/icons/ChevronRightIcon';

const TOTAL_STEPS = 5;

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [ipAddress, setIpAddress] = useState('');

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Intro />;
      case 2:
        return <Step2Connection ipAddress={ipAddress} setIpAddress={setIpAddress} />;
      case 3:
        return <Step3Backup />;
      case 4:
        return <Step4Download ipAddress={ipAddress} />;
      case 5:
        return <Step5Finish />;
      default:
        return <Step1Intro />;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400">AZBox Enigma2 Backup Helper</h1>
          <p className="text-gray-400 mt-2">La tua guida per un backup completo e sicuro.</p>
        </header>
        
        <main className="bg-gray-800 rounded-2xl shadow-2xl shadow-cyan-500/10 overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-gray-700">
            <StepIndicator currentStep={currentStep} totalSteps={TOTAL_STEPS} />
          </div>
          
          <div className="p-6 sm:p-8 min-h-[400px] flex flex-col">
            <div className="flex-grow">
              {renderStep()}
            </div>
            
            <footer className="mt-8 pt-6 border-t border-gray-700 flex justify-between items-center">
              <button
                onClick={handlePrev}
                disabled={currentStep === 1}
                className="px-6 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2"
              >
                <ChevronLeftIcon />
                Precedente
              </button>
              {currentStep < TOTAL_STEPS ? (
                <button
                  onClick={handleNext}
                  disabled={currentStep === 2 && !ipAddress.match(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/)}
                  className="px-6 py-2 bg-cyan-500 text-gray-900 font-semibold rounded-lg hover:bg-cyan-400 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2"
                >
                  Successivo
                  <ChevronRightIcon />
                </button>
              ) : (
                 <button
                  onClick={() => setCurrentStep(1)}
                  className="px-6 py-2 bg-green-500 text-gray-900 font-semibold rounded-lg hover:bg-green-400 transition-all duration-300"
                >
                  Ricomincia
                </button>
              )}
            </footer>
          </div>
        </main>
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Creato con React e Gemini API</p>
        </div>
      </div>
    </div>
  );
}

export default App;
