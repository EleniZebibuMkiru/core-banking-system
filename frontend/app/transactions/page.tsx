"use client";

import React, { useState } from 'react';
import { 
  ArrowLeftRight, 
  Landmark, 
  Loader2, 
  CheckCircle2, 
  AlertCircle, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft 
} from 'lucide-react';

export default function TransactionsPage() {
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState<'Cash' | 'Transfer'>('Cash');
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleTransaction = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    const formData = new FormData(e.currentTarget);
    
    // Constructing the payload for your SQL Procedure
    const payload = {
      p_AccNum: formData.get('accountNumber'),
      p_Type: category === 'Transfer' ? 'Debit' : formData.get('type'), 
      p_Category: category,
      p_Amount: parseFloat(formData.get('amount') as string),
      p_RelatedAcc: category === 'Transfer' ? formData.get('relatedAccount') : null
    };

    try {
      const response = await fetch('http://localhost:5000/api/transactions/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', msg: data.message || 'Transaction processed successfully!' });
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus({ type: 'error', msg: data.error || 'Transaction rejected by core.' });
      }
    } catch (err) {
      setStatus({ type: 'error', msg: 'Core Banking API is unreachable.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center justify-center">
      {/* Transaction Card */}
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-10 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center gap-5 mb-10">
          <div className="p-4 bg-pink-500/10 rounded-2xl text-pink-500">
            <ArrowLeftRight size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Transaction Hub</h1>
            <p className="text-zinc-500 text-sm">Post real-time ledger entries</p>
          </div>
        </div>

        {/* Category Toggle */}
        <div className="grid grid-cols-2 bg-black p-1.5 rounded-2xl mb-10 border border-zinc-800">
          <button 
            type="button"
            onClick={() => setCategory('Cash')}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-semibold ${
              category === 'Cash' ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Wallet size={18} /> Cash
          </button>
          <button 
            type="button"
            onClick={() => setCategory('Transfer')}
            className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-semibold ${
              category === 'Transfer' ? 'bg-zinc-800 text-white shadow-xl' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <ArrowLeftRight size={18} /> Transfer
          </button>
        </div>

        <form onSubmit={handleTransaction} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Primary Account */}
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-black">Source Account</label>
              <input 
                name="accountNumber" 
                required 
                placeholder="Enter Acc Number"
                className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 focus:border-pink-500 outline-none transition-all placeholder:text-zinc-700"
              />
            </div>

            {/* Dynamic Field: Type for Cash OR Receiver for Transfer */}
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-black">
                {category === 'Cash' ? 'Operation Type' : 'Receiver Account'}
              </label>
              {category === 'Cash' ? (
                <select name="type" className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 focus:border-pink-500 outline-none appearance-none cursor-pointer">
                  <option value="Credit">Deposit (+)</option>
                  <option value="Debit">Withdrawal (-)</option>
                </select>
              ) : (
                <input 
                  name="relatedAccount" 
                  required 
                  placeholder="Target Account ID"
                  className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 focus:border-pink-500 outline-none animate-in fade-in zoom-in-95"
                />
              )}
            </div>
          </div>

          {/* Amount Section */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-black">Amount (ETB)</label>
            <div className="relative">
              <input 
                name="amount" 
                type="number" 
                step="0.01" 
                required 
                placeholder="0.00"
                className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-5 text-2xl font-mono focus:border-pink-500 outline-none transition-all text-pink-500"
              />
            </div>
          </div>

          {/* Status Feedback */}
          {status.msg && (
            <div className={`p-5 rounded-2xl flex items-center gap-4 border ${
              status.type === 'success' 
                ? 'bg-emerald-500/5 text-emerald-400 border-emerald-500/20' 
                : 'bg-red-500/5 text-red-400 border-red-500/20'
            }`}>
              {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
              <span className="text-sm font-medium">{status.msg}</span>
            </div>
          )}

          {/* Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black font-black py-5 rounded-[1.25rem] hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-[0.98]"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Authorize Ledger Entry"}
          </button>
        </form>
      </div>
    </div>
  );
}