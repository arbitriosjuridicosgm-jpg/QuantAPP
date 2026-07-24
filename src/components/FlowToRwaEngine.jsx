import React, { useState } from 'react';
import { ArrowRight, Cpu, Activity, Database, CheckCircle2, RefreshCw, Zap } from 'lucide-react';

export default function FlowToRwaEngine() {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);

  const scenarios = [
    {
      id: 'gold-call',
      title: 'Gold Call Premium Surge',
      signal: {
        market: 'Gold Options & Macro',
        metric: 'Call Premium +174%',
        detail: 'Institutional call volume surging near $2,450 strikes.',
        badge: 'Options Anomaly'
      },
      analysis: {
        positioning: 'Bullish Institutional Positioning',
        regime: 'Moderate Implied Volatility',
        macro: 'Positive Macro Debasement Correlation'
      },
      interpretation: {
        asset: 'Tokenized Gold (PAXG)',
        score: '82 / 100',
        risk: 'Moderate Risk',
        liquidity: 'High Liquidity Depth',
        action: 'Rotate excess idle capital into physical gold RWAs to capture upside momentum while hedging sovereign risk.'
      }
    },
    {
      id: 'treasury-yield',
      title: 'Yield Curve Inversion & Vol Compression',
      signal: {
        market: 'US 10Y/2Y Yield Curve',
        metric: 'VIX Drop to 12.2',
        detail: 'Deep dealer long gamma suppresses daily volatility.',
        badge: 'Vol Compression'
      },
      analysis: {
        positioning: 'Defensive Institutional Alignment',
        regime: 'Range-Bound Equity Volatility',
        macro: 'Fed Rate Pause Signals High Cash Yield'
      },
      interpretation: {
        asset: 'Tokenized Treasuries (OUSG)',
        score: '92 / 100',
        risk: 'Low Risk',
        liquidity: 'Deep Liquidity',
        action: 'Harvest 5.15% APY in risk-free US Treasury RWAs while equities remain pinned in dealer gamma bands.'
      }
    },
    {
      id: 'tech-call-sweep',
      title: 'NVDA OTM Call Sweeps',
      signal: {
        market: 'NVDA Options Market',
        metric: '$42.5M Net Sweep Premium',
        detail: '78% ask-side execution across OTM calls.',
        badge: 'Institutional Sweep'
      },
      analysis: {
        positioning: 'Aggressive Upside Gamma Positioning',
        regime: 'Risk-On AI Sector Expansion',
        macro: 'Compute Demand On-Chain Correlation'
      },
      interpretation: {
        asset: 'Private Credit Pools (Maple)',
        score: '80 / 100',
        risk: 'Moderate Risk',
        liquidity: 'Medium Liquidity',
        action: 'Pair tech equity upside with 9.4% APY over-collateralized private credit yields to balance high-beta risk.'
      }
    }
  ];

  const current = scenarios[activeScenarioIdx];

  return (
    <section id="flow-engine" className="py-20 md:py-28 bg-[#030712] relative border-t border-slate-900">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
            <span>FLOW-TO-RWA ENGINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            From institutional flow to tokenized opportunity
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            See how QUANT dynamically maps complex off-chain options flow signals into automated, yield-bearing RWA portfolio recommendations.
          </p>
        </div>

        {/* Interactive Scenario Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {scenarios.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => setActiveScenarioIdx(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-medium transition-all ${
                activeScenarioIdx === idx
                  ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/40'
                  : 'glass-panel text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              Scenario {idx + 1}: {sc.title}
            </button>
          ))}
        </div>

        {/* Dynamic 3-Step Transformation Pipeline Card */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 bg-[#070b14]/90 shadow-2xl relative overflow-hidden">
          
          {/* Animated Connecting Beam */}
          <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-[2px] bg-gradient-to-r from-blue-500/40 via-purple-500/80 to-emerald-500/40 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            
            {/* Step 1: Options Signal */}
            <div className="glass-panel rounded-2xl p-6 border border-blue-500/30 bg-slate-900/90 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  Step 01 • Off-Chain Signal
                </span>
                <Activity className="w-4 h-4 text-blue-400 animate-pulse" />
              </div>

              <h3 className="text-lg font-bold text-white">{current.signal.market}</h3>
              
              <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-500/20 font-mono">
                <span className="text-xs text-blue-300 font-bold block">{current.signal.metric}</span>
                <span className="text-[11px] text-slate-300">{current.signal.detail}</span>
              </div>
            </div>

            {/* Step 2: QUANT Analysis */}
            <div className="glass-panel rounded-2xl p-6 border border-purple-500/40 bg-purple-950/40 space-y-4 violet-glow">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
                  Step 02 • QUANT AI Processing
                </span>
                <Cpu className="w-4 h-4 text-purple-400 animate-spin" style={{ animationDuration: '6s' }} />
              </div>

              <h3 className="text-lg font-bold text-white">Neural Analysis</h3>

              <ul className="space-y-2 text-xs font-mono text-purple-200">
                <li className="p-2 rounded bg-purple-950/60 border border-purple-500/20 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  <span>{current.analysis.positioning}</span>
                </li>
                <li className="p-2 rounded bg-purple-950/60 border border-purple-500/20 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  <span>{current.analysis.regime}</span>
                </li>
                <li className="p-2 rounded bg-purple-950/60 border border-purple-500/20 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  <span>{current.analysis.macro}</span>
                </li>
              </ul>
            </div>

            {/* Step 3: RWA Interpretation */}
            <div className="glass-panel rounded-2xl p-6 border border-emerald-500/30 bg-slate-900/90 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Step 03 • RWA Execution
                </span>
                <Database className="w-4 h-4 text-emerald-400" />
              </div>

              <h3 className="text-lg font-bold text-white">{current.interpretation.asset}</h3>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2 rounded bg-emerald-950/30 border border-emerald-500/20">
                  <span className="text-[10px] text-slate-400 block">Quant Score</span>
                  <span className="text-emerald-400 font-bold">{current.interpretation.score}</span>
                </div>
                <div className="p-2 rounded bg-slate-900 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Risk Profile</span>
                  <span className="text-amber-300 font-bold">{current.interpretation.risk}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed pt-1">
                {current.interpretation.action}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
