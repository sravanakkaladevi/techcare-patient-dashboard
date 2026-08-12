import React from 'react';
import { Download } from 'lucide-react';

export default function LabResults({ labResults, onDownload }) {
  const results = labResults && labResults.length > 0 
    ? labResults 
    : ['Blood Tests', 'CT Scans', 'Radiology Reports', 'X-Rays', 'Urine Test'];

  return (
    <aside className="card lab-results-card">
      <h2 className="section-title">Lab Results</h2>
      <div className="lab-results-list">
        {results.map((item, index) => {
          const title = typeof item === 'string' ? item : item.name || `Result #${index + 1}`;
          const isActive = index === 1;
          return (
            <div 
              key={title + index} 
              className={`lab-item ${isActive ? 'active' : ''}`}
            >
              <span className="lab-title">{title}</span>
              <button 
                className="icon-btn" 
                aria-label={`Download ${title}`}
                onClick={() => onDownload && onDownload(title)}
              >
                <Download size={18} />
              </button>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
