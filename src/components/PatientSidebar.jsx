import React, { useState } from 'react';
import { Search, MoreHorizontal, X } from 'lucide-react';

export default function PatientSidebar({ patients, activePatientName, onSelectPatient, searchQuery, setSearchQuery }) {
  const [showSearchInput, setShowSearchInput] = useState(false);

  return (
    <aside className="card patients-card">
      <div className="card-header-padding" style={{ flexDirection: 'column', gap: '12px', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="section-title">Patients</h2>
          <button 
            className="icon-btn" 
            aria-label="Search patients"
            onClick={() => setShowSearchInput(!showSearchInput)}
          >
            {showSearchInput ? <X size={18} /> : <Search size={18} />}
          </button>
        </div>

        {/* Live Search Input Bar */}
        {showSearchInput && (
          <div className="search-bar-container">
            <Search size={16} color="var(--text-muted)" />
            <input 
              type="text"
              placeholder="Search patients..."
              value={searchQuery || ''}
              onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
              className="search-input"
              autoFocus
            />
            {searchQuery && (
              <button 
                className="icon-btn" 
                onClick={() => setSearchQuery && setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        )}
      </div>

      <div className="patients-list">
        {patients.length > 0 ? (
          patients.map((patient, index) => {
            const isActive = patient.name === activePatientName;
            return (
              <div 
                key={patient.name + index}
                className={`patient-item ${isActive ? 'active' : ''}`}
                onClick={() => onSelectPatient && onSelectPatient(patient)}
              >
                <div className="patient-details-left">
                  <img 
                    src={patient.profile_picture} 
                    alt={patient.name} 
                    className="patient-avatar"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80';
                    }}
                  />
                  <div>
                    <div className="patient-name-text">{patient.name}</div>
                    <div className="patient-meta-text">{patient.gender}, {patient.age}</div>
                  </div>
                </div>
                <button className="icon-btn" aria-label="Patient options" onClick={(e) => e.stopPropagation()}>
                  <MoreHorizontal size={18} />
                </button>
              </div>
            );
          })
        ) : (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No patients match "{searchQuery}"
          </div>
        )}
      </div>
    </aside>
  );
}
