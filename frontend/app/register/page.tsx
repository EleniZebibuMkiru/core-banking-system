"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlus, Mail, Lock, Shield } from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ email: '', password: '', roleId: '2' });
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    // Logic: Call your sp_RegisterSystemUser procedure via API here
    console.log("Registering:", formData);
    alert("Registration Successful! Redirecting to Login...");
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-pink-600 rounded-xl"><UserPlus className="text-white" /></div>
        </div>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Onboard Staff Member</h2>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-zinc-500" size={18} />
              <input 
                type="email" required
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 text-white focus:border-pink-500 outline-none"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">System Role</label>
            <div className="relative">
              <Shield className="absolute left-3 top-3 text-zinc-500" size={18} />
              <select 
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 text-white appearance-none outline-none"
                onChange={(e) => setFormData({...formData, roleId: e.target.value})}
              >
                <option value="1">Admin</option>
                <option value="3">Manager</option>
                <option value="2">Teller</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 text-sm">Access Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-zinc-500" size={18} />
              <input 
                type="password" required
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 text-white focus:border-pink-500 outline-none"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <button className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded-xl transition-all mt-4">
            Complete Registration
          </button>
        </form>
      </div>
    </div>
  );
}