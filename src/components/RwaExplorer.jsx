import React, { useState } from 'react';
import { Layers, ArrowUpRight, ShieldCheck, Zap, Database, TrendingUp, Info, Lock } from 'lucide-react';
import { RWA_CATEGORIES, RWA_CARDS } from '../data/mockData';

export default function RwaExplorer({ onSelectRwa }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCards = selectedCategory === 'All'
    ? RWA_CARDS
    : RWA_CARDS.filter(card => card.category === selectedCategory);

  return (
    <section id="rwa" className="py-20 md:py-28 bg-[#030712] relative border-t border-slate-900">
      
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>REAL-WORLD ASSET MARKET EXPLORER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Institutional Tokenized Markets
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Compare yield curves, collateralization ratios, proof-of-reserves, and QUANT intelligence scores across top tokenized RWAs.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start md:justify-center overflow-x-auto gap-2 pb-4 mb-10 scrollbar-none">
          {RWA_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium shrink-0 transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/40'
                  : 'glass-panel text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* RWA Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map((card) => (
            <div
              key={card.id}
              onClick={() => onSelectRwa(card)}
              className="glass-panel glass-panel-hover rounded-2xl p-6 border border-slate-800/90 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
            >
              {/* Subtle top border glow line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-slate-900 text-indigo-300 border border-indigo-500/30">
                    {card.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400 flex items-center space-x-1">
                    <span>Quant Score:</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30">{card.quantScore}</span>
                  </span>
                </div>

                {/* Name & Ticker */}
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {card.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">{card.ticker} • {card.underlyingAsset}</span>
                </div>

                {/* Main Yield Metric */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900/90 to-indigo-950/40 border border-slate-800/80 mb-6 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Estimated Yield</span>
                    <span className="text-2xl font-extrabold font-mono text-emerald-400">{card.yield}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Market Bias</span>
                    <span className="text-xs font-mono font-bold text-indigo-300">{card.marketBias}</span>
                  </div>
                </div>

                {/* Sub Metrics */}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-6">
                  <div className="p-2 rounded bg-slate-900/60 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Risk Profile</span>
                    <span className="text-amber-300 font-semibold">{card.riskLevel}</span>
                  </div>
                  <div className="p-2 rounded bg-slate-900/60 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Liquidity</span>
                    <span className="text-indigo-300 font-semibold">{card.liquidity}</span>
                  </div>
                </div>
              </div>

              {/* Action Link Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-indigo-400 group-hover:text-indigo-300">
                <span>Inspect Institutional Spec</span>
                <span className="text-[11px] underline">View Details &rarr;</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
