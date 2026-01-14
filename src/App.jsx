import React, { useState } from 'react';
import { LayoutGrid, Languages, ShoppingBasket, Calculator, ChevronRight } from 'lucide-react';

// Import Fitur (sesuai struktur folder features)
import AprioriFeature from './features/AprioriFeature.jsx';
import PricingFeature from './features/PricingFeature.jsx';

// Import Komponen UI
import Button from './components/ui/Button.jsx';

// Import Dictionary (sesuai lokasi file di folder lib)
import dictionary from './locales/dictionary.js';

export default function App() {
  const [view, setView] = useState('home');
  const [lang, setLang] = useState('id'); // Default bahasa Indonesia
  
  // Ambil teks berdasarkan bahasa yang dipilih
  const t = dictionary[lang];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="bg-slate-900 text-white p-1.5 rounded-lg shadow-lg shadow-slate-900/20">
              <LayoutGrid size={20} />
            </div>
            <span className="text-lg font-bold tracking-tight">Business<span className="text-slate-400">Intel</span></span>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="ghost" size="sm" onClick={() => setLang(l => l==='en'?'id':'en')} className="font-mono text-xs gap-2">
               <Languages size={14} /> {lang.toUpperCase()}
             </Button>
             <span className="hidden md:inline text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">
               {t.header.version}
             </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {view === 'home' && (
          <div className="max-w-4xl mx-auto text-center py-20 animate-in fade-in zoom-in duration-500">
            <h1 className="text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              {t.home.hero_title_1} <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-600">{t.home.hero_title_2}</span>
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              {t.home.hero_desc}
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {/* Card Apriori */}
              <div onClick={() => setView('apriori')} className="group p-8 bg-white rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><ShoppingBasket size={100}/></div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform"><ShoppingBasket/></div>
                <h3 className="text-xl font-bold mb-2">{t.home.apriori_title}</h3>
                <p className="text-slate-500 mb-4">{t.home.apriori_desc}</p>
                <div className="flex items-center text-blue-600 font-medium">
                  {t.home.apriori_cta} <ChevronRight size={16} className="ml-1"/>
                </div>
              </div>

              {/* Card Pricing */}
              <div onClick={() => setView('pricing')} className="group p-8 bg-white rounded-2xl border border-slate-200 hover:border-emerald-500 hover:shadow-xl transition-all cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Calculator size={100}/></div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform"><Calculator/></div>
                <h3 className="text-xl font-bold mb-2">{t.home.pricing_title}</h3>
                <p className="text-slate-500 mb-4">{t.home.pricing_desc}</p>
                <div className="flex items-center text-emerald-600 font-medium">
                  {t.home.pricing_cta} <ChevronRight size={16} className="ml-1"/>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Render Feature Views */}
        {view === 'apriori' && <AprioriFeature t={t} onBack={() => setView('home')} />}
        {view === 'pricing' && <PricingFeature t={t} onBack={() => setView('home')} />}
      </main>
      
      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-100 bg-white">
        &copy; 2026 Business Intelligence Suite. Local Secure Processing.
      </footer>
    </div>
  );
}