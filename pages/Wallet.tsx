import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import { Token } from '../types';

const tokensData: Token[] = [
  { id: '1', symbol: 'WIKO', name: 'WIKO', price: '$128.23', change: '+0.23%', changeType: 'positive', balance: '0.12', balanceUsd: '$ 1.5835276', color: 'bg-black text-white dark:border dark:border-gray-600', iconText: 'W' },
  { id: '2', symbol: 'ETH', name: 'ETH', price: '$35.76', change: '-0.012%', changeType: 'negative', balance: '15.835276', balanceUsd: '$ 0.14', color: 'bg-[#627eea] text-white', icon: 'ethereum' }, // Custom handling for icon later
  { id: '3', symbol: 'DOGE', name: 'DOGE', price: '$0.89', change: '+0.36%', changeType: 'positive', balance: '27.05', balanceUsd: '$ 21.08', color: 'bg-[#BA9F33] text-white', iconImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP-QJwSU7udrhRssmP_4JXW40uqw-CDGUakFSms7sZpjhPZ55I0Bp9NsgP4aeZgrN7j3ITot-lbeWJhYdS4GY6Z17zF1SGBGmdtvUr-C-fQjaTUaob1NbXjxbZfLULsjDTJDQbHBA557sRSn0602GLnpoezGqWvuGQfUVJZe5ZypUaIv9NPRiN09W5WoOSHBHYEhuCejmQ5W35-WWS60IWkgg2QvLLANTLxLPsDVHgAMar5KkvPLtKu9gua8LbJK5ZoVitdGAa-vQ" },
  { id: '4', symbol: 'USDT', name: 'USDT', price: '$1.00', change: '+0.01%', changeType: 'positive', balance: '14.23', balanceUsd: '$ 9.56', color: 'bg-[#26a17b] text-white', iconText: 'T' },
  { id: '5', symbol: 'WIKO', name: 'WIKO', price: 'Ethereum', change: '', changeType: 'positive', balance: '0.12', balanceUsd: '$ 1.5835276', color: 'bg-black text-white dark:border dark:border-gray-600', iconText: 'W' },
];

const Wallet: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-light dark:text-text-dark flex flex-col relative overflow-hidden pb-24 md:pb-0 md:pl-24 font-sans">
      <div className="fixed top-20 right-0 w-32 h-32 bg-primary-ios/10 rounded-full filter blur-3xl pointer-events-none z-0 animate-pulse-slow"></div>
      <div className="fixed bottom-32 left-0 w-40 h-40 bg-purple-500/10 rounded-full filter blur-3xl pointer-events-none z-0 animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>

      <div className="md:hidden">
          <StatusBar />
      </div>

      <header className="px-6 py-4 flex items-center justify-between z-10 opacity-0 animate-fade-in-up max-w-4xl mx-auto w-full md:pt-8">
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer">
            <img alt="User Avatar" className="w-10 h-10 rounded-full border-2 border-white dark:border-surface-dark shadow-sm transition-transform group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAF1yFAFzkFD9zLxeRB9wjRd5OL9c7uAYAgie3KygifEZk04pFEloCRSGkH8Sgzy-fUe4jOaU8-WguDk95pM3aOswlbySDQoyuMfFlRWzMUYCqVWnJXDtJcu2eLVZcOEzBz0dKxD1NfNVvB-5MS8NrZRfS5TUd2Zgifiapi-vvYdbie36etXOwGmnhqYoFpMgbltZkDyGQi4HrP4WK_R_r2afO4T_JqjgdvKi-Ai4Zo2uo1y4fx1TDRxwj6UqRJTLanAVJfE8fhaTw" />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-white dark:border-surface-dark animate-pulse"></span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Wallet</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center text-primary-ios transition-transform active:scale-95 hover:bg-gray-50 dark:hover:bg-gray-800">
            <span className="material-icons-round text-xl">token</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center text-text-light dark:text-text-dark transition-transform active:scale-95 hover:bg-gray-50 dark:hover:bg-gray-800">
            <span className="material-icons-round text-xl">more_vert</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 md:pb-6 no-scrollbar z-10 max-w-4xl mx-auto w-full">
        <section className="px-6 pt-2 pb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div 
            onClick={handleCopy}
            className="flex items-center gap-2 mb-2 text-text-secondary-light dark:text-text-secondary-dark cursor-pointer group w-fit"
          >
            <span className="font-medium text-sm group-hover:text-primary-ios transition-colors">Wallet 1</span>
            <span className="material-icons-round text-base transition-transform group-hover:rotate-180">expand_more</span>
            <span className="material-icons-round text-sm ml-1 opacity-60 group-hover:opacity-100 group-active:scale-125 transition-all">
              {copied ? 'check_circle' : 'content_copy'}
            </span>
            {copied && <span className="text-xs text-success animate-scale-in">Copied!</span>}
          </div>
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold tracking-tight dark:text-white transition-all hover:tracking-wide">$ 238.72</span>
          </div>
        </section>
        <section className="px-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: 'send', label: 'Send', rotate: true },
              { icon: 'qr_code_2', label: 'Receive' },
              { icon: 'schedule', label: 'History' },
              { icon: 'center_focus_weak', label: 'Scan' },
            ].map((action, i) => (
              <button 
                key={action.label} 
                className="group flex flex-col items-center justify-center gap-2 bg-white dark:bg-surface-dark p-4 rounded-3xl shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all active:scale-95 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <span className={`material-icons-round text-2xl text-text-light dark:text-white transition-transform group-hover:scale-110 ${action.rotate ? 'rotate-[-45deg]' : ''}`}>{action.icon}</span>
                <span className="text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">{action.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-surface-dark rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.02)] min-h-[500px] px-6 pt-6 pb-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Token</h2>
            <button className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all active:rotate-90">
              <span className="material-icons-round text-xl">add</span>
            </button>
          </div>
          <div className="space-y-6">
            {tokensData.map((token, i) => (
              <div 
                key={i} 
                className="flex items-center justify-between group cursor-pointer p-2 -m-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                style={{ animationDelay: `${0.4 + (i * 0.05)}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${token.color} flex items-center justify-center text-xl font-bold p-1 overflow-hidden shadow-sm group-hover:scale-105 transition-transform`}>
                     {token.iconImg ? (
                         <img src={token.iconImg} alt={token.name} className="w-full h-full object-cover rounded-full" />
                     ) : token.icon ? (
                        <i className={`fab fa-${token.icon} text-xl`}></i>
                     ) : (
                         token.iconText
                     )}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-base">{token.symbol}</span>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-text-secondary-light dark:text-text-secondary-dark">{token.price}</span>
                      {token.change && (
                          <span className={`font-medium ${token.changeType === 'positive' ? 'text-success' : 'text-destructive'}`}>
                            {token.change}
                          </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-bold text-base">{token.balance}</span>
                  <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">{token.balanceUsd}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  );
};

export default Wallet;