import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, Sparkles, Send, Bookmark, Copy, Check, ShieldAlert, 
  TrendingUp, TrendingDown, Activity, AlertCircle, Sliders, RefreshCw, BarChart2, Star, Zap
} from 'lucide-react';
import { MARKETS, SIMULATED_RESPONSES, SUGGESTED_PROMPTS } from '../data/mockData';

export default function QuantTerminal({ 
  selectedMarketId, 
  onSelectMarket, 
  initialPrompt, 
  savedWatchlist, 
  onToggleWatchlist,
  isConnected
}) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'QUANT',
      text: 'Welcome to QUANT. Connect your wallet and ask about options flow, volatility, market positioning or tokenized real-world assets.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isInitial: true
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [watchlistOnly, setWatchlistOnly] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const activeMarket = MARKETS.find(m => m.id === selectedMarketId) || MARKETS[0];
  const activeResponse = SIMULATED_RESPONSES[selectedMarketId] || SIMULATED_RESPONSES['NVDA'];
  const chatBottomRef = useRef(null);

  // Handle external query passed from Hero spotlight input
  useEffect(() => {
    if (initialPrompt) {
      handleUserPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  // Scroll to bottom when messages update
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  const handleUserPrompt = (promptText) => {
    if (!promptText.trim() || isProcessing) return;

    const userMsg = {
      id: Date.now(),
      sender: 'USER',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsProcessing(true);

    // Simulate AI processing delay
    setTimeout(() => {
      // Find matching response key or default to current selection
      let matchKey = selectedMarketId;
      const lower = promptText.toLowerCase();
      if (lower.includes('nvda') || lower.includes('nvidia')) matchKey = 'NVDA';
      else if (lower.includes('spy') || lower.includes('options')) matchKey = 'SPY';
      else if (lower.includes('treasur') || lower.includes('ousg')) matchKey = 'OUSG';
      else if (lower.includes('gold') || lower.includes('paxg')) matchKey = 'PAXG';
      else if (lower.includes('credit') || lower.includes('maple')) matchKey = 'MAPLE';
      else if (lower.includes('btc') || lower.includes('bitcoin')) matchKey = 'BTC';

      if (matchKey !== selectedMarketId) {
        onSelectMarket(matchKey);
      }

      const responseObj = SIMULATED_RESPONSES[matchKey] || SIMULATED_RESPONSES['NVDA'];

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'QUANT',
        marketId: matchKey,
        data: responseObj,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsProcessing(false);
    }, 1200);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleUserPrompt(inputText);
  };

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredMarkets = watchlistOnly
    ? MARKETS.filter(m => savedWatchlist.includes(m.id))
    : MARKETS;

  return (
    <section id="terminal" className="py-20 bg-[#030712] relative border-t border-slate-900">
      
      {/* Glow Effects */}
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-indigo-900/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Terminal Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-3">
              <TerminalIcon className="w-3.5 h-3.5 text-purple-400" />
              <span>QUANT AI TERMINAL v2.4</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Interactive Intelligence Studio
            </h2>
          </div>

          {/* Quick status pill */}
          <div className="flex items-center space-x-3 text-xs font-mono">
            <span className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>LIVE SIGNAL FEED</span>
            </span>
            <span className="px-3 py-1.5 rounded-lg glass-panel text-slate-400 border border-slate-800">
              Latency: 14ms
            </span>
          </div>
        </div>

        {/* 3-Column Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT SIDEBAR: Asset Selector & Watchlist */}
          <div className="lg:col-span-3 glass-panel rounded-2xl p-4 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Markets & Assets</span>
              <button
                onClick={() => setWatchlistOnly(!watchlistOnly)}
                className={`flex items-center space-x-1 text-[11px] font-mono px-2 py-1 rounded border transition-all ${
                  watchlistOnly
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                }`}
              >
                <Star className={`w-3 h-3 ${watchlistOnly ? 'fill-amber-400 text-amber-400' : ''}`} />
                <span>Watchlist ({savedWatchlist.length})</span>
              </button>
            </div>

            {/* Selectable Markets List */}
            <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredMarkets.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500 font-mono">
                  No assets in watchlist yet. Click the star icon on any asset to save.
                </div>
              ) : (
                filteredMarkets.map((market) => {
                  const isSelected = market.id === selectedMarketId;
                  const isStarred = savedWatchlist.includes(market.id);

                  return (
                    <div
                      key={market.id}
                      onClick={() => onSelectMarket(market.id)}
                      className={`w-full p-3 rounded-xl flex items-center justify-between text-left cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? 'bg-gradient-to-r from-indigo-950/80 to-purple-950/80 border border-indigo-500/50 shadow-md'
                          : 'bg-slate-900/40 border border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWatchlist(market.id);
                          }}
                          className="text-slate-500 hover:text-amber-400 transition-colors"
                        >
                          <Star className={`w-3.5 h-3.5 ${isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>

                        <div>
                          <div className="flex items-center space-x-1.5">
                            <span className="text-xs font-bold font-mono text-white">{market.name}</span>
                            {market.isHot && (
                              <span className="text-[9px] font-mono px-1 rounded bg-purple-500/20 text-purple-300">HOT</span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 block truncate max-w-[120px]">{market.label}</span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                        {market.category}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            <div className="pt-2 border-t border-slate-800/80">
              <div className="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-500/20 text-[11px] text-indigo-300 flex items-start space-x-2">
                <Zap className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                <span>Select any asset to load high-frequency quantitative flow & RWA intelligence.</span>
              </div>
            </div>
          </div>

          {/* CENTER PANEL: Conversational AI Workspace */}
          <div className="lg:col-span-6 glass-panel rounded-2xl p-5 border border-slate-800 flex flex-col h-[650px] relative">
            
            {/* Header Toolbar */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></div>
                <span className="text-xs font-mono font-bold text-slate-200">QUANT AI AGENT</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Model: Q-LLM v4.2
                </span>
              </div>
              <span className="text-xs font-mono text-slate-400">Active Asset: <strong className="text-indigo-300">{activeMarket.name}</strong></span>
            </div>

            {/* Chat Messages Stream */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-2">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'USER' ? 'items-end' : 'items-start'}`}
                >
                  {/* Sender Tag */}
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase">{msg.sender}</span>
                    <span className="text-[10px] font-mono text-slate-600">{msg.timestamp}</span>
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[92%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed border ${
                      msg.sender === 'USER'
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-400/40 rounded-br-xs'
                        : 'bg-[#090e1a] text-slate-200 border-slate-800 rounded-bl-xs shadow-lg'
                    }`}
                  >
                    {msg.isInitial ? (
                      <p>{msg.text}</p>
                    ) : msg.data ? (
                      <div className="space-y-3">
                        <div className="font-bold text-sm text-indigo-300 flex items-center justify-between border-b border-slate-800 pb-2">
                          <span>{msg.data.title}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            Quant Score: {msg.data.quantScore}/100
                          </span>
                        </div>

                        <p className="whitespace-pre-line text-slate-300">{msg.data.message}</p>

                        {/* Quick Evidence Highlight */}
                        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5 mt-2">
                          <span className="text-[10px] font-mono uppercase text-indigo-400 font-bold block">Key Quantitative Evidence:</span>
                          <ul className="space-y-1 text-slate-300 text-[11px] font-mono">
                            {msg.data.evidence.slice(0, 3).map((item, idx) => (
                              <li key={idx} className="flex items-start space-x-1.5">
                                <span className="text-indigo-400 font-bold">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center space-x-2 pt-2 text-[11px] font-mono">
                          <button
                            onClick={() => onToggleWatchlist(msg.marketId || selectedMarketId)}
                            className={`flex items-center space-x-1 px-2.5 py-1 rounded border transition-all ${
                              savedWatchlist.includes(msg.marketId || selectedMarketId)
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                            }`}
                          >
                            <Bookmark className="w-3 h-3" />
                            <span>{savedWatchlist.includes(msg.marketId || selectedMarketId) ? 'Saved' : 'Save Watchlist'}</span>
                          </button>

                          <button
                            onClick={() => handleCopy(msg.id, msg.data.message)}
                            className="flex items-center space-x-1 px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-all"
                          >
                            {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p>{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Streaming loading indicator */}
              {isProcessing && (
                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-mono text-slate-400 mb-1">QUANT AI PROCESSING</span>
                  <div className="bg-[#090e1a] border border-indigo-500/40 rounded-2xl rounded-bl-xs p-4 flex items-center space-x-3 text-xs text-indigo-300 font-mono">
                    <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
                    <span>Analyzing options flow sweeps & market regime matrix...</span>
                  </div>
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* Suggested Question Chips */}
            <div className="pt-2 pb-2 border-t border-slate-800/80">
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-[10px] font-mono text-slate-500 uppercase shrink-0">Prompts:</span>
                {SUGGESTED_PROMPTS.slice(0, 3).map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleUserPrompt(prompt)}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-indigo-950/60 border border-slate-800 hover:border-indigo-500/40 text-[11px] text-slate-300 hover:text-indigo-300 shrink-0 font-mono transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleFormSubmit} className="relative pt-2">
              <div className="flex items-center space-x-2 bg-slate-900/90 border border-slate-800 rounded-xl p-2 focus-within:border-indigo-500/60 transition-all">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Ask QUANT about ${activeMarket.name} flow, volatility or RWA metrics...`}
                  className="w-full bg-transparent text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none px-2"
                />
                <button
                  type="submit"
                  disabled={isProcessing || !inputText.trim()}
                  className="p-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT PANEL: Real-time Quantitative Telemetry */}
          <div className="lg:col-span-3 glass-panel rounded-2xl p-5 border border-slate-800 space-y-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">Quantitative Telemetry</span>
              <Activity className="w-4 h-4 text-indigo-400 animate-pulse" />
            </div>

            {/* Quant Score Gauge */}
            <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-gradient-to-b from-slate-900/80 to-indigo-950/30 border border-indigo-500/20 text-center relative overflow-hidden">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1">QUANT SCORE</span>
              <div className="relative flex items-center justify-center my-2">
                {/* SVG Radial Meter */}
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle cx="48" cy="48" r="38" stroke="currentColor" strokeWidth="8" className="text-slate-800" fill="transparent" />
                  <circle 
                    cx="48" cy="48" r="38" 
                    stroke="currentColor" 
                    strokeWidth="8" 
                    strokeDasharray={2 * Math.PI * 38}
                    strokeDashoffset={(2 * Math.PI * 38) * (1 - (activeResponse.quantScore / 100))}
                    strokeLinecap="round"
                    className="text-indigo-500 transition-all duration-1000" 
                    fill="transparent" 
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-extrabold font-mono text-white">{activeResponse.quantScore}</span>
                  <span className="text-[9px] font-mono text-slate-400">/ 100</span>
                </div>
              </div>
              <span className="text-[11px] font-mono font-semibold text-indigo-300">Optimal Signal Score</span>
            </div>

            {/* Telemetry Metrics List */}
            <div className="space-y-3 font-mono text-xs">
              
              {/* Institutional Bias */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[11px]">Institutional Bias</span>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {activeResponse.bias}
                </span>
              </div>

              {/* Confidence Level */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[11px]">Confidence Level</span>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {activeResponse.confidence}
                </span>
              </div>

              {/* Market Regime */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[11px]">Market Regime</span>
                <span className="text-purple-300 text-[11px] font-bold">
                  {activeResponse.regime}
                </span>
              </div>

              {/* Risk Level */}
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[11px]">Risk Level</span>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {activeResponse.riskLevel}
                </span>
              </div>

              {/* RWA Correlation */}
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">RWA Correlation</span>
                  <span className="text-indigo-400 font-bold">Active</span>
                </div>
                <p className="text-[10px] text-slate-300 leading-tight">{activeResponse.rwaCorrelation}</p>
              </div>

            </div>

            {/* Recommended RWA Pair */}
            {activeResponse.recommendedRwa && (
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-indigo-950/60 to-purple-950/60 border border-indigo-500/30 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase text-indigo-400 font-bold">Recommended RWA Pair</span>
                  <Zap className="w-3.5 h-3.5 text-indigo-400" />
                </div>
                <h4 className="text-xs font-bold text-white">{activeResponse.recommendedRwa.name}</h4>
                <p className="text-[10px] text-slate-300 font-mono leading-relaxed">{activeResponse.recommendedRwa.reason}</p>
              </div>
            )}

          </div>

        </div>

        {/* EXPLAINABLE SIGNALS FULL BREAKDOWN CARD */}
        <div className="mt-8 glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
                <BarChart2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Explainable Signal Analysis: <span className="text-indigo-300">{activeResponse.signalName}</span></h3>
                <p className="text-xs text-slate-400 font-mono">Deterministic AI evidence log & risk breakdown</p>
              </div>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 text-indigo-300 border border-indigo-500/30 self-start sm:self-auto">
              Market: {activeMarket.name}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Supporting Evidence */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Supporting Quantitative Evidence</span>
              </h4>
              <ul className="space-y-2">
                {activeResponse.evidence.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300 font-mono bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interpretation & Risk Factors */}
            <div className="space-y-4">
              
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">Signal Interpretation</h4>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                  {activeResponse.interpretation}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                  <span>Key Risk Factors</span>
                </h4>
                <ul className="space-y-1.5">
                  {activeResponse.riskFactors.map((risk, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs text-amber-200/90 font-mono bg-amber-950/20 p-2.5 rounded-lg border border-amber-500/20">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
