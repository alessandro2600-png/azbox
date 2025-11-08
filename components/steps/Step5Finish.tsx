
import React from 'react';

const Step5Finish: React.FC = () => {
  return (
    <div className="animate-fade-in text-center">
        <div className="w-24 h-24 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center">
            <svg className="w-16 h-16 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
        </div>
      <h2 className="text-3xl font-bold text-green-400 mb-4">Backup Completato!</h2>
      <p className="text-gray-300 mb-4 max-w-xl mx-auto">
        Congratulazioni! Hai creato con successo un backup completo del tuo decoder AZBox. Ora hai una copia di sicurezza di tutte le tue impostazioni.
      </p>
      <div className="bg-gray-900/50 border border-cyan-500/30 text-cyan-300 p-4 rounded-lg mt-8 max-w-md mx-auto text-left">
        <h3 className="font-semibold mb-2">Cosa fare ora:</h3>
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>Conserva il file di backup in un posto sicuro sul tuo computer o su un cloud storage.</li>
          <li>Rinomina il file aggiungendo la data, così saprai quando è stato fatto (es. `backup_azbox_2024-07-28.zip`).</li>
          <li>È una buona abitudine fare backup periodici, specialmente prima di installare nuovi plugin o fare grandi modifiche.</li>
        </ul>
      </div>
       <p className="text-gray-400 mt-8">
        Clicca su "Ricomincia" se vuoi rivedere la guida.
      </p>
    </div>
  );
};

export default Step5Finish;
