import React, { useState } from 'react';
import { ArrowLeft, ShoppingBasket, FileText, Download, Loader2, BarChart3, RotateCcw } from 'lucide-react';

// Import Komponen UI
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import FileUploader from '../components/ui/FileUploader.jsx';
import GuideBox from '../components/ui/GuideBox.jsx';

// Import Utils
import * as utils from '../lib/utils.js';

const AprioriFeature = ({ t, onBack }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [params, setParams] = useState({ support: 0.1, confidence: 0.5 });
  const [error, setError] = useState(null);

  // Fungsi Reset
  const resetFeature = () => {
    setFile(null);
    setResults(null);
    setParams({ support: 0.1, confidence: 0.5 });
    setError(null);
    setLoading(false);
  };

  const handleFileUpload = (e) => {
    const f = e.target.files[0];
    if (f) {
      if (f.size > 10 * 1024 * 1024) {
        setError(t.common.error_file_size);
      } else {
        setFile(f);
        setError(null);
      }
    }
    e.target.value = null;
  };

  const runAnalysis = async () => {
    if(!file) return;
    setLoading(true);
    setResults(null);
    setTimeout(async () => {
      try {
        // PERUBAHAN: Menggunakan utils.parseFile yang support Excel
        const dataset = await utils.parseFile(file, 'transaction');
        const totalTx = dataset.length;
        
        if (totalTx === 0) throw new Error("Dataset kosong.");

        // 1. Single Items
        const itemCounts = {};
        dataset.forEach(tx => [...new Set(tx)].forEach(item => itemCounts[item] = (itemCounts[item]||0)+1));
        
        const minSupp = params.support * totalTx;
        const frequentItems = Object.keys(itemCounts).filter(k => itemCounts[k] >= minSupp);

        // 2. Pairs
        const pairCounts = {};
        const txSets = dataset.map(tx => new Set(tx));
        
        for(let i=0; i<frequentItems.length; i++) {
          for(let j=i+1; j<frequentItems.length; j++) {
            const [a, b] = [frequentItems[i], frequentItems[j]];
            let count = 0;
            for(let tx of txSets) if(tx.has(a) && tx.has(b)) count++;
            if(count >= minSupp) pairCounts[`${a}||${b}`] = count;
          }
        }

        // 3. Rules
        const rules = [];
        Object.entries(pairCounts).forEach(([key, count]) => {
          const [a, b] = key.split('||');
          const suppAB = count/totalTx;
          
          const confA = count/itemCounts[a];
          if(confA >= params.confidence) rules.push({ from: a, to: b, supp: suppAB, conf: confA, lift: confA/(itemCounts[b]/totalTx) });
          
          const confB = count/itemCounts[b];
          if(confB >= params.confidence) rules.push({ from: b, to: a, supp: suppAB, conf: confB, lift: confB/(itemCounts[a]/totalTx) });
        });

        setResults({ meta: { totalTx, itemCount: frequentItems.length }, rules: rules.sort((x,y) => y.lift - x.lift) });
      } catch (e) {
        setError(e.message);
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} size="sm" className="gap-2">
          <ArrowLeft size={16} /> {t.common.back}
        </Button>
        <h2 className="text-xl font-bold flex items-center gap-2">
          <ShoppingBasket className="text-blue-600"/> {t.apriori.title}
        </h2>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        <div className="md:col-span-4 space-y-6">
          <GuideBox 
            title={t.apriori.guide_title}
            onDownloadSample={() => utils.downloadCSV("transaction_id,item\nT1,Apple\nT1,Bread\nT2,Apple", "sample_apriori.csv")}
            labelDownload={t.common.download_sample}
          >
            <p>{t.apriori.guide_goal}</p>
            <p className="mt-2"><strong>{t.apriori.guide_req}</strong></p>
            <ul className="list-disc pl-4 text-xs font-mono bg-white p-2 rounded border border-slate-100">
              <li>transaction_id</li>
              <li>item</li>
            </ul>
          </GuideBox>

          <Card>
            <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-4">
               <div className="flex items-center gap-2 font-semibold text-slate-700">
                  <FileText size={18} className="text-blue-600"/> {t.apriori.input_title}
               </div>
            </div>

            <div className="space-y-4">
              <FileUploader 
                activeFile={file} 
                onFileSelect={handleFileUpload} 
                label={t.common.upload_csv}
                accept=".csv, .xlsx, .xls"
              />
              {error && <div className="p-3 bg-red-50 text-red-600 text-xs rounded-md border border-red-100">{error}</div>}

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{t.apriori.params_support}</span> <span className="font-mono">{params.support}</span>
                  </div>
                  <input type="range" min="0.01" max="0.5" step="0.01" value={params.support} 
                    onChange={e => setParams({...params, support: parseFloat(e.target.value)})}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{t.apriori.params_confidence}</span> <span className="font-mono">{params.confidence}</span>
                  </div>
                  <input type="range" min="0.1" max="1.0" step="0.05" value={params.confidence} 
                    onChange={e => setParams({...params, confidence: parseFloat(e.target.value)})}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
              </div>

              <Button 
                className={`w-full transition-all duration-300 ${
                  results 
                    ? "bg-white border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 shadow-none" 
                    : "shadow-lg shadow-slate-900/20"
                }`}
                onClick={results ? resetFeature : runAnalysis} 
                disabled={(!file && !results) || loading}
                variant={results ? "outline" : "primary"}
              >
                {loading ? (
                  <><Loader2 className="animate-spin mr-2"/> {t.common.processing}</>
                ) : (
                  results ? (
                    <><RotateCcw className="mr-2" size={16}/> {t.common.reset}</>
                  ) : (
                    t.common.run_analysis
                  )
                )}
              </Button>
            </div>
          </Card>
        </div>

        <div className="md:col-span-8">
          {results ? (
            <div className="space-y-4 animate-in slide-in-from-bottom-2">
              <div className="grid grid-cols-3 gap-4">
                <Card className="text-center py-2">
                   <div className="text-xs text-slate-500 uppercase">{t.apriori.res_tx}</div>
                   <div className="text-2xl font-bold text-slate-900">{results.meta.totalTx}</div>
                </Card>
                <Card className="text-center py-2">
                   <div className="text-xs text-slate-500 uppercase">{t.apriori.res_items}</div>
                   <div className="text-2xl font-bold text-slate-900">{results.meta.itemCount}</div>
                </Card>
                <Card className="text-center py-2 bg-blue-50 border-blue-100">
                  <div className="text-xs text-blue-600 uppercase">{t.apriori.res_rules}</div>
                  <div className="text-2xl font-bold text-blue-700">{results.rules.length}</div>
                </Card>
              </div>

              <Card title={t.apriori.table_title}>
                <div className="overflow-auto max-h-125">
                  <table className="w-full text-sm text-left relative">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 sticky top-0">
                      <tr>
                        <th className="px-4 py-3">{t.apriori.th_if}</th>
                        <th className="px-4 py-3">{t.apriori.th_then}</th>
                        <th className="px-4 py-3 text-right">{t.apriori.th_supp}</th>
                        <th className="px-4 py-3 text-right">{t.apriori.th_conf}</th>
                        <th className="px-4 py-3 text-right">{t.apriori.th_lift}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {results.rules.map((r, i) => (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="px-4 py-2 font-medium">{r.from}</td>
                          <td className="px-4 py-2">{r.to}</td>
                          <td className="px-4 py-2 text-right">{(r.supp).toFixed(3)}</td>
                          <td className="px-4 py-2 text-right">{(r.conf*100).toFixed(0)}%</td>
                          <td className="px-4 py-2 text-right font-bold text-blue-600">{r.lift.toFixed(2)}x</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          ) : (
            <div className="h-full border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 min-h-75">
              <div className="text-center">
                <BarChart3 size={48} className="mx-auto mb-2 opacity-20"/>
                <p>{t.apriori.empty_state}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AprioriFeature;