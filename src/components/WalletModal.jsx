import React, { useState } from 'react';
import { X, ShieldCheck, Wallet, Check, AlertCircle, ArrowRight } from 'lucide-react';

export default function WalletModal({ isOpen, onClose, onConnectSuccess, isConnected, walletAddress, onDisconnect }) {
  const [connectingProvider, setConnectingProvider] = useState(null);

  if (!isOpen) return null;

  const providers = [
    { name: 'MetaMask', icon: '🦊', desc: 'Connect using web3 browser extension' },
    { name: 'WalletConnect', icon: '🔗', desc: 'Scan with Mobile Wallet or QR' },
    { name: 'Coinbase Wallet', icon: '🔵', desc: 'Connect with Coinbase App or Extension' },
    { name: 'Demo Wallet', icon: '⚡', desc: 'Instant demo connection for preview' }
  ];

  const handleProviderClick = (providerName) => {
    setConnectingProvider(providerName);
    setTimeout(() => {
      onConnectSuccess('0x71C8...39A2');
      setConnectingProvider(null);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/80 backdrop-blur-xl animate-fadeIn">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md glass-panel rounded-2xl border border-slate-700 p-6 bg-[#090e1a]/95 text-slate-100 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Connect Wallet</h2>
            <span className="text-xs font-mono text-slate-400">Web3 Authentication & Intelligence Access</span>
          </div>
        </div>

        {/* Currently Connected View */}
        {isConnected ? (
          <div className="space-y-4 py-2">
            <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-indigo-300">
                <span>Status: Connected</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              </div>
              <div className="text-sm font-mono font-bold text-white">{walletAddress}</div>
              <div className="text-[11px] font-mono text-slate-400">Access Level: Quant Pro Tier 1</div>
            </div>

            <button
              onClick={() => { onDisconnect(); onClose(); }}
              className="w-full py-3 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 text-xs font-mono font-bold transition-all"
            >
              Disconnect Wallet
            </button>
          </div>
        ) : (
          /* Provider Selector View */
          <div className="space-y-3 py-2">
            
            {providers.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleProviderClick(p.name)}
                disabled={connectingProvider !== null}
                className="w-full p-3.5 rounded-xl glass-panel hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/50 flex items-center justify-between transition-all group text-left"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{p.icon}</span>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {p.name}
                    </h3>
                    <span className="text-[10px] text-slate-400">{p.desc}</span>
                  </div>
                </div>

                {connectingProvider === p.name ? (
                  <span className="text-xs font-mono text-indigo-400 animate-pulse">Connecting...</span>
                ) : (
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                )}
              </button>
            ))}

            {/* Disclosure Notice */}
            <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-sans flex items-start space-x-2">
              <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>
                Your wallet unlocks personalized intelligence, watchlists and access tiers. <strong>QUANT never takes custody of your assets.</strong>
              </span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
