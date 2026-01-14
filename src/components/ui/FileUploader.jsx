import { UploadCloud, CheckCircle2 } from 'lucide-react';

const FileUploader = ({ onFileSelect, label, activeFile }) => (
  <div className="relative group cursor-pointer">
    <input 
      type="file" accept=".csv, .csv, .xlsx, .xls" 
      onChange={onFileSelect} 
      className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
    />
    <div className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${activeFile ? 'border-emerald-500 bg-emerald-50/30' : 'border-slate-300 hover:border-blue-500 hover:bg-slate-50'}`}>
      {activeFile ? (
        <div className="flex flex-col items-center text-emerald-600 animate-in zoom-in duration-300">
          <CheckCircle2 size={40} className="mb-3" />
          <span className="font-medium">{activeFile.name}</span>
          <span className="text-xs text-emerald-500 mt-1">Siap diproses</span>
        </div>
      ) : (
        <div className="flex flex-col items-center text-slate-400 group-hover:text-blue-600 transition-colors">
          <UploadCloud size={40} className="mb-3" />
          <span className="font-medium text-slate-600 group-hover:text-blue-600">{label}</span>
          <span className="text-xs mt-1">Drag & drop or click to browse</span>
        </div>
      )}
    </div>
  </div>
);

export default FileUploader; // <--- INI WAJIB ADA