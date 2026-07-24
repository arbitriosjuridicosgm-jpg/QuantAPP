import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, Shield, Layers, TrendingUp, Cpu } from 'lucide-react';
import { SUGGESTED_PROMPTS } from '../data/mockData';

export default function Hero({ onPromptSubmit }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onPromptSubmit(inputValue);
      setInputValue('');
    }
  };

  const handlePromptClick = (prompt) => {
    onPromptSubmit(prompt);
  };

  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-[#030712]">
      
      {/* Background Ambient Glow Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-900/20 via-purple-900/20 to-violet-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[90px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Content Layout with 3D Flanking visuals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Flanking Object: Traditional Markets */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center space-y-3">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur-md opacity-40 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative w-36 h-36 rounded-full overflow-hidden border border-indigo-500/30 glass-panel p-2 animate-float">
                <img
                  src="/assets/liquid_metal_tradfi.jpg"
                  alt="Traditional Markets Flow"
                  className="w-full h-full object-cover rounded-full filter contrast-115 shadow-2xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="w-full h-full rounded-full bg-gradient-to-br from-indigo-900 to-slate-900 flex items-center justify-center text-indigo-400 font-bold text-xs p-2 text-center">TRADITIONAL MARKETS</div>';
                  }}
                />
              </div>
            </div>
            <div className="text-center">
              <span className="text-[11px] font-mono uppercase text-indigo-300 font-semibold tracking-wider block">Traditional Markets</span>
              <span className="text-[10px] text-slate-400">Options Flow & Macro</span>
            </div>
          </div>

          {/* Center Column: Main Headline, Subtext, Buttons & Spotlight */}
          <div className="lg:col-span-8 text-center space-y-8">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-indigo-300 text-xs font-mono tracking-widest uppercase shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" style={{ animationDuration: '8s' }} />
              <span>INTELLIGENCE FOR TOKENIZED MARKETS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight hero-text-gradient max-w-4xl mx-auto leading-[1.1]">
              Understand institutional flow <br className="hidden sm:inline" />
              <span className="violet-text-gradient">before capital moves on-chain</span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-normal leading-relaxed">
              QUANT transforms options flow, volatility, liquidity, macro signals and real-world asset data into actionable and explainable market intelligence.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href="#terminal"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold tracking-wide bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2 group"
              >
                <span>Talk to QUANT</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#rwa"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold text-slate-200 glass-panel hover:bg-slate-800/80 border border-slate-700/80 hover:border-indigo-500/40 transition-all flex items-center justify-center space-x-2"
              >
                <Layers className="w-4 h-4 text-purple-400" />
                <span>Explore RWA Markets</span>
              </a>
            </div>

            {/* macOS Spotlight-Inspired Input Bar */}
            <div className="pt-6 max-w-3xl mx-auto">
              <form onSubmit={handleSubmit} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-indigo-500/30 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition duration-500"></div>
                <div className="relative glass-panel rounded-2xl p-2.5 flex items-center space-x-3 border border-slate-700/90 shadow-2xl bg-[#090d18]/90">
                  <div className="pl-3 text-indigo-400">
                    <Search className="w-5 h-5 animate-pulse" />
                  </div>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask QUANT about markets, options flow or RWA opportunities..."
                    className="w-full bg-transparent text-slate-100 placeholder-slate-400 text-sm md:text-base focus:outline-none py-2"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs md:text-sm flex items-center space-x-1.5 transition-all shadow-md shrink-0"
                  >
                    <span>Analyze</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>

              {/* Suggested Prompts */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
                <span className="text-slate-500 uppercase text-[10px] tracking-wider mr-1">Suggested:</span>
                {SUGGESTED_PROMPTS.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePromptClick(prompt)}
                    className="px-3 py-1 rounded-lg glass-panel text-slate-300 hover:text-indigo-300 hover:border-indigo-500/50 hover:bg-indigo-950/40 transition-all text-left text-[11px]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Flanking Object: Tokenized Economy */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center space-y-3">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full blur-md opacity-40 group-hover:opacity-75 transition duration-500"></div>
              <div className="relative w-36 h-36 rounded-full overflow-hidden border border-purple-500/30 glass-panel p-2 animate-float-slow">
                <img
                  src="/assets/liquid_metal_rwa.jpg"
                  alt="Tokenized RWA Layer"
                  className="w-full h-full object-cover rounded-full filter contrast-115 shadow-2xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="w-full h-full rounded-full bg-gradient-to-br from-purple-900 to-slate-900 flex items-center justify-center text-purple-400 font-bold text-xs p-2 text-center">TOKENIZED ECONOMY</div>';
                  }}
                />
              </div>
            </div>
            <div className="text-center">
              <span className="text-[11px] font-mono uppercase text-purple-300 font-semibold tracking-wider block">Tokenized Economy</span>
              <span className="text-[10px] text-slate-400">RWAs & Treasury Yields</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
