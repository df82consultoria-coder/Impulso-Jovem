
import React, { useState } from 'react';
import { AuthMode } from '../types';

interface AuthProps {
  onLogin: (name: string, email: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup') {
      onLogin(formData.name || 'Novo Usuário', formData.email);
    } else if (mode === 'login') {
      onLogin('Dalbison', formData.email);
    } else {
      alert('Link de recuperação enviado para: ' + formData.email);
      setMode('login');
    }
  };

  return (
    <div className="min-h-screen bg-indigo-600 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>

      <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl p-8 sm:p-12 relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-4xl sm:text-5xl block mb-4">🚀</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800">Impulso Jovem</h1>
          <p className="text-slate-500 mt-2 text-sm sm:text-base font-medium">
            {mode === 'login' && 'Bem-vindo de volta!'}
            {mode === 'signup' && 'Crie sua conta gratuita'}
            {mode === 'forgot_password' && 'Recupere seu acesso'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2">Nome Completo</label>
              <input
                type="text"
                required
                className="w-full px-5 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-bold"
                placeholder="Como quer ser chamado?"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}

          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2">E-mail</label>
            <input
              type="email"
              required
              className="w-full px-5 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-bold"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {mode !== 'forgot_password' && (
            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2">Senha</label>
              <input
                type="password"
                required
                className="w-full px-5 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400 font-bold"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-4 sm:py-5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95 uppercase tracking-widest text-xs sm:text-sm"
          >
            {mode === 'login' && 'Entrar'}
            {mode === 'signup' && 'Começar Agora'}
            {mode === 'forgot_password' && 'Enviar Link'}
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
          {mode === 'login' && (
            <>
              <button onClick={() => setMode('forgot_password')} className="text-xs sm:text-sm text-indigo-600 font-bold hover:underline block mx-auto">
                Esqueceu a senha?
              </button>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Não tem conta? <button onClick={() => setMode('signup')} className="text-indigo-600 font-bold hover:underline">Cadastre-se</button>
              </p>
            </>
          )}
          {mode !== 'login' && (
            <button onClick={() => setMode('login')} className="text-xs sm:text-sm text-indigo-600 font-bold hover:underline">
              Voltar para o Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
