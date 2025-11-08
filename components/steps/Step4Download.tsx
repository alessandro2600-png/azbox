
import React, { useState } from 'react';
import TroubleshootingModal from '../TroubleshootingModal';

interface Step4DownloadProps {
  ipAddress: string;
}

const Step4Download: React.FC<Step4DownloadProps> = ({ ipAddress }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4">Fase 3: Scarica il File di Backup</h2>
      <p className="text-gray-300 mb-4">
        Una volta che il backup è stato creato sul tuo dispositivo USB/HDD, l'ultimo passo è trasferirlo sul tuo computer. Il modo migliore per farlo è tramite un client FTP come <a href="https://filezilla-project.org/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">FileZilla</a>.
      </p>

      <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700">
        <h3 className="font-semibold text-lg mb-3">Istruzioni per FileZilla:</h3>
        <ol className="list-decimal list-inside text-gray-300 space-y-3">
          <li>
            Apri FileZilla e inserisci i dati di connessione in alto:
            <ul className="list-disc list-inside ml-6 mt-2 bg-gray-800 p-3 rounded-md font-mono text-sm">
              <li><span className="font-semibold text-gray-400">Host:</span> {ipAddress || 'Il tuo IP (da Fase 1)'}</li>
              <li><span className="font-semibold text-gray-400">Nome utente:</span> root</li>
              <li><span className="font-semibold text-gray-400">Password:</span> (solitamente vuota o 'dreambox', 'azbox', 'root')</li>
              <li><span className="font-semibold text-gray-400">Porta:</span> 21</li>
            </ul>
          </li>
          <li>
            Clicca su "Connessione Rapida".
          </li>
          <li>
            Nel pannello a destra (il decoder), naviga fino al percorso dove è stato salvato il backup. Solitamente è qualcosa come:
            <div className="font-mono text-cyan-400 bg-gray-800 p-2 rounded-md my-2 text-sm">/media/hdd/full-backup-azbox/</div>
            oppure
            <div className="font-mono text-cyan-400 bg-gray-800 p-2 rounded-md my-2 text-sm">/media/usb/backup/</div>
          </li>
          <li>
            Trascina il file di backup (spesso un file .zip o .nfi) dal pannello di destra a quello di sinistra (il tuo computer) per avviare il download.
          </li>
        </ol>
      </div>

       <div className="mt-6 text-center">
        <button onClick={() => setIsModalOpen(true)} className="text-cyan-400 hover:text-cyan-300 underline">
          Non trovi il file o non riesci a connetterti? Chiedi aiuto!
        </button>
      </div>

      <TroubleshootingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        context="Download del file di backup dal decoder al computer tramite FTP (FileZilla)."
      />
    </div>
  );
};

export default Step4Download;
