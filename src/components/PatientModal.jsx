import React from 'react';
import { X, Calendar, Phone, ShieldCheck, User, Activity } from 'lucide-react';

export default function PatientModal({ patient, isOpen, onClose }) {
  if (!isOpen || !patient) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img 
              src={patient.profile_picture} 
              alt={patient.name} 
              className="user-avatar"
              style={{ width: '54px', height: '54px' }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80';
              }}
            />
            <div>
              <h2 className="section-title" style={{ fontSize: '20px' }}>{patient.name}</h2>
              <span className="patient-meta-text">{patient.gender}, {patient.age} years old</span>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close Modal">
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h3 className="card-title-sm" style={{ marginBottom: '12px' }}>Demographic Information</h3>
            <div className="profile-info-list">
              <div className="info-item">
                <div className="info-icon-wrapper"><Calendar size={18} /></div>
                <div className="info-content">
                  <span className="info-label">Date of Birth</span>
                  <span className="info-value">{patient.date_of_birth}</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-wrapper"><Phone size={18} /></div>
                <div className="info-content">
                  <span className="info-label">Phone Number</span>
                  <span className="info-value">{patient.phone_number}</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-wrapper"><Phone size={18} /></div>
                <div className="info-content">
                  <span className="info-label">Emergency Contact</span>
                  <span className="info-value">{patient.emergency_contact}</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon-wrapper"><ShieldCheck size={18} /></div>
                <div className="info-content">
                  <span className="info-label">Insurance Provider</span>
                  <span className="info-value">{patient.insurance_type}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-section" style={{ marginTop: '24px' }}>
            <h3 className="card-title-sm" style={{ marginBottom: '12px' }}>Diagnoses Summary ({patient.diagnostic_list?.length || 0})</h3>
            <div className="diagnostic-table-wrapper">
              <table className="diagnostic-table">
                <thead>
                  <tr>
                    <th>Diagnosis</th>
                    <th>Description</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {patient.diagnostic_list?.map((d, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: '700' }}>{d.name}</td>
                      <td>{d.description}</td>
                      <td>
                        <span className={`status-badge ${d.status.toLowerCase().replace(/\s+/g, '-')}`}>
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="modal-footer" style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn-primary-action" style={{ width: 'auto', padding: '0 24px' }} onClick={onClose}>
            Close Record
          </button>
        </div>
      </div>
    </div>
  );
}
