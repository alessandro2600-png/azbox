
import React, { useState } from 'react';
import TroubleshootingModal from '../TroubleshootingModal';

interface Step2ConnectionProps {
  ipAddress: string;
  setIpAddress: (ip: string) => void;
}

const Step2Connection: React.FC<Step2ConnectionProps> = ({ ipAddress, setIpAddress }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4">Fase 1: Trova e Inserisci l'IP del Decoder</h2>
      <p className="text-gray-300 mb-4">
        Per comunicare con il decoder, hai bisogno del suo indirizzo IP sulla tua rete locale.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
          <h3 className="font-semibold text-lg mb-2">Come trovare l'IP:</h3>
          <ul className="list-disc list-inside text-gray-400 space-y-2">
            <li>Vai nel menu del tuo decoder con il telecomando.</li>
            <li>Cerca una sezione come <span className="text-cyan-400 font-mono">Impostazioni &gt; Sistema &gt; Rete</span>.</li>
            <li>Dovresti trovare una voce chiamata <span className="text-cyan-400 font-mono">Indirizzo IP</span> o simile (es. 192.168.1.10).</li>
          </ul>
        </div>
        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
          <h3 className="font-semibold text-lg mb-2">Inserisci l'IP qui:</h3>
          <p className="text-gray-400 mb-3 text-sm">Questo ci servirà nei passaggi successivi.</p>
          <input
            type="text"
            value={ipAddress}
            onChange={(e) => setIpAddress(e.target.value)}
            placeholder="Es. 192.168.1.10"
            className="w-full bg-gray-700 border border-gray-600 rounded-md p-3 text-white text-lg font-mono focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
          />
        </div>
      </div>
      
       <div className="mt-6 text-center">
        <button onClick={() => setIsModalOpen(true)} className="text-cyan-400 hover:text-cyan-300 underline">
          Hai problemi a connetterti? Chiedi all'assistente AI!
        </button>
      </div>

      <TroubleshootingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        context="Fase di connessione al decoder e ricerca dell'indirizzo IP."
      />
    </div>
  );
};

export default Step2Connection;
