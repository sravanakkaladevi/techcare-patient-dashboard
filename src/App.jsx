import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PatientSidebar from './components/PatientSidebar';
import BloodPressureChart from './components/BloodPressureChart';
import VitalCards from './components/VitalCards';
import DiagnosticList from './components/DiagnosticList';
import PatientProfile from './components/PatientProfile';
import LabResults from './components/LabResults';
import PatientModal from './components/PatientModal';
import Toast from './components/Toast';
import { usePatientData } from './hooks/usePatientData';
import { Home, Calendar, MessageSquare, CreditCard } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Patients');
  const [theme, setTheme] = useState('light');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const {
    patients,
    allPatientsCount,
    selectedPatient,
    setSelectedPatient,
    loading,
    error,
    refetch,
    searchQuery,
    setSearchQuery
  } = usePatientData();

  // Apply theme data attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleDownloadLab = (labTitle) => {
    setToastMessage(`Downloading ${labTitle}.pdf...`);
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <Header activeTab={activeTab} onTabChange={setActiveTab} theme={theme} onToggleTheme={toggleTheme} />
        <div className="loading-container">
          <div className="spinner"></div>
          <h2>Fetching Patient Data from Coalition API...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <Header activeTab={activeTab} onTabChange={setActiveTab} theme={theme} onToggleTheme={toggleTheme} />
        <div className="error-container">
          <h2 style={{ color: '#FF708B' }}>Error Fetching Records</h2>
          <p>{error}</p>
          <button className="btn-primary-action" onClick={refetch}>
            Retry Request
          </button>
        </div>
      </div>
    );
  }

  const latestDiagnosis = selectedPatient?.diagnosis_history?.[0] || {};

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <div className="card" style={{ padding: '40px', minHeight: '600px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card-header-padding" style={{ padding: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Home size={28} />
                <h2 className="section-title">Practice Overview</h2>
              </div>
              <button className="btn-primary-action" style={{ width: 'auto', padding: '0 20px' }} onClick={() => setActiveTab('Patients')}>
                View Patient Details
              </button>
            </div>
            <p style={{ fontSize: '16px', color: 'var(--text-secondary)' }}>
              Welcome back to TechCare Dashboard. Showing telemetry data for active patients.
            </p>
            <div className="vitals-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <div className="vital-card respiratory">
                <div className="vital-label">Total Patients</div>
                <div className="vital-value">{allPatientsCount}</div>
                <div className="vital-status">Active in Registry</div>
              </div>
              <div className="vital-card temperature">
                <div className="vital-label">Appointments Today</div>
                <div className="vital-value">12</div>
                <div className="vital-status">4 Completed</div>
              </div>
              <div className="vital-card heart">
                <div className="vital-label">Pending Diagnostics</div>
                <div className="vital-value">5</div>
                <div className="vital-status">Requires Review</div>
              </div>
            </div>
          </div>
        );

      case 'Schedule':
        return (
          <div className="card" style={{ padding: '40px', minHeight: '600px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card-header-padding" style={{ padding: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Calendar size={28} />
                <h2 className="section-title">Appointment Schedule</h2>
              </div>
              <button className="btn-primary-action" style={{ width: 'auto', padding: '0 20px' }} onClick={() => setActiveTab('Patients')}>
                Back to Patients
              </button>
            </div>
            <div className="diagnostic-table-wrapper">
              <table className="diagnostic-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Patient Name</th>
                    <th>Appointment Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: '700' }}>09:00 AM</td>
                    <td>Jessica Taylor</td>
                    <td>Blood Pressure Checkup</td>
                    <td><span className="status-badge badge-cured">Confirmed</span></td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: '700' }}>10:30 AM</td>
                    <td>Samantha Johnson</td>
                    <td>Routine Consultation</td>
                    <td><span className="status-badge badge-observation">In Progress</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'Message':
        return (
          <div className="card" style={{ padding: '40px', minHeight: '600px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card-header-padding" style={{ padding: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <MessageSquare size={28} />
                <h2 className="section-title">Patient Messages</h2>
              </div>
              <button className="btn-primary-action" style={{ width: 'auto', padding: '0 20px' }} onClick={() => setActiveTab('Patients')}>
                Back to Patients
              </button>
            </div>
            <div className="lab-results-list" style={{ maxHeight: 'none' }}>
              <div className="lab-item" style={{ padding: '16px', borderRadius: '12px' }}>
                <div>
                  <strong style={{ fontSize: '15px', color: 'var(--text-primary)' }}>Jessica Taylor</strong>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>"Dr. Simmons, my latest blood pressure reading was 160/78."</p>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>10:15 AM</span>
              </div>
            </div>
          </div>
        );

      case 'Transactions':
        return (
          <div className="card" style={{ padding: '40px', minHeight: '600px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card-header-padding" style={{ padding: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CreditCard size={28} />
                <h2 className="section-title">Transactions & Billing</h2>
              </div>
              <button className="btn-primary-action" style={{ width: 'auto', padding: '0 20px' }} onClick={() => setActiveTab('Patients')}>
                Back to Patients
              </button>
            </div>
            <div className="diagnostic-table-wrapper">
              <table className="diagnostic-table">
                <thead>
                  <tr>
                    <th>Invoice ID</th>
                    <th>Patient</th>
                    <th>Provider</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: '700' }}>#INV-2024-001</td>
                    <td>Jessica Taylor</td>
                    <td>Sunrise Health Assurance</td>
                    <td>$250.00</td>
                    <td><span className="status-badge badge-cured">Paid</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'Patients':
      default:
        return (
          <div className="dashboard-grid">
            {/* Left Column: Patient Search & List */}
            <PatientSidebar 
              patients={patients} 
              activePatientName={selectedPatient?.name}
              onSelectPatient={(patient) => setSelectedPatient(patient)}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />

            {/* Middle Column: Diagnosis History & Diagnostic List */}
            <main className="middle-column">
              <section className="card diagnosis-history-card">
                <h2 className="section-title">Diagnosis History</h2>
                
                <BloodPressureChart diagnosisHistory={selectedPatient?.diagnosis_history} />
                <VitalCards latestDiagnosis={latestDiagnosis} />
              </section>

              <DiagnosticList diagnosticList={selectedPatient?.diagnostic_list} />
            </main>

            {/* Right Column: Patient Profile & Lab Results */}
            <aside className="right-column">
              <PatientProfile 
                patient={selectedPatient} 
                onShowModal={() => setIsModalOpen(true)}
              />
              <LabResults 
                labResults={selectedPatient?.lab_results} 
                onDownload={handleDownloadLab}
              />
            </aside>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-container">
      <Header 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        theme={theme} 
        onToggleTheme={toggleTheme}
        onActionToast={(msg) => setToastMessage(msg)}
      />

      {renderTabContent()}

      {/* Patient Detail Modal */}
      <PatientModal 
        patient={selectedPatient}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Notification Toast */}
      <Toast 
        message={toastMessage}
        onClose={() => setToastMessage('')}
      />
    </div>
  );
}
