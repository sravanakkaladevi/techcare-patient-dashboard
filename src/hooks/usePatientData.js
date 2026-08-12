import { useState, useEffect, useCallback } from 'react';
import { fetchJessicaTaylorData, fetchPatients } from '../services/api';

export function usePatientData() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { jessica, allPatients } = await fetchJessicaTaylorData();
      setPatients(allPatients);
      setSelectedPatient(jessica);
    } catch (err) {
      console.error('Failed to fetch patient dataset:', err);
      setError(err.message || 'Unable to fetch patient records from server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Filtered patients based on real-time search query
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.gender.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return {
    patients: filteredPatients,
    allPatientsCount: patients.length,
    selectedPatient,
    setSelectedPatient,
    loading,
    error,
    refetch: loadData,
    searchQuery,
    setSearchQuery,
  };
}
