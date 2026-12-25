import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { ArrowRight, Navigation } from 'lucide-react';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isRegister) {
        const userData = await register(fullName, email, password);
        success('Customer account registered successfully! Welcome to EquipFlow.');
        navigate('/customer/portal');
      } else {
        const userData = await login(email, password);
        success(`Welcome back, ${userData.fullName}!`);
        if (userData.role === 'ADMIN') {
          navigate('/admin/dashboard');
        } else {
          navigate('/customer/portal');
        }
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Authentication failed. Please verify credentials.';
      error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-blue-500/30">
            EF
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">EquipFlow</h2>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-blue-400">Enterprise Operations</p>
          </div>
        </div>
        <p className="text-center text-xs text-slate-400 mt-2">
          Equipment Rental, Certified Dispatch &amp; Live Tracking Platform
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
        <div className="bg-white py-8 px-6 shadow-2xl rounded-2xl sm:px-10 border border-slate-100">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {isRegister && (
              <Input
                label="Full Name / Company Name"
                placeholder="Apex Heavy Industries Ltd"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            )}

            <Input
              label="Email Address"
              type="email"
              placeholder="user@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="w-full mt-2"
              icon={ArrowRight}
            >
              {isRegister ? 'Register as Customer' : 'Sign In to EquipFlow'}
            </Button>
          </form>

          {/* Toggle between Login and Registration */}
          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
            >
              {isRegister
                ? 'Already have an account? Sign In here'
                : "Need customer rental access? Register as Customer"}
            </button>
          </div>

          {/* Public Tracking Shortcut */}
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => navigate('/track')}
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 text-blue-500" />
              <span>Have a tracking code? Lookup deployment status &rarr;</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
