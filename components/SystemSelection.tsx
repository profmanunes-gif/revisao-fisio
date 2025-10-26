
import React from 'react';
import { PhysiologicalSystem } from '../types';
import { SYSTEMS } from '../constants';

interface SystemSelectionProps {
  onSelect: (system: PhysiologicalSystem) => void;
}

const SystemSelection: React.FC<SystemSelectionProps> = ({ onSelect }) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center">
      <h2 className="text-xl md:text-2xl font-semibold mb-6 text-center">Qual sistema você quer revisar hoje?</h2>
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {SYSTEMS.map((system) => (
          <button
            key={system.id}
            onClick={() => onSelect(system.id)}
            className="group bg-gray-800 rounded-lg p-6 text-left flex items-start space-x-4
                       border border-gray-700 hover:border-cyan-400 hover:bg-gray-700
                       transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="flex-shrink-0 bg-gray-700 group-hover:bg-cyan-500 rounded-md p-2 transition-colors duration-300">
               <system.icon className="h-8 w-8 text-cyan-400 group-hover:text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{system.name}</h3>
              <p className="text-gray-400 text-sm mt-1">{system.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SystemSelection;
