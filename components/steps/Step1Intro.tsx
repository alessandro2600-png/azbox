
import React from 'react';

const Step1Intro: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4">Benvenuto!</h2>
      <p className="text-gray-300 mb-4">
        Questa applicazione ti guiderà passo dopo passo nella creazione di un backup completo del tuo decoder AZBox con sistema operativo Enigma2. 
        Un backup completo (o "full backup") è una copia esatta di tutto il software del tuo decoder, inclusi canali, plugin e impostazioni.
      </p>
      <div className="bg-gray-900/50 border border-yellow-500/30 text-yellow-300 p-4 rounded-lg mt-6">
        <h3 className="font-semibold mb-2">Importante:</h3>
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>Questa è una guida. Le operazioni principali andranno eseguite sul tuo computer e sul tuo decoder.</li>
          <li>Assicurati di avere a disposizione un dispositivo di archiviazione (come una chiavetta USB o un hard disk esterno) collegato al decoder.</li>
          <li>La procedura non è rischiosa, ma procedi con attenzione. Non siamo responsabili per eventuali problemi.</li>
        </ul>
      </div>
      <p className="text-gray-300 mt-6">
        Sei pronto? Clicca su "Successivo" per iniziare.
      </p>
    </div>
  );
};

export default Step1Intro;
