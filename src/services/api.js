const API_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';

/**
 * Fetch all patients from Coalition Technologies Patient Data API
 * Dynamic Basic Auth header generation using btoa as required
 */
export async function fetchPatients() {
  const username = 'coalition';
  const password = 'skills-test';
  
  // Encrypt auth key dynamically as specified in test requirements
  const authHeader = `Basic ${btoa(`${username}:${password}`)}`;

  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      'Authorization': authHeader,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  const data = await response.json();
  return data;
}

/**
 * Get target patient details (Jessica Taylor) from patient list
 */
export async function fetchJessicaTaylorData() {
  const patients = await fetchPatients();
  const jessica = patients.find(p => p.name === 'Jessica Taylor');
  if (!jessica) {
    throw new Error('Patient Jessica Taylor not found in API response');
  }
  return { jessica, allPatients: patients };
}
