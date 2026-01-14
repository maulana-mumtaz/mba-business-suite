import React, { useState } from 'react';
import { HelpCircle, ChevronRight, Download } from 'lucide-react';
import Button from './Button'; // Pastikan path import Button benar

const GuideBox = ({ title, children, onDownloadSample, labelDownload }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-blue-50/50 border border-blue-100 rounded-lg overflow-hidden mb-6">
      <div 
        className="px-4 py-3 flex justify-between items-center cursor-pointer bg-blue-50/80"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2 text-blue-800 font-medium text-sm">
          <HelpCircle size={16} />
          {title}
        </div>
        <ChevronRight size={16} className={`text-blue-800 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="p-4 text-sm text-slate-600 space-y-3">
          {children}
          {onDownloadSample && (
            <Button variant="outline" size="sm" onClick={onDownloadSample} className="bg-white text-blue-700 border-blue-200 hover:bg-blue-50 mt-2">
              <Download size={14} className="mr-2" /> {labelDownload}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default GuideBox;