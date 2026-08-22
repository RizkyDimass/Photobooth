import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { BowDecoration } from '../../components/common/BowDecoration';
import { Lock, Mail, ArrowRight } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAdminAuth();

  const [email, setEmail] = useState('admin@petitephoto.com');
  const [password, setPassword] = useState('petite123');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, password)) {
      navigate('/admin');
    } else {
      setError('Please enter valid administrator credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F5] flex flex-col justify-center items-center p-4 text-[#542B38]">
      
      <div className="w-full max-w-md bg-[#FFFFFF] rounded-3xl p-8 border border-[#F4C7D7] shadow-coquette-lg space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#FBE8EF] border border-[#F4C7D7] flex items-center justify-center">
            <BowDecoration size={24} color="#542B38" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#542B38]">
            Welcome Back
          </h1>
          <p className="text-xs font-sans text-[#B96F83]">
            PETITE PHOTO Studio Management Portal
          </p>
        </div>

        {error && (
          <div className="bg-[#FBE8EF] border border-[#F4C7D7] text-[#542B38] text-xs p-3 rounded-2xl text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div className="space-y-1">
            <label className="text-xs font-sans font-semibold text-[#542B38] block">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-3.5 text-[#B96F83]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@petitephoto.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#FFF9F5] border border-[#F4C7D7] text-xs font-sans text-[#542B38] focus:outline-none focus:ring-2 focus:ring-[#542B38]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-sans font-semibold text-[#542B38] block">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-3.5 text-[#B96F83]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#FFF9F5] border border-[#F4C7D7] text-xs font-sans text-[#542B38] focus:outline-none focus:ring-2 focus:ring-[#542B38]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-sans pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-[#542B38]/80">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-[#F4C7D7] text-[#542B38] focus:ring-[#542B38]"
              />
              <span>Remember me</span>
            </label>
            <span className="text-[#B96F83] text-[11px]">Studio Staff Access</span>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-full bg-[#542B38] hover:bg-[#3D1C27] text-[#FFF9F5] font-serif font-bold text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 pt-3"
          >
            <span>SIGN IN</span>
            <ArrowRight size={14} />
          </button>

        </form>

        <div className="text-center pt-2">
          <a
            href="/"
            className="text-xs font-sans text-[#B96F83] hover:text-[#542B38] transition-colors"
          >
            ← Back to Public Website
          </a>
        </div>

      </div>

    </div>
  );
};
