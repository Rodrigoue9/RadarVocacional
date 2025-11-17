
import React from 'react';

interface StartStepProps {
  onStart: () => void;
}

export const StartStep: React.FC<StartStepProps> = ({ onStart }) => {
  return (
    <div className="text-center bg-white p-8 rounded-2xl shadow-lg animate-fade-in">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">Radar Vocacional</h1>
      <p className="text-slate-600 mb-8 text-lg">
        Descubra sua vocação em poucos minutos! Responda algumas perguntas e veja quais cursos mais combinam com você.
      </p>
      <button
        onClick={onStart}
        className="bg-orange-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-orange-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300 shadow-md"
      >
        Iniciar Teste
      </button>
    </div>
  );
};
