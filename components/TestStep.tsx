
import React, { useState } from 'react';
import { QUESTIONS, INITIAL_SCORES } from '../constants/quiz';
import { Scores, Area, Answer } from '../types';
import { ProgressBar } from './ProgressBar';

interface TestStepProps {
  onComplete: (scores: Scores) => void;
}

export const TestStep: React.FC<TestStepProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);

  const handleAnswerClick = (answer: Answer) => {
    const newScores = { ...scores, [answer.area]: scores[answer.area] + 1 };
    setScores(newScores);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onComplete(newScores);
    }
  };

  const question = QUESTIONS[currentQuestionIndex];

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg w-full animate-fade-in">
      <ProgressBar current={currentQuestionIndex + 1} total={QUESTIONS.length} />
      <h2 className="text-2xl font-semibold text-center mt-6 mb-8">
        {question.text}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => handleAnswerClick(answer)}
            className="text-left p-4 border-2 border-slate-200 rounded-lg hover:bg-blue-50 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-200"
          >
            <p className="text-slate-700">{answer.text}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
