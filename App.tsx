
import React, { useState } from 'react';
import { StartStep } from './components/StartStep';
import { TestStep } from './components/TestStep';
import { FormStep } from './components/FormStep';
import { ResultStep } from './components/ResultStep';
import { Area, Course, Scores, UserData } from './types';
import { INITIAL_SCORES } from './constants/quiz';
import { submitLead } from './services/apiService';

type Step = 'start' | 'test' | 'form' | 'result';
interface ResultData {
  area: Area;
  courses: Course[];
}

export default function App() {
  const [step, setStep] = useState<Step>('start');
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [resultData, setResultData] = useState<ResultData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = () => {
    setStep('test');
    setScores(INITIAL_SCORES);
    setUserData(null);
    setResultData(null);
  };

  const handleTestComplete = (finalScores: Scores) => {
    setScores(finalScores);
    setStep('form');
  };

  const handleFormSubmit = async (data: UserData) => {
    setIsLoading(true);
    setUserData(data);
    try {
      const result = await submitLead(data, scores);
      setResultData(result);
      setStep('result');
    } catch (error) {
      console.error("Failed to submit lead:", error);
      alert("Houve um erro ao enviar seus dados. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 'start':
        return <StartStep onStart={handleStart} />;
      case 'test':
        return <TestStep onComplete={handleTestComplete} />;
      case 'form':
        return <FormStep onSubmit={handleFormSubmit} isLoading={isLoading} />;
      case 'result':
        if (userData && resultData) {
          return <ResultStep user={userData} result={resultData} onRestart={handleStart} />;
        }
        // Fallback to start if data is missing
        return <StartStep onStart={handleStart} />;
      default:
        return <StartStep onStart={handleStart} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-2xl mx-auto">
        {renderStep()}
      </main>
    </div>
  );
}
