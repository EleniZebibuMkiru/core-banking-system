"use client";

import React, { useState } from 'react';
import { Landmark, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
export default function AccountProvisioning() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleProvision = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    const formData = new FormData(e.currentTarget);
    const payload = {
      p_ClientId: parseInt(formData.get('clientId') as string),
      p_ProductId: parseInt(formData.get('productId') as string),
      p_BranchId: formData.get('branchId'),
      p_InitialDeposit: parseFloat(formData.get('initialDeposit') as string)
    };

    try {
      const response = await fetch('http://localhost:5000/api/accounts/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', msg: data.message });
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus({ type: 'error', msg: data.error || 'Provisioning failed.' });
      }
    } catch (err) {
      setStatus({ type: 'error', msg: 'Server connection failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-pink-500/10 rounded-xl"><Landmark className="text-pink-500" size={24} /></div>
          <div>
            <h1 className="text-xl font-bold text-white">Create Account</h1>
            <p className="text-zinc-500 text-xs">System-generated account provisioning</p>
          </div>
        </div>

        <form onSubmit={handleProvision} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">Client ID</label>
            <input name="clientId" type="number" required className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-pink-500 outline-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">Product</label>
              <select name="productId" required className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white outline-none cursor-pointer">
                <option value="1">Savings (ID: 1)</option>
                <option value="2">Loan (ID: 2)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">Branch</label>
              <select name="branchId" required className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white outline-none cursor-pointer">
                <option value="01">Addis (01)</option>
                <option value="02">Bole (02)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">Initial Deposit (ETB)</label>
            <input name="initialDeposit" type="number" step="0.01" required className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:border-pink-500 outline-none" />
          </div>

          {status.msg && (
            <div className={`p-4 rounded-lg flex items-center gap-3 text-sm ${status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
              {status.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              {status.msg}
            </div>
          )}

          <button type="submit" disabled={loading} className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50">
            {loading ? <Loader2 className="animate-spin" /> : "Authorize Provisioning"}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>
      </div>
    </div>
  );
}



