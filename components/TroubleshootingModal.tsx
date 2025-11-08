
import React, { useState, useCallback } from 'react';
import { getTroubleshootingHelp } from '../services/geminiService';

interface TroubleshootingModalProps {
  isOpen: boolean;
  onClose: () => void;
  context: string;
}

// A simple markdown to HTML converter
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    const formatText = (text: string) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
            .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
            .replace(/`([^`]+)`/g, '<code class="bg-gray-700 text-red-400 px-1 py-0.5 rounded">$1</code>') // Inline code
            .replace(/(\d+\.)/g, '<br/><strong>$1</strong>') // Numbered list
    };

    const paragraphs = content.split('\n').map((p, i) => (
        <p key={i} className="mb-2" dangerouslySetInnerHTML={{ __html: formatText(p) }} />
    ));

    return <>{paragraphs}</>;
};


const TroubleshootingModal: React.FC<TroubleshootingModalProps> = ({ isOpen, onClose, context }) => {
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGetHelp = useCallback(async () => {
    if (!problem.trim()) return;
    setIsLoading(true);
    setSolution('');
    const helpText = await getTroubleshootingHelp(problem, context);
    setSolution(helpText);
    setIsLoading(false);
  }, [problem, context]);
  
  const handleClose = () => {
    setProblem('');
    setSolution('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <header className="p-4 border-b border-gray-700 flex justify-between items-center">
          <h2 className="text-xl font-bold text-cyan-400">Assistente Risoluzione Problemi</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-white">&times;</button>
        </header>
        
        <div className="p-6 flex-grow overflow-y-auto">
          <div className="mb-4">
            <label htmlFor="problem-desc" className="block mb-2 text-sm font-medium text-gray-300">Descrivi il tuo problema:</label>
            <textarea
              id="problem-desc"
              rows={4}
              className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-white focus:ring-cyan-500 focus:border-cyan-500"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Es. Non riesco a connettermi con PuTTY, ricevo l'errore 'Connection refused'."
            ></textarea>
          </div>

          {isLoading && (
            <div className="text-center p-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400 mx-auto"></div>
              <p className="mt-2 text-gray-400">L'assistente AI sta pensando...</p>
            </div>
          )}
          
          {solution && (
            <div className="mt-4 p-4 bg-gray-900 rounded-lg border border-gray-700">
              <h3 className="text-lg font-semibold text-green-400 mb-2">Suggerimento:</h3>
              <div className="text-gray-300 prose prose-invert prose-sm max-w-none">
                <MarkdownRenderer content={solution} />
              </div>
            </div>
          )}
        </div>

        <footer className="p-4 border-t border-gray-700 text-right">
          <button
            onClick={handleGetHelp}
            disabled={isLoading || !problem.trim()}
            className="px-6 py-2 bg-cyan-500 text-gray-900 font-semibold rounded-lg hover:bg-cyan-400 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300"
          >
            {isLoading ? 'Attendere...' : 'Chiedi a Gemini'}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default TroubleshootingModal;
