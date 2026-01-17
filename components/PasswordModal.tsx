
import React, { useState } from 'react';
import { VALID_PASSCODES } from '../constants';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [view, setView] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  const [passwordInput, setPasswordInput] = useState('');
  const [error, setError] = useState(false);
  const [signedUp, setSignedUp] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  
  const WHATSAPP_NUMBER = "212619003275";

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const input = passwordInput.trim().toUpperCase();
    if (VALID_PASSCODES.includes(input)) {
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName && email) {
      setSignedUp(true);
      
      const message = encodeURIComponent(
        `BURVLAND ACCESS REQUEST\n` +
        `------------------------\n` +
        `NAME: ${fullName}\n` +
        `EMAIL: ${email}\n` +
        `STATUS: Requesting System Passcode`
      );
      
      // Open WhatsApp to send details to admin
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');

      setTimeout(() => {
        setView('LOGIN');
        setSignedUp(false);
        alert(`REQUEST TRANSMITTED TO ADMIN.\n\nUSE KEY: ${VALID_PASSCODES[0]} TO ENTER.`);
      }, 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-3xl">
      <div className="w-full max-w-md bg-[#050a0f] border border-white/10 p-12 shadow-[0_0_120px_rgba(59,130,246,0.1)] relative">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-600 hover:text-white transition-colors"
        >
          ✕
        </button>
        
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black tracking-tighter uppercase italic mb-2 text-white">BURVLAND</h2>
          <p className="text-[10px] tracking-[0.4em] text-blue-500 font-bold uppercase">
            {view === 'LOGIN' ? 'Authorized Access' : 'System Registration'}
          </p>
        </div>

        {view === 'LOGIN' ? (
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-1">
              <label className="block text-[9px] uppercase tracking-widest text-zinc-600 ml-1">Password Key</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className={`w-full bg-black/50 border ${error ? 'border-red-600' : 'border-white/10'} p-5 text-white focus:outline-none focus:border-blue-500 transition-all text-sm tracking-widest uppercase`}
                placeholder="____"
                autoFocus
              />
            </div>
            
            {error && (
              <p className="text-red-600 text-[9px] uppercase tracking-widest text-center animate-bounce font-bold">Access Denied</p>
            )}
            
            <button
              type="submit"
              className="w-full bg-white text-black font-black p-5 uppercase text-xs tracking-[0.2em] hover:bg-blue-400 transition-colors"
            >
              Enter System
            </button>

            <button 
              type="button"
              onClick={() => setView('SIGNUP')}
              className="w-full text-[10px] text-zinc-500 hover:text-white uppercase tracking-widest transition-colors pt-4 underline underline-offset-8"
            >
              Request Access Key
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-[9px] uppercase tracking-widest text-zinc-600 ml-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 p-5 text-white focus:outline-none focus:border-blue-500 transition-all text-sm"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[9px] uppercase tracking-widest text-zinc-600 ml-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 p-5 text-white focus:outline-none focus:border-blue-500 transition-all text-sm"
                  placeholder="john@burvland.com"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={signedUp}
              className={`w-full ${signedUp ? 'bg-zinc-800 text-zinc-500' : 'bg-blue-600 text-white'} font-black p-5 uppercase text-xs tracking-[0.2em] hover:bg-blue-500 transition-colors`}
            >
              {signedUp ? 'Transmitting...' : 'Send Request to Admin'}
            </button>

            <button 
              type="button"
              onClick={() => setView('LOGIN')}
              className="w-full text-[10px] text-zinc-500 hover:text-white uppercase tracking-widest transition-colors pt-2"
            >
              Back to Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default PasswordModal;
