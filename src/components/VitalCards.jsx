import React from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

export default function VitalCards({ latestDiagnosis }) {
  const respRate = latestDiagnosis?.respiratory_rate || { value: 20, levels: 'Normal' };
  const temp = latestDiagnosis?.temperature || { value: 98.6, levels: 'Normal' };
  const heartRate = latestDiagnosis?.heart_rate || { value: 78, levels: 'Lower than Average' };

  return (
    <div className="vitals-grid">
      {/* Respiratory Rate Card */}
      <div className="vital-card respiratory">
        <div className="vital-icon-wrapper">
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="48" cy="48" r="48" fill="white"/>
            <path d="M48 30C40 30 34 36 34 44C34 52 40 58 48 58C56 58 62 52 62 44C62 36 56 30 48 30Z" fill="#E0F3FA"/>
            <path d="M42 36C38 36 35 39 35 43C35 47 38 50 42 50C44 50 45.5 49 46.5 47.5L44 46C43.5 47 42.8 47.5 42 47.5C39.5 47.5 37.5 45.5 37.5 43C37.5 40.5 39.5 38.5 42 38.5C43 38.5 43.8 38.8 44.5 39.5L46.2 37.8C45.2 36.7 43.7 36 42 36Z" fill="#072635"/>
            <path d="M54 36C52.3 36 50.8 36.7 49.8 37.8L51.5 39.5C52.2 38.8 53 38.5 54 38.5C56.5 38.5 58.5 40.5 58.5 43C58.5 45.5 56.5 47.5 54 47.5C53.2 47.5 52.5 47 52 46L49.5 47.5C50.5 49 52 50 54 50C58 50 61 47 61 43C61 39 58 36 54 36Z" fill="#072635"/>
          </svg>
        </div>
        <div className="vital-label">Respiratory Rate</div>
        <div className="vital-value">{respRate.value} bpm</div>
        <div className="vital-status">
          {respRate.levels.toLowerCase().includes('lower') && <ArrowDown size={14} />}
          {respRate.levels.toLowerCase().includes('higher') && <ArrowUp size={14} />}
          <span>{respRate.levels}</span>
        </div>
      </div>

      {/* Temperature Card */}
      <div className="vital-card temperature">
        <div className="vital-icon-wrapper">
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="48" cy="48" r="48" fill="white"/>
            <path d="M48 28C44.7 28 42 30.7 42 34V46.6C39.6 48.4 38 51.3 38 54.6C38 60.1 42.5 64.6 48 64.6C53.5 64.6 58 60.1 58 54.6C58 51.3 56.4 48.4 54 46.6V34C54 30.7 51.3 28 48 28ZM48 60.6C44.7 60.6 42 57.9 42 54.6C42 52.8 42.8 51.2 44.1 50.1L45 49.4V34C45 32.3 46.3 31 48 31C49.7 31 51 32.3 51 34V49.4L51.9 50.1C53.2 51.2 54 52.8 54 54.6C54 57.9 51.3 60.6 48 60.6Z" fill="#072635"/>
            <path d="M48 50C46.3431 50 45 51.3431 45 53C45 54.6569 46.3431 56 48 56C49.6569 56 51 54.6569 51 53C51 51.3431 49.6569 50 48 50Z" fill="#FF708B"/>
          </svg>
        </div>
        <div className="vital-label">Temperature</div>
        <div className="vital-value">{temp.value} °F</div>
        <div className="vital-status">
          {temp.levels.toLowerCase().includes('lower') && <ArrowDown size={14} />}
          {temp.levels.toLowerCase().includes('higher') && <ArrowUp size={14} />}
          <span>{temp.levels}</span>
        </div>
      </div>

      {/* Heart Rate Card */}
      <div className="vital-card heart">
        <div className="vital-icon-wrapper">
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="48" cy="48" r="48" fill="white"/>
            <path d="M48 62L46.2 60.36C39.8 54.56 35.5 50.66 35.5 45.86C35.5 41.92 38.6 38.82 42.5 38.82C44.7 38.82 46.8 39.84 48 41.44C49.2 39.84 51.3 38.82 53.5 38.82C57.4 38.82 60.5 41.92 60.5 45.86C60.5 50.66 56.2 54.56 49.8 60.38L48 62Z" fill="#FF6B93"/>
          </svg>
        </div>
        <div className="vital-label">Heart Rate</div>
        <div className="vital-value">{heartRate.value} bpm</div>
        <div className="vital-status">
          {heartRate.levels.toLowerCase().includes('lower') && <ArrowDown size={14} />}
          {heartRate.levels.toLowerCase().includes('higher') && <ArrowUp size={14} />}
          <span>{heartRate.levels}</span>
        </div>
      </div>
    </div>
  );
}
