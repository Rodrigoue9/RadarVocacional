
import React from 'react';
import { UserData, Area, Course } from '../types';

interface ResultData {
  area: Area;
  courses: Course[];
}

interface ResultStepProps {
  user: UserData;
  result: ResultData;
  onRestart: () => void;
}

const AreaEmojiMap: Record<Area, string> = {
  [Area.TECNOLOGIA]: '💻',
  [Area.NEGOCIOS]: '📈',
  [Area.CRIATIVA]: '🎨',
  [Area.HUMANAS]: '👥',
  [Area.JURIDICA]: '⚖️',
};

export const ResultStep: React.FC<ResultStepProps> = ({ user, result, onRestart }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full animate-fade-in text-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-2">
        Parabéns, {user.name}!
      </h1>
      <p className="text-slate-600 text-lg mb-6">
        Seu perfil é <span className="font-semibold text-orange-500">{result.area} {AreaEmojiMap[result.area]}</span>
      </p>
      
      <div className="text-left bg-slate-50 p-6 rounded-lg mb-8">
        <h3 className="text-xl font-semibold mb-4 text-slate-800">Cursos recomendados para você:</h3>
        <div className="space-y-4">
          {result.courses.map((course) => (
            <div key={course.name} className="p-4 border-l-4 border-orange-500 bg-white rounded-r-lg">
              <h4 className="font-bold text-blue-600">{course.name}</h4>
              <p className="text-sm text-slate-600">{course.description}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-slate-500 text-sm mb-6">
        Um especialista entrará em contato com você em breve pelo e-mail ou WhatsApp fornecido para dar mais detalhes.
      </p>

      <button
        onClick={onRestart}
        className="text-blue-600 font-semibold hover:underline"
      >
        Fazer o teste novamente
      </button>
    </div>
  );
};
