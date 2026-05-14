"use client";

import React, { useEffect, useState } from 'react';
import { 
  Users, 
  ArrowUpRight, 
  ArrowDownLeft, 
  TrendingUp, 
  Wallet, 
  ArrowRightLeft, 
  Trophy,
  Loader2
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function BankDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/bank/stats');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Dashboard Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center text-zinc-500 gap-3">
      <Loader2 className="animate-spin" /> Synchronizing Core Ledger...
    </div>
  );

  // Data for the Transaction Split Chart
  const chartData = [
    { name: 'Cash', value: Number(data?.transactionActivity?.CashTxns || 0) },
    { name: 'Transfer', value: Number(data?.transactionActivity?.TransferTxns || 0) },
  ];
  const COLORS = ['#ec4899', '#8b5cf6']; // Pink and Violet

  return (
    <div className="min-h-screen bg-black text-white p-6 lg:p-10 space-y-8">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter italic uppercase">Analytics / Terminal</h1>
          <p className="text-zinc-500 font-medium">Real-time system health and liquidity monitoring</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-xs font-bold text-zinc-600 uppercase tracking-widest">System Status</p>
          <p className="text-emerald-500 font-mono text-sm flex items-center justify-end gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> OPERATIONAL
          </p>
        </div>
      </div>

      {/* Row 1: KPI Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard 
            title="Weekly Growth" 
            value={`+${data?.clientGrowth?.NewClientsWeek || 0}`} 
            sub="New clients this week"
            icon={<Users className="text-pink-500" />} 
        />
        <KPICard 
            title="Monthly Growth" 
            value={`+${data?.clientGrowth?.NewClientsMonth || 0}`} 
            sub="Total for current month"
            icon={<TrendingUp className="text-blue-500" />} 
        />
        <KPICard 
            title="Cash Activity" 
            value={data?.transactionActivity?.CashTxns || 0} 
            sub="Deposits & Withdrawals"
            icon={<Wallet className="text-emerald-500" />} 
        />
        <KPICard 
            title="P2P Transfers" 
            value={data?.transactionActivity?.TransferTxns || 0} 
            sub="Internal account movements"
            icon={<ArrowRightLeft className="text-violet-500" />} 
        />
      </div>

      {/* Row 2: Charts and Top Movements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Transaction Split Chart */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2rem] p-8 flex flex-col items-center justify-center">
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Volume Distribution</h3>
            <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={chartData} innerRadius={60} outerRadius={80} paddingAngle={10} dataKey="value">
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px' }} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="flex gap-6 mt-4">
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                    <div className="w-3 h-3 rounded-full bg-pink-500" /> CASH
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                    <div className="w-3 h-3 rounded-full bg-violet-500" /> TRANSFER
                </div>
            </div>
        </div>

        {/* High Value Ledger */}
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-[2rem] p-8">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Highest Volume Txns</h3>
                <ArrowUpRight className="text-zinc-700" />
            </div>
            <div className="space-y-3">
                {data?.topTransactions?.map((txn: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-zinc-800/50">
                        <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-lg ${txn.TransactionType === 'Credit' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                {txn.TransactionType === 'Credit' ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                            </div>
                            <div>
                                <p className="font-mono text-sm">{txn.AccountNumber}</p>
                                <p className="text-[10px] text-zinc-600 font-bold uppercase">{txn.Category}</p>
                            </div>
                        </div>
                        <p className="font-mono font-bold text-white text-lg">
                            {Number(txn.Amount).toLocaleString()} <span className="text-[10px] text-zinc-500">ETB</span>
                        </p>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Row 3: Rich List (Top Accounts) */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2rem] p-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-2">
            <Trophy size={16} className="text-amber-500" /> Top Liquidity Holders
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {data?.highValueAccounts?.map((acc: any, i: number) => (
                <div key={i} className="bg-black/40 border border-zinc-800 p-5 rounded-2xl">
                    <p className="text-[10px] font-black text-zinc-600 mb-2">RANK #{i+1}</p>
                    <p className="font-mono text-xs mb-1">{acc.AccountNumber}</p>
                    <p className="text-xl font-black text-emerald-500 font-mono">
                        {Number(acc.Balance).toLocaleString()}
                    </p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, sub, icon }: any) {
  return (
    <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-[1.5rem] relative overflow-hidden group hover:border-zinc-700 transition-all">
      <div className="absolute -right-2 -top-2 opacity-5 group-hover:opacity-10 transition-opacity">
        {React.cloneElement(icon, { size: 80 })}
      </div>
      <div className="p-2 bg-black rounded-lg border border-zinc-800 w-fit mb-4">
        {icon}
      </div>
      <h4 className="text-3xl font-black tracking-tighter">{value}</h4>
      <p className="text-[10px] uppercase font-black text-zinc-500 tracking-widest">{title}</p>
      <p className="text-[10px] text-zinc-600 font-medium mt-1 uppercase">{sub}</p>
    </div>
  );
}