import React from 'react';

export default function DiagnosticList({ diagnosticList }) {
  const diagnostics = diagnosticList || [];

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'under observation':
        return 'badge-observation';
      case 'cured':
        return 'badge-cured';
      case 'inactive':
        return 'badge-inactive';
      case 'untreated':
        return 'badge-untreated';
      default:
        return 'badge-default';
    }
  };

  return (
    <section className="card diagnostic-list-card">
      <h2 className="section-title">Diagnostic List</h2>
      <div className="diagnostic-table-wrapper">
        <table className="diagnostic-table">
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnostics.length > 0 ? (
              diagnostics.map((item, idx) => (
                <tr key={item.name + idx}>
                  <td style={{ fontWeight: '700' }}>{item.name}</td>
                  <td>{item.description}</td>
                  <td>
                    <span className={`status-badge ${getStatusBadgeClass(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No diagnostics recorded.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
