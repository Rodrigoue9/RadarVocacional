
import React, { useState } from 'react';
import { UserData } from '../types';

interface FormStepProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
}

export const FormStep: React.FC<FormStepProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserData>({ name: '', email: '', whatsapp: '' });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Partial<UserData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<UserData> = {};
    if (!formData.name.trim()) newErrors.name = "Nome é obrigatório";
    if (!formData.email.trim()) {
      newErrors.email = "E-mail é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Formato de e-mail inválido";
    }
    if (!formData.whatsapp.trim()) newErrors.whatsapp = "WhatsApp é obrigatório";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate() && agreed) {
      onSubmit(formData);
    } else if (!agreed) {
      alert("Você precisa concordar com os termos para continuar.");
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full animate-fade-in">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-2">Quase lá!</h2>
      <p className="text-slate-600 text-center mb-8">Preencha seus dados para ver o resultado personalizado.</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nome Completo</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={`w-full px-4 py-2 border ${errors.name ? 'border-red-500' : 'border-slate-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500`} required />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={`w-full px-4 py-2 border ${errors.email ? 'border-red-500' : 'border-slate-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500`} required />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-700 mb-1">WhatsApp</label>
            <input type="tel" id="whatsapp" name="whatsapp" value={formData.whatsapp} onChange={handleChange} className={`w-full px-4 py-2 border ${errors.whatsapp ? 'border-red-500' : 'border-slate-300'} rounded-lg focus:ring-blue-500 focus:border-blue-500`} required />
            {errors.whatsapp && <p className="text-red-500 text-sm mt-1">{errors.whatsapp}</p>}
          </div>
        </div>
        <div className="mt-6 flex items-start">
            <input id="agree" name="agree" type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1" />
            <label htmlFor="agree" className="ml-2 block text-sm text-slate-600">
                Concordo em receber comunicações e que um especialista entre em contato.
            </label>
        </div>
        <div className="mt-8">
          <button type="submit" disabled={isLoading || !agreed} className="w-full bg-orange-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-orange-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center">
            {isLoading ? (
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : 'Ver Meu Resultado Agora'}
          </button>
        </div>
      </form>
    </div>
  );
};
