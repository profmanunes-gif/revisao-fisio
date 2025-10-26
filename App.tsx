
import React, { useState, useCallback } from 'react';
import { PhysiologicalSystem } from './types';
import SystemSelection from './components/SystemSelection';
import ReviewSession from './components/ReviewSession';
import { SYSTEMS } from './constants';

const App: React.FC = () => {
  const [selectedSystemId, setSelectedSystemId] = useState<PhysiologicalSystem | null>(null);

  const handleSystemSelect = useCallback((systemId: PhysiologicalSystem) => {
    setSelectedSystemId(systemId);
  }, []);

  const handleBack = useCallback(() => {
    setSelectedSystemId(null);
  }, []);

  const selectedSystem = SYSTEMS.find(s => s.id === selectedSystemId);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">
      <header className="py-4 px-6 bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
        <h1 className="text-2xl md:text-3xl font-bold text-cyan-400 text-center">
          FisioQuiz AI
        </h1>
        <p className="text-center text-gray-400 text-sm md:text-base">Seu tutor de fisiologia humana</p>
      </header>
      <main className="flex-grow flex flex-col p-4 md:p-6">
        {selectedSystem ? (
          <ReviewSession system={selectedSystem} onBack={handleBack} />
        ) : (
          <SystemSelection onSelect={handleSystemSelect} />
        )}
      </main>
    </div>
  );
};

export default App;
