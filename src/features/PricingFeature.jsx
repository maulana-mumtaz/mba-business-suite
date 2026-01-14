import React, { useState } from 'react';
import { ArrowLeft, Calculator, Package, Loader2, TrendingUp, UploadCloud, X, RotateCcw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

// Import Komponen UI
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import GuideBox from '../components/ui/GuideBox.jsx';

// Import Utils
import * as utils from '../lib/utils.js';

const PricingFeature = ({ t, onBack }) => {
  const defaultItems = [{id:1, name:'Burger', price:25000, cost:15000}];
  
  const [items, setItems] = useState(defaultItems);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [uploadError, setUploadError] = useState(null);

  // Fungsi Reset
  const resetFeature = () => {
    setItems([{id: Date.now(), name:'Item', price:0, cost:0}]);
    setResults(null);
    setUploadError(null);
    setLoading(false);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadError(null);
    try {
      // PERUBAHAN: Pakai utils.parseFile (Support Excel)
      const parsedItems = await utils.parseFile(file, 'pricing');
      if (parsedItems.length === 0) throw new Error(t.common.error_no_items);
      setItems(parsedItems);
    } catch (err) {
      setUploadError(err.message);
    }
    e.target.value = null;
  };

  const removeItem = (id) => setItems(items.filter(i => i.id !== id));
  
  const updateItem = (id, field, value) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: field === 'name' ? value : parseFloat(value) || 0 } : i));
  };

  const runSim = () => {
    setLoading(true);
    setTimeout(() => {
      // Logika Monte Carlo Sederhana
      const iterations = 3000;
      const prices = items.map(i => i.price);
      const baseCost = items.reduce((a,b) => a + b.cost, 0);
      const basePrice = prices.reduce((a,b) => a + b, 0);

      let curve = [];
      let maxProfit = -Infinity;
      let optPrice = 0;
      
      const step = 500;
      const startP = Math.round((basePrice * 0.5) / step) * step;
      const endP = Math.round((basePrice * 1.5) / step) * step;

      for(let p = startP; p <= endP; p+=step) {
        let profitSum = 0;
        for(let i=0; i<100; i++) {
             const willingness = basePrice * (1 + (Math.random() * 0.5 - 0.2)); 
             if(willingness >= p) {
                 profitSum += (p - baseCost);
             }
        }
        const avgProfit = profitSum / 100;
        if(avgProfit > 0) curve.push({ price: p, profit: Math.round(avgProfit) });
        if(avgProfit > maxProfit) { maxProfit = avgProfit; optPrice = p; }
      }
      
      setResults({ curve, optPrice, maxProfit, basePrice });
      setLoading(false);
    }, 800);
  };

  const inputClass = "flex h-8 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 disabled:cursor-not-allowed disabled:opacity-50";
  const labelClass = "text-[10px] text-slate-500 uppercase tracking-wider block mb-1";

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} size="sm" className="gap-2">
          <ArrowLeft size={16} /> {t.common.back}
        </Button>
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Calculator className="text-emerald-600"/> {t.pricing.title}
        </h2>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-6">
          
          <GuideBox 
            title={t.pricing.guide_title} 
            onDownloadSample={() => utils.downloadCSV("name,price,cost\nBurger Special,35000,20000\nFries,15000,5000", "sample_pricing.csv")}
            labelDownload={t.common.download_sample}
          >
             <p>{t.pricing.guide_goal}</p>
             <p className="mt-2"><strong>{t.pricing.guide_req}</strong></p>
             <ul className="list-disc pl-4 text-xs font-mono bg-white p-2 rounded border border-slate-100">
               <li>name (Item)</li>
               <li>price (Harga Jual)</li>
               <li>cost (HPP)</li>
             </ul>
          </GuideBox>

          <Card>
            <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-4">
               <div className="flex items-center gap-2 font-semibold text-slate-700">
                  <Package size={18} className="text-emerald-600"/> {t.pricing.input_title}
               </div>
               <div className="flex gap-2">
                 <div className="relative overflow-hidden">
                    <Button variant="outline" size="sm" className="gap-2 h-8 text-xs bg-white">
                      <UploadCloud size={14}/> CSV / Excel
                    </Button>
                    <input type="file" accept=".csv, .xlsx, .xls" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer"/>
                 </div>
                 <Button variant="secondary" size="sm" className="h-8 text-xs" onClick={() => setItems([...items, {id:Date.now(), name:'Item', price:0, cost:0}])}>
                   {t.common.add_manual}
                 </Button>
               </div>
            </div>

            {uploadError && <div className="mb-4 p-2 bg-red-50 text-red-600 text-xs rounded border border-red-100">{uploadError}</div>}

            <div className="space-y-3 max-h-100 overflow-auto pr-2 custom-scrollbar">
               {items.map((item) => (
                 <div key={item.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg relative group transition-colors hover:border-emerald-200">
                   <div className="grid grid-cols-2 gap-2">
                     <div className="col-span-2">
                        <label className={labelClass}>{t.common.item_name}</label>
                        <input className={inputClass} value={item.name} onChange={e => updateItem(item.id, 'name', e.target.value)}/>
                     </div>
                     <div>
                        <label className={labelClass}>{t.common.price}</label>
                        <input type="number" className={inputClass} value={item.price} onChange={e => updateItem(item.id, 'price', e.target.value)}/>
                     </div>
                     <div>
                        <label className={labelClass}>{t.common.cost}</label>
                        <input type="number" className={inputClass} value={item.cost} onChange={e => updateItem(item.id, 'cost', e.target.value)}/>
                     </div>
                   </div>
                   {items.length > 1 && (
                     <button onClick={() => removeItem(item.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                       <X size={16}/>
                     </button>
                   )}
                 </div>
               ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-100">
               <Button 
                 className={`w-full transition-all duration-300 focus:outline-none focus-visible:outline-none ${
                   results 
                     ? "bg-white border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 shadow-none" 
                     : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200"
                 }`} 
                 onClick={results ? resetFeature : runSim}
                 variant={results ? "outline" : "primary"}
               >
                 {loading ? (
                   <><Loader2 className="animate-spin mr-2"/> {t.common.processing}</>
                 ) : (
                   results ? (
                     <><RotateCcw className="mr-2" size={16}/> {t.common.reset}</>
                   ) : (
                     <><Calculator className="mr-2 h-4 w-4" /> {t.common.simulate}</>
                   )
                 )}
               </Button>
            </div>
          </Card>
        </div>
        
        <div className="md:col-span-7">
          {results ? (
            <div className="space-y-6 animate-in slide-in-from-right-4">
               <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 bg-emerald-50 border-emerald-100">
                    <div className="text-xs text-emerald-800 font-medium uppercase">{t.pricing.res_rec_price}</div>
                    <div className="text-2xl font-bold text-emerald-900 mt-1">
                      {new Intl.NumberFormat('id-ID', {style:'currency', currency:'IDR', maximumFractionDigits: 0}).format(results.optPrice)}
                    </div>
                    <div className="text-xs text-emerald-600 mt-2">
                      Total HPP: {new Intl.NumberFormat('id-ID', {maximumFractionDigits:0}).format(results.basePrice)}
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="text-xs text-slate-500 font-medium uppercase">{t.pricing.res_max_profit}</div>
                    <div className="text-2xl font-bold text-slate-900 mt-1">
                      {new Intl.NumberFormat('id-ID', {style:'currency', currency:'IDR', maximumFractionDigits: 0}).format(results.maxProfit)}
                    </div>
                  </Card>
               </div>
               
               <Card title={t.pricing.chart_title}>
                  <div className="h-75 w-full pt-4">
                    <ResponsiveContainer>
                      <LineChart data={results.curve} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                        <XAxis dataKey="price" fontSize={12} tickFormatter={v=>`${v/1000}k`} stroke="#94a3b8"/>
                        <YAxis fontSize={12} tickFormatter={v=>`${v/1000}k`} stroke="#94a3b8"/>
                        <Tooltip 
                          formatter={v => new Intl.NumberFormat('id-ID').format(v)} 
                          contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                        />
                        <Line type="monotone" dataKey="profit" stroke="#059669" strokeWidth={3} dot={false} activeDot={{r:6, fill:'#059669'}}/>
                        <ReferenceLine x={results.optPrice} stroke="#10b981" strokeDasharray="3 3" label={{ position: 'top', value: 'Optimal', fill: '#059669', fontSize: 12 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 p-3 bg-slate-50 rounded text-xs text-slate-500 leading-relaxed border border-slate-100">
                    <strong>Info:</strong> {t.pricing.chart_help}
                  </div>
               </Card>
            </div>
          ) : (
            <div className="h-full border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 min-h-100 bg-slate-50/50">
              <div className="text-center">
                <TrendingUp size={48} className="mx-auto mb-2 opacity-20"/>
                <p>{t.pricing.empty_state}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PricingFeature;