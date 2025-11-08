
import React, { useState } from 'react';
import TroubleshootingModal from '../TroubleshootingModal';

const CodeBlock: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [copied, setCopied] = useState(false);
    const textToCopy = React.Children.toArray(children).join('');

    const handleCopy = () => {
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-gray-900 rounded-md my-2 relative">
            <pre className="p-4 text-cyan-300 font-mono overflow-x-auto text-sm">
                <code>{children}</code>
            </pre>
            <button
                onClick={handleCopy}
                className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-white text-xs px-2 py-1 rounded"
            >
                {copied ? 'Copiato!' : 'Copia'}
            </button>
        </div>
    );
};

const Step3Backup: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4">Fase 2: Esecuzione del Backup</h2>
      <p className="text-gray-300 mb-4">
        Ora che sei connesso, è il momento di avviare la procedura di backup. Ci sono due modi principali per farlo.
      </p>

      <div className="space-y-6">
        <div className="bg-gray-900/50 p-6 rounded-lg border-2 border-green-500/50">
          <h3 className="font-bold text-xl text-green-400 mb-2">Metodo Consigliato (Tramite Menu)</h3>
          <p className="text-gray-400 mb-3">Questo è il metodo più semplice e sicuro, specialmente per i principianti.</p>
          <ol className="list-decimal list-inside text-gray-300 space-y-2">
            <li>Prendi il telecomando e vai al <span className="text-cyan-400 font-mono">Menu Principale</span>.</li>
            <li>Naviga fino a <span className="text-cyan-400 font-mono">Plugin</span>.</li>
            <li>Cerca un plugin chiamato <span className="text-cyan-400 font-mono">BackupSuite</span>, <span className="text-cyan-400 font-mono">Full Backup</span> o simile.</li>
            <li>Aprilo e segui le istruzioni a schermo per avviare il backup completo. Solitamente, ti chiederà dove salvare il file (seleziona la tua chiavetta USB o HDD).</li>
            <li>Attendi il completamento. Potrebbero volerci diversi minuti.</li>
          </ol>
        </div>

        <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700">
          <h3 className="font-bold text-xl text-yellow-400 mb-2">Metodo Avanzato (Tramite Terminale)</h3>
          <p className="text-gray-400 mb-3">Se preferisci usare la riga di comando, puoi connetterti via SSH/Telnet (usando un client come <a href="https://www.putty.org/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline">PuTTY</a>) e lanciare lo script di backup manualmente.</p>
          <p className="text-gray-300">Una volta connesso, digita questo comando e premi Invio:</p>
          <CodeBlock>fullbackup</CodeBlock>
          <p className="text-gray-400 text-sm mt-2">
            Nota: il nome dello script potrebbe variare a seconda dell'immagine Enigma2 che stai usando. Se `fullbackup` non funziona, potresti dover cercare il percorso esatto dello script di backup.
          </p>
        </div>
      </div>
       <div className="mt-6 text-center">
        <button onClick={() => setIsModalOpen(true)} className="text-cyan-400 hover:text-cyan-300 underline">
          Il backup fallisce o non trovi il plugin? Chiedi aiuto!
        </button>
      </div>

      <TroubleshootingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        context="Esecuzione del backup tramite menu del decoder o riga di comando."
      />
    </div>
  );
};

export default Step3Backup;
