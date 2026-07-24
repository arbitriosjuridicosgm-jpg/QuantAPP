import React from 'react';
import { Cpu, ShieldAlert, ArrowUpRight, Github, Twitter, Disc as Discord } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#02050c] border-t border-slate-900 pt-16 pb-12 text-slate-400 font-mono text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Upper Row: Brand & Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 p-[1px]">
                <div className="w-full h-full bg-[#070b14] rounded-[7px] flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-indigo-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white font-sans">QUANT</span>
            </div>

            <p className="text-slate-400 text-xs font-sans max-w-sm leading-relaxed">
              Intelligence for the tokenized economy. Connecting traditional options analytics, institutional positioning, and real-world asset data.
            </p>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-3 space-y-3 font-sans">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#pipeline" className="hover:text-indigo-400 transition-colors">Intelligence Layer</a></li>
              <li><a href="#rwa" className="hover:text-indigo-400 transition-colors">RWA Markets Explorer</a></li>
              <li><a href="#terminal" className="hover:text-indigo-400 transition-colors">Options Flow Terminal</a></li>
              <li><a href="#flow-engine" className="hover:text-indigo-400 transition-colors">Technology Engine</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-4 space-y-3 font-sans">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">Legal & Community</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: QUANT respects user privacy. No personal identity data is stored."); }} className="hover:text-indigo-400 transition-colors">Privacy & Terms</a></li>
              <li><a href="#risk" onClick={(e) => { e.preventDefault(); alert("Risk Disclosure: Trading options and interacting with Web3 tokenized assets carries market risk."); }} className="hover:text-indigo-400 transition-colors">Risk Disclosure</a></li>
              <li className="flex items-center space-x-3 pt-2">
                <a href="https://x.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-indigo-950 text-slate-300 hover:text-indigo-300 border border-slate-800 transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://discord.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-indigo-950 text-slate-300 hover:text-indigo-300 border border-slate-800 transition-all">
                  <Discord className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Explicit Mandatory Footer Disclaimer */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] leading-relaxed text-slate-400 flex items-start space-x-3">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-300">QUANT Legal Disclaimer:</strong> QUANT is an experimental market-intelligence interface. Information presented in this prototype is simulated and should not be considered financial advice. QUANT does not guarantee returns, provide automatic financial advice or take custody of user assets.
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500">
          <span>&copy; {new Date().getFullYear()} QUANT Intelligence Layer. All rights reserved.</span>
          <span className="mt-2 sm:mt-0">Built for Tokenized Financial Markets</span>
        </div>

      </div>
    </footer>
  );
}
