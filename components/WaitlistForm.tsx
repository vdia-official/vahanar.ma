
import React, { useState } from 'react';
import { FormStatus } from '../types';

interface WaitlistFormProps {
  dark?: boolean;
}

const WaitlistForm: React.FC<WaitlistFormProps> = ({ dark = false }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <div className="w-full max-w-md">
      {status === 'success' ? (
        <div className="bg-[#10B981]/10 text-[#10B981] p-4 rounded-xl border border-[#10B981]/20 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
          <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <p className="font-medium">Merci ! Vous avez été ajouté à la liste d'attente.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="Votre email"
              className={`w-full px-5 py-3.5 rounded-full border-2 transition-all outline-none ${
                dark 
                  ? 'bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[#D4873B]' 
                  : 'bg-white border-[#F3F4F6] text-[#0A1520] focus:border-[#D4873B]'
              } ${status === 'error' ? 'border-[#EF4444]' : ''}`}
            />
          </div>
          <button
            disabled={status === 'loading'}
            className="bg-[#D4873B] hover:bg-[#E6A055] text-white px-8 py-3.5 rounded-full font-bold transition-all hover:-translate-y-0.5 shadow-lg active:scale-95 disabled:opacity-70 flex items-center justify-center min-w-[140px]"
          >
            {status === 'loading' ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              "Rejoindre"
            )}
          </button>
        </form>
      )}
      {status === 'error' && (
        <p className="text-[#EF4444] text-sm mt-2 ml-4">Veuillez entrer une adresse email valide.</p>
      )}
    </div>
  );
};

export default WaitlistForm;
