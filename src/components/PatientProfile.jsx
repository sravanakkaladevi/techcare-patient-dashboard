import React from 'react';
import { Calendar, Phone, ShieldCheck } from 'lucide-react';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

export default function PatientProfile({ patient, onShowModal }) {
  if (!patient) return null;

  return (
    <aside className="card patient-profile-card">
      <div className="patient-profile-header">
        <img 
          src={patient.profile_picture} 
          alt={patient.name} 
          className="profile-large-avatar"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80';
          }}
        />
        <h2 className="profile-name">{patient.name}</h2>
      </div>

      <div className="profile-info-list">
        {/* Date of Birth */}
        <div className="info-item">
          <div className="info-icon-wrapper">
            <Calendar size={20} />
          </div>
          <div className="info-content">
            <span className="info-label">Date Of Birth</span>
            <span className="info-value">{formatDate(patient.date_of_birth)}</span>
          </div>
        </div>

        {/* Gender */}
        <div className="info-item">
          <div className="info-icon-wrapper">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {patient.gender?.toLowerCase() === 'female' ? (
                <>
                  <circle cx="12" cy="9" r="5" />
                  <path d="M12 14v7" />
                  <path d="M9 18h6" />
                </>
              ) : (
                <>
                  <circle cx="10" cy="14" r="5" />
                  <path d="M19 5L13.5 10.5" />
                  <path d="M19 5h-5" />
                  <path d="M19 5v5" />
                </>
              )}
            </svg>
          </div>
          <div className="info-content">
            <span className="info-label">Gender</span>
            <span className="info-value">{patient.gender}</span>
          </div>
        </div>

        {/* Contact Info */}
        <div className="info-item">
          <div className="info-icon-wrapper">
            <Phone size={20} />
          </div>
          <div className="info-content">
            <span className="info-label">Contact Info.</span>
            <span className="info-value">{patient.phone_number}</span>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="info-item">
          <div className="info-icon-wrapper">
            <Phone size={20} />
          </div>
          <div className="info-content">
            <span className="info-label">Emergency Contacts</span>
            <span className="info-value">{patient.emergency_contact}</span>
          </div>
        </div>

        {/* Insurance Provider */}
        <div className="info-item">
          <div className="info-icon-wrapper">
            <ShieldCheck size={20} />
          </div>
          <div className="info-content">
            <span className="info-label">Insurance Provider</span>
            <span className="info-value">{patient.insurance_type}</span>
          </div>
        </div>
      </div>

      <button className="btn-primary-action" onClick={onShowModal}>Show All Information</button>
    </aside>
  );
}
