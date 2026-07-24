import React from 'react';
import { X, ShieldCheck, Database, ExternalLink, AlertTriangle, Layers, Lock, Cpu } from 'lucide-react';

export default function RwaModal({ card, onClose }) {
  if (!card) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/80 backdrop-blur-xl animate-fadeIn">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-3xl glass-panel rounded-2xl border border-slate-700 p-6 sm:p-8 bg-[#090e1a]/95 text-slate-100 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl sm:text-2xl font-bold text-white">{card.name}</h2>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold">
                {card.ticker}
              </span>
            </div>
            <span className="text-xs font-mono text-slate-400">{card.category} • {card.issuer}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 font-sans">
          {card.description}
        </p>

        {/* Highlight Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-900 border border-indigo-500/30 mb-6 font-mono text-xs">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Est. Yield</span>
            <span className="text-lg font-bold text-emerald-400">{card.yield}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">QUANT Score</span>
            <span className="text-lg font-bold text-indigo-300">{card.quantScore} / 100</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Risk Level</span>
            <span className="text-amber-300 font-bold">{card.riskLevel}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Liquidity</span>
            <span className="text-indigo-200 font-bold">{card.liquidity}</span>
          </div>
        </div>

        {/* Detailed Grid Spec */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono mb-6">
          
          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase block">Underlying Asset</span>
            <span className="text-slate-100 font-semibold">{card.underlyingAsset}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase block">Supported Blockchains</span>
            <span className="text-slate-100 font-semibold">{card.blockchain}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase block">Maturity / Tenure</span>
            <span className="text-slate-100 font-semibold">{card.maturity}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase block">Proof of Reserves</span>
            <span className="text-emerald-300 font-semibold flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{card.proofOfReserves}</span>
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase block">Redemption Mechanism</span>
            <span className="text-indigo-300 font-semibold">{card.redemption}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase block">Smart Contract Security</span>
            <span className="text-slate-100 font-semibold">{card.smartContractRisk}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase block">On-Chain Liquidity Depth</span>
            <span className="text-indigo-200 font-semibold">{card.liquidity}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase block">Jurisdiction & Compliance</span>
            <span className="text-slate-100 font-semibold">{card.jurisdiction}</span>
          </div>

        </div>

        {/* Demo Data Disclaimer */}
        <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-300 text-xs font-mono flex items-center space-x-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Simulated Demo Data:</strong> Information presented in this prototype is simulated for product demonstration purposes.
          </span>
        </div>

      </div>
    </div>
  );
}
