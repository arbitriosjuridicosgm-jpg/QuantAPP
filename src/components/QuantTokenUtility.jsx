import React from 'react';
import { Coins, Check, Zap, Shield, Key, Sparkles, Award } from 'lucide-react';
import { ACCESS_TIERS } from '../data/mockData';

export default function QuantTokenUtility({ onOpenWallet }) {
  return (
    <section id="utility" className="py-20 md:py-28 bg-[#030712] relative border-t border-slate-900">
      
      {/* Glow gradient */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[300px] bg-indigo-900/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
            <Coins className="w-3.5 h-3.5 text-indigo-400" />
            <span>$QUANT TOKENOMICS & UTILITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Empowering Quantitative Intelligence
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Holding $QUANT unlocks tier-one options telemetry, persistent AI conversation memory, RWA yield arbitrage, and institutional API access.
          </p>
        </div>

        {/* 3 Tier Access Level Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
          {ACCESS_TIERS.map((tier, idx) => (
            <div
              key={idx}
              className={`glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between border transition-all duration-300 relative ${
                tier.isPopular
                  ? 'border-indigo-500/60 bg-gradient-to-b from-indigo-950/40 via-purple-950/20 to-slate-950 shadow-2xl violet-glow scale-[1.02]'
                  : 'border-slate-800/90 bg-slate-900/40'
              }`}
            >
              {tier.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-[10px] font-mono font-bold uppercase tracking-wider text-white shadow-md">
                  {tier.badge}
                </span>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                  {!tier.isPopular && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="mb-6">
                  <span className="text-2xl font-extrabold font-mono text-indigo-300">{tier.price}</span>
                  <span className="text-xs text-slate-400 block font-mono">Holding Requirement</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-2.5 text-xs text-slate-300 font-mono">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onOpenWallet}
                className={`w-full py-3 rounded-xl text-xs font-mono font-bold transition-all ${
                  tier.isPopular
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25'
                    : 'glass-panel text-slate-200 hover:text-white border border-slate-700 hover:border-indigo-500/40'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Core Utility Grid */}
        <div className="glass-panel rounded-3xl p-8 border border-slate-800 bg-[#070b14]/80">
          <h3 className="text-xl font-bold text-white mb-6 text-center">Comprehensive $QUANT Token Ecosystem</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-xs font-mono">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <Key className="w-5 h-5 text-indigo-400" />
              <h4 className="font-bold text-white text-sm">Advanced Analytics</h4>
              <p className="text-slate-400">Unlock 1-second interval options sweep feeds and gamma pinning alerts.</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h4 className="font-bold text-white text-sm">Saved AI Memory</h4>
              <p className="text-slate-400">Store infinite custom quantitative prompts and market Watchlists.</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <Shield className="w-5 h-5 text-emerald-400" />
              <h4 className="font-bold text-white text-sm">Governance Voting</h4>
              <p className="text-slate-400">Vote on new RWA issuer integrations and oracle price feed providers.</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h4 className="font-bold text-white text-sm">Data Rewards & APIs</h4>
              <p className="text-slate-400">Earn $QUANT rewards by staking telemetry data or consuming API credits.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
