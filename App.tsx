
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ScriptOutput } from './components/ScriptOutput';
import { generateScript } from './services/geminiService';
import { Status } from './types';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [script, setScript] = useState<string>('');
  const [status, setStatus] = useState<Status>(Status.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateScript = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Por favor, insira um prompt para gerar o script.');
      setStatus(Status.ERROR);
      return;
    }
    
    setStatus(Status.LOADING);
    setError(null);
    setScript('');

    try {
      const generatedScript = await generateScript(prompt);
      setScript(generatedScript);
      setStatus(Status.SUCCESS);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Ocorreu um erro desconhecido.';
      setError(`Falha ao gerar o script: ${errorMessage}`);
      setStatus(Status.ERROR);
    }
  }, [prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col p-4 md:p-6 space-y-4 max-w-4xl mx-auto w-full">
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
          <PromptInput
            prompt={prompt}
            onPromptChange={setPrompt}
            onSubmit={handleGenerateScript}
            isLoading={status === Status.LOADING}
          />
        </div>
        <div className="flex-grow bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 min-h-[300px] flex flex-col">
          <ScriptOutput
            script={script}
            status={status}
            error={error}
          />
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Gerado com Gemini API. Os scripts podem precisar de ajustes.</p>
      </footer>
    </div>
  );
};

export default App;
