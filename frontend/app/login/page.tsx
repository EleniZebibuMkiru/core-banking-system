"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, Mail, AlertCircle, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // 1. Point to your Express Backend (Ensure it's running on Port 5000)
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // 2. Extract verified columns from your fixed sp_ValidateUser procedure
        const { roleId, username, id } = result.user;
        // 3. Save session data for global use
        localStorage.setItem('userRole', roleId.toString());
        localStorage.setItem('userName', username);
        localStorage.setItem('userId', id.toString());

        // 4. Dynamic Routing based on RoleId
        switch (roleId) {
          case 1: // Admin
            router.push('/admin/dashboard');
            break;
          case 2: // Manager
            router.push('/manager/portal');
            break;
          case 3: // Teller
            router.push('/teller/operations');
            break;
          case 4: // Accountant
            router.push('/accountant/dashboard');
            break;
          default:
            router.push('/dashboard'); 
        }
      } else {
        // Displays "Invalid email or password" from the backend
        setError(result.message || "Invalid credentials. Please verify your email and password.");
      }
    } catch (err) {
      setError("Network error: Could not reach the banking server. Check if the backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-white font-sans">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
            <div className="inline-flex p-3 bg-pink-600/10 rounded-2xl mb-4 border border-pink-600/20">
                <ShieldCheck className="text-pink-600" size={32} />
            </div>
            <h1 className="text-3xl font-bold mb-2 tracking-tight">Workstation Login</h1>
            <p className="text-zinc-500 text-sm">Core Banking System — Addis Ababa Branch</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 bg-zinc-900 border border-zinc-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-pink-600/10 blur-[80px]" />
          
          {error && (
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl text-xs animate-in fade-in zoom-in duration-200">
                <AlertCircle size={16} />
                <span className="flex-1 font-medium">{error}</span>
            </div>
          )}

          <div className="space-y-1 relative">
            <label className="text-[10px] font-black text-zinc-500 ml-1 uppercase tracking-widest">Work Email</label>
            <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-zinc-600" size={18} />
                <input 
                    type="email" 
                    placeholder="admin@banking.com" 
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-zinc-700 focus:border-pink-600 focus:ring-1 focus:ring-pink-600 outline-none transition-all"
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
          </div>

          <div className="space-y-1 relative">
            <label className="text-[10px] font-black text-zinc-500 ml-1 uppercase tracking-widest">Security Password</label>
            <div className="relative">
                <Lock className="absolute left-4 top-3.5 text-zinc-600" size={18} />
                <input 
                    type="password" 
                    placeholder="••••••••" 
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-zinc-700 focus:border-pink-600 focus:ring-1 focus:ring-pink-600 outline-none transition-all"
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
          </div>

          <button 
            disabled={isLoading}
            className="w-full bg-pink-600 py-4 rounded-xl font-bold text-white hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-pink-900/20 mt-2 flex justify-center items-center gap-2 active:scale-[0.98]"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Authenticating...
              </>
            ) : "Secure Login"}
          </button>
        </form>

        <p className="text-center text-zinc-600 text-[10px] mt-8 uppercase tracking-widest font-medium">
            Authorized Personnel Only • All actions are logged
        </p>
      </div>
    </div>
  );
}