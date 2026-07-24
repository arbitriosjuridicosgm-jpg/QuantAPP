import React, { useState } from 'react';
import { Cpu, Wallet, ChevronRight, Menu, X, ShieldCheck, Activity, Terminal } from 'lucide-react';

export default function Navbar({ isConnected, walletAddress, onConnectWalletClick, onOpenTerminalClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-slate-800/80 bg-[#030712]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-violet-800 p-[1px] shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-[#070b14] rounded-[11px] flex items-center justify-center">
                <Cpu className="w-5 h-5 text-indigo-400 animate-pulse-glow" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-2xl tracking-wider text-white font-sans">QUANT</span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">AI</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider">QUANTITATIVE INTELLIGENCE</span>
            </div>
          </div>

          {/* Nav Links - Desktop */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#pipeline" className="hover:text-indigo-400 transition-colors">Intelligence</a>
            <a href="#rwa" className="hover:text-indigo-400 transition-colors">RWA Markets</a>
            <a href="#terminal" className="hover:text-indigo-400 transition-colors">Options Flow</a>
            <a href="#flow-engine" className="hover:text-indigo-400 transition-colors">Technology</a>
            <a href="#utility" className="hover:text-indigo-400 transition-colors flex items-center space-x-1">
              <span>$QUANT</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">$14.82</span>
            </a>
          </div>

          {/* Action Controls */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onOpenTerminalClick}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono font-medium text-slate-300 bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/80 transition-all shadow-inner"
            >
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              <span>Open Terminal</span>
            </button>

            <button
              onClick={onConnectWalletClick}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${
                isConnected
                  ? 'bg-indigo-950/60 border border-indigo-500/40 text-indigo-200 hover:bg-indigo-900/60'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25'
              }`}
            >
              <Wallet className="w-4 h-4" />
              {isConnected ? (
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="font-mono">{walletAddress}</span>
                </div>
              ) : (
                <span>Connect Wallet</span>
              )}
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070b14]/95 border-b border-slate-800 backdrop-blur-2xl px-4 pt-4 pb-6 space-y-4">
          <a
            href="#pipeline"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-200 font-medium hover:text-indigo-400"
          >
            Intelligence
          </a>
          <a
            href="#rwa"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-200 font-medium hover:text-indigo-400"
          >
            RWA Markets
          </a>
          <a
            href="#terminal"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-200 font-medium hover:text-indigo-400"
          >
            Options Flow
          </a>
          <a
            href="#flow-engine"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-200 font-medium hover:text-indigo-400"
          >
            Technology
          </a>
          <a
            href="#utility"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-slate-200 font-medium hover:text-indigo-400"
          >
            $QUANT Token
          </a>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenTerminalClick(); }}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl text-xs font-mono font-medium text-slate-200 bg-slate-900 border border-slate-800"
            >
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span>Open QUANT Terminal</span>
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onConnectWalletClick(); }}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
            >
              <Wallet className="w-4 h-4" />
              <span>{isConnected ? walletAddress : 'Connect Wallet'}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
