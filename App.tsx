
import React, { useState } from 'react';
import TopTicker from './components/TopTicker';
import PasswordModal from './components/PasswordModal';
import AIAssistant from './components/AIAssistant';
import { LOCK_ICON, PRODUCTS } from './constants';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LOCKED);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const WHATSAPP_NUMBER = "212619003275";

  const handleUnlock = () => {
    setIsModalOpen(false);
    setAppState(AppState.UNLOCKED);
  };

  const handleAddToCart = (productName: string, price: string) => {
    const message = encodeURIComponent(`Hello BURVLAND,\n\nI would like to order the ${productName} (${price}).\n\nPlease let me know the next steps for shipping.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#020508] flex flex-col selection:bg-blue-500 selection:text-white">
      <TopTicker />

      {appState === AppState.LOCKED ? (
        <main className="flex-1 flex flex-col items-center justify-center px-6 relative pack-background">
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          <div className="absolute inset-0 plastic-overlay z-1"></div>
          
          <div className="max-w-5xl w-full relative z-10 text-center">
            <h2 className="text-blue-500 font-black text-sm tracking-[1.2em] uppercase mb-8">
              THE ZERO DEGREE PACK
            </h2>
            <h1 className="text-[16vw] md:text-[12vw] font-black tracking-tighter uppercase mb-6 leading-[0.85] italic text-white">
              <span className="motion-effect">BURVLAND</span>
            </h1>
            
            <p className="max-w-xl mx-auto text-zinc-300 text-sm md:text-lg mb-16 tracking-widest font-medium leading-relaxed uppercase">
              The definitive technical bundle. Engineered for those who dare to venture where others retreat. One pack. No compromise.
            </p>

            <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-6 bg-white text-black px-12 py-6 hover:bg-blue-500 hover:text-white transition-all transform active:scale-95 group"
              >
                <span className="uppercase text-sm font-black tracking-[0.4em]">
                  PASSWORD KEY
                </span>
                <div className="group-hover:rotate-12 transition-transform">{LOCK_ICON}</div>
              </button>
              
              <div className="hidden md:block h-12 w-[1px] bg-white/20"></div>
              
              <div className="text-[10px] font-black tracking-[0.3em] uppercase text-zinc-500 text-center md:text-left">
                Global Shipment<br/>
                <span className="text-white">Winter 2026 Release</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-12 left-12 hidden md:block z-10">
            <p className="text-[10px] text-zinc-500 uppercase tracking-[0.6em] leading-loose font-black italic">
              BURVLAND // NOTHING STOPS US
            </p>
          </div>
        </main>
      ) : (
        <main className="flex-1 container mx-auto px-4 py-20">
          <header className="mb-24 flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-12">
            <div>
              <h2 className="text-7xl font-black uppercase tracking-tighter italic mb-4 text-white">BURVLAND</h2>
              <p className="text-[10px] tracking-[1em] text-blue-500 uppercase font-black">SYSTEM_ARCHIVE // DROP_26</p>
            </div>
            <div className="text-right hidden md:block">
               <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em]">Authorized Access Only</p>
            </div>
          </header>

          <div className="flex justify-center">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group relative bg-[#050a0f] border border-white/5 transition-all hover:border-blue-500/50 max-w-2xl w-full">
                <div className="aspect-[4/3] overflow-hidden relative ice-texture p-4">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="text-[8px] font-black tracking-[0.4em] uppercase text-zinc-500">SYSTEM_BUNDLE_01</span>
                  </div>
                </div>

                <div className="p-12 space-y-8">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-3xl font-black uppercase tracking-tight text-white">{product.name}</h3>
                    <span className="text-xl font-black mono text-blue-400">{product.price}</span>
                  </div>
                  
                  <p className="text-sm text-zinc-400 uppercase tracking-widest leading-relaxed">
                    {product.description}
                  </p>

                  <ul className="text-[10px] text-zinc-600 uppercase tracking-[0.3em] space-y-2 border-l border-blue-500/30 pl-4 py-2">
                    <li>+ Core Hoodie (Heavyweight)</li>
                    <li>+ Tactical Cargos (Liquid-Repellent)</li>
                    <li>+ Strike Balaclava (Thermal)</li>
                    <li>+ Block-01 Puffer (High-Density)</li>
                    <li>+ Raw Graphic Tee (Oversized)</li>
                    <li>+ Thermal Long Sleeve (Base Layer)</li>
                  </ul>

                  <button 
                    onClick={() => handleAddToCart(product.name, product.price)}
                    className="w-full bg-white text-black py-6 text-xs font-black uppercase tracking-[0.4em] hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-3"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <footer className="mt-64 pb-20 border-t border-white/5 pt-20 flex flex-col items-center">
            <h2 className="text-4xl font-black italic tracking-tighter mb-12 text-white">BURVLAND</h2>
            <div className="flex gap-16 text-[10px] font-black uppercase tracking-[0.6em] text-zinc-700">
               <a href="#" className="hover:text-white transition-colors">Instagram</a>
               <a href="#" className="hover:text-white transition-colors">Discord</a>
               <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>
            <p className="mt-20 text-[8px] font-black uppercase tracking-[1em] text-zinc-900">&copy; 2026 BURVLAND INDUSTRIES. ALL SYSTEMS ONLINE.</p>
          </footer>
        </main>
      )}

      {appState === AppState.UNLOCKED && <AIAssistant />}

      <PasswordModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleUnlock}
      />
    </div>
  );
};

export default App;
