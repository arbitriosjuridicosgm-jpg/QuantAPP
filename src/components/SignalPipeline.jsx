import React, { useState } from 'react';
import { Activity, Cpu, ShieldCheck, ArrowRight, Zap, Database, BarChart3, Binary, Lock } from 'lucide-react';

export default function SignalPipeline() {
  const [activeStage, setActiveStage] = useState(1);

  const stage1Signals = [
    "Options flow sweeps", "Equities order book", "Bond yield curves", "Commodities spot/futures", "Implied Volatility (IV)", "Macroeconomic data"
  ];

  const stage2Engine = [
    "Signal processing engine", "Correlation matrix analysis", "Market-regime detection", "Explainable AI scoring", "Risk matrix & telemetry"
  ];

  const stage3Assets = [
    "Tokenized US Treasuries", "Gold-backed assets", "Private credit pools", "Tokenized equities", "Tokenized real estate"
  ];

  return (
    <section id="pipeline" className="py-20 md:py-28 bg-[#030712] relative border-t border-slate-900 overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-900/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span>CONNECT THE SIGNALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            From Institutional Signals to On-Chain Yield
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            QUANT bridges global liquidity by translating off-chain derivative flows into explainable tokenized RWA strategies.
          </p>
        </div>

        {/* 3-Stage Visual Grid Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          
          {/* Stage 1: Traditional Markets */}
          <div
            onMouseEnter={() => setActiveStage(0)}
            className={`glass-panel rounded-2xl p-6 sm:p-8 relative border transition-all duration-300 ${
              activeStage === 0 ? 'border-indigo-500/60 shadow-xl shadow-indigo-500/10 bg-slate-900/80' : 'border-slate-800/80'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <BarChart3 className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">STAGE 01</span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">Traditional Markets</h3>
            <p className="text-xs text-slate-400 mb-6">Off-chain market depth, option sweep alerts, and macro indicator feeds.</p>

            <ul className="space-y-2.5">
              {stage1Signals.map((sig, idx) => (
                <li key={idx} className="flex items-center space-x-2.5 text-xs text-slate-300 font-mono bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  <span>{sig}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stage 2: QUANT Intelligence Layer */}
          <div
            onMouseEnter={() => setActiveStage(1)}
            className={`glass-panel rounded-2xl p-6 sm:p-8 relative border transition-all duration-300 ${
              activeStage === 1 ? 'border-purple-500/60 shadow-xl shadow-purple-500/20 bg-slate-900/90 violet-glow' : 'border-slate-800/80'
            }`}
          >
            {/* Active Core Glowing Ring */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-[10px] font-mono font-bold uppercase tracking-wider text-white shadow-md">
              QUANT Core Layer
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Cpu className="w-6 h-6 animate-pulse" />
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-purple-950/60 text-purple-300 border border-purple-800">STAGE 02</span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">QUANT Intelligence</h3>
            <p className="text-xs text-slate-400 mb-6">Neural signal processing, regime detection, and deterministic risk scoring.</p>

            <ul className="space-y-2.5">
              {stage2Engine.map((eng, idx) => (
                <li key={idx} className="flex items-center space-x-2.5 text-xs text-purple-200 font-mono bg-purple-950/40 p-2.5 rounded-lg border border-purple-500/30">
                  <Activity className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="font-semibold">{eng}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stage 3: Tokenized Economy */}
          <div
            onMouseEnter={() => setActiveStage(2)}
            className={`glass-panel rounded-2xl p-6 sm:p-8 relative border transition-all duration-300 ${
              activeStage === 2 ? 'border-emerald-500/60 shadow-xl shadow-emerald-500/10 bg-slate-900/80' : 'border-slate-800/80'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Database className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">STAGE 03</span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">Tokenized Economy</h3>
            <p className="text-xs text-slate-400 mb-6">Real-World Asset allocation, yield harvest, and liquidity execution.</p>

            <ul className="space-y-2.5">
              {stage3Assets.map((asset, idx) => (
                <li key={idx} className="flex items-center space-x-2.5 text-xs text-slate-300 font-mono bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>{asset}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Feature Quote Statement Banner */}
        <div className="mt-16 glass-panel rounded-2xl p-8 text-center border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 via-purple-950/40 to-indigo-950/40 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
          <p className="text-lg sm:text-xl md:text-2xl font-bold text-slate-100 italic leading-relaxed max-w-4xl mx-auto font-sans">
            "Traditional markets generate the signals. Real-world assets bring value on-chain. <span className="violet-text-gradient not-italic font-extrabold">QUANT connects both.</span>"
          </p>
        </div>

      </div>
    </section>
  );
}
