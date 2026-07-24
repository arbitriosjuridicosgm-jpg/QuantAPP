import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SignalPipeline from './components/SignalPipeline';
import QuantTerminal from './components/QuantTerminal';
import RwaExplorer from './components/RwaExplorer';
import RwaModal from './components/RwaModal';
import FlowToRwaEngine from './components/FlowToRwaEngine';
import WalletModal from './components/WalletModal';
import QuantTokenUtility from './components/QuantTokenUtility';
import Footer from './components/Footer';

export default function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [selectedMarketId, setSelectedMarketId] = useState('NVDA');
  const [savedWatchlist, setSavedWatchlist] = useState(['NVDA', 'OUSG', 'BTC']);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [selectedRwaModal, setSelectedRwaModal] = useState(null);
  const [initialTerminalPrompt, setInitialTerminalPrompt] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleConnectSuccess = (addr) => {
    setIsConnected(true);
    setWalletAddress(addr);
    showToast(`Wallet connected: ${addr}`);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress('');
    showToast('Wallet disconnected');
  };

  const handleToggleWatchlist = (marketId) => {
    if (savedWatchlist.includes(marketId)) {
      setSavedWatchlist(prev => prev.filter(id => id !== marketId));
      showToast(`Removed ${marketId} from Watchlist`);
    } else {
      setSavedWatchlist(prev => [...prev, marketId]);
      showToast(`Added ${marketId} to Watchlist`);
    }
  };

  const handlePromptSubmitFromHero = (promptText) => {
    setInitialTerminalPrompt(promptText);
    // Scroll to terminal section smoothly
    const termElem = document.getElementById('terminal');
    if (termElem) {
      termElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenTerminalClick = () => {
    const termElem = document.getElementById('terminal');
    if (termElem) {
      termElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-indigo-950/90 border border-indigo-500/40 text-indigo-200 text-xs font-mono shadow-2xl animate-bounce flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        isConnected={isConnected}
        walletAddress={walletAddress}
        onConnectWalletClick={() => setIsWalletModalOpen(true)}
        onOpenTerminalClick={handleOpenTerminalClick}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero onPromptSubmit={handlePromptSubmitFromHero} />

        {/* 2. Connect The Signals Section */}
        <SignalPipeline />

        {/* 3. QUANT Interactive Terminal Studio */}
        <QuantTerminal
          selectedMarketId={selectedMarketId}
          onSelectMarket={setSelectedMarketId}
          initialPrompt={initialTerminalPrompt}
          savedWatchlist={savedWatchlist}
          onToggleWatchlist={handleToggleWatchlist}
          isConnected={isConnected}
        />

        {/* 4. RWA Market Explorer */}
        <RwaExplorer onSelectRwa={setSelectedRwaModal} />

        {/* 5. Flow-to-RWA Engine */}
        <FlowToRwaEngine />

        {/* 6. $QUANT Token Utility */}
        <QuantTokenUtility onOpenWallet={() => setIsWalletModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* RWA Spec Modal */}
      <RwaModal card={selectedRwaModal} onClose={() => setSelectedRwaModal(null)} />

      {/* Wallet Connector Modal */}
      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        onConnectSuccess={handleConnectSuccess}
        isConnected={isConnected}
        walletAddress={walletAddress}
        onDisconnect={handleDisconnect}
      />

    </div>
  );
}
