# TechCare - Patient Data Dashboard (Coalition Technologies FED Skills Test)

A responsive single-page web application built with **React**, **Vite**, **Chart.js**, and **Vanilla CSS** for the Coalition Technologies Front-End Engineering skills test. The application converts the provided Adobe XD template into interactive HTML/CSS/React components powered by real-time data fetched from the Coalition Technologies Patient Data API.

---

## 🌟 Key Features

- **Adobe XD Pixel-Perfect Layout**: Designed to mirror the Adobe XD mockup, utilizing Google Font **Manrope**, design tokens, custom cards, and layout grids.
- **Dynamic API Authentication**: Automatically encrypts Basic Auth credentials (`coalition:skills-test`) at runtime using JavaScript's `btoa` function as specified in the test requirements.
- **Patient Scoped Data (Jessica Taylor)**: Dynamically populates Jessica Taylor's medical metrics, blood pressure chart, vital cards, diagnostic list, contact demographics, and lab results.
- **Chart.js Spline Visualization**: Dual line graph plotting Systolic (`#E66FD2`) and Diastolic (`#8C6FE6`) blood pressure readings over 6 months with custom hover tooltips and readout status panels.
- **Interactive Navigation Bar**: Functional navigation header allowing seamless switching between **Overview**, **Patients** (Default Dashboard), **Schedule**, **Message**, and **Transactions** views.
- **Patient Selection Sidebar**: Searchable sidebar listing all patients from the API with Jessica Taylor highlighted as the active patient.

---

## 🛠️ Technology Stack

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Visualization**: Chart.js 4 & `react-chartjs-2`
- **Iconography**: Lucide React & Custom SVG graphics
- **Styling**: Vanilla CSS (CSS Grid, Flexbox, Design System Tokens, CSS variables)
- **Typography**: `Manrope` (Weights: 400, 500, 600, 700, 800)

---

## 📁 Project Structure

```text
├── dist/                      # Compiled production distribution (includes index.html)
├── src/
│   ├── components/
│   │   ├── Header.jsx         # App top navigation bar
│   │   ├── PatientSidebar.jsx # Left sidebar patient list
│   │   ├── BloodPressureChart.jsx # Chart.js blood pressure spline chart & summary
│   │   ├── VitalCards.jsx     # Respiratory rate, Temperature, Heart rate cards
│   │   ├── DiagnosticList.jsx # Diagnostic problems table
│   │   ├── PatientProfile.jsx # Demographics, contact info, DOB & profile picture
│   │   └── LabResults.jsx     # Lab test results download list
│   ├── services/
│   │   └── api.js             # Basic Auth API client for Coalition Patient API
│   ├── App.jsx                # Main application component & tab state
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles, variables, typography, and responsive layout
├── index.html                 # HTML shell template
├── package.json               # NPM package configuration
├── vite.config.js             # Vite configuration
├── coalition_submission.zip   # Final zip package containing source files + build output
└── README.md                  # Documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v16+ recommended) and **npm** installed on your system.

### 1. Installation

Clone or extract the repository files into your desired directory and install the dependencies:

```bash
npm install
```

### 2. Running Development Server

Start the Vite local development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

### 3. Production Build

To compile the production build (which outputs `dist/index.html` and bundled assets):

```bash
npm run build
```

### 4. Preview Production Build

To preview the built production site locally:

```bash
npm run preview
```

Navigate to `http://localhost:4173`.

---

## 🔐 API Integration Details

- **Endpoint**: `https://fedskillstest.coalitiontechnologies.workers.dev`
- **HTTP Method**: `GET`
- **Authentication**: Basic Auth (`btoa('coalition:skills-test')`)
- **Header**: `Authorization: Basic Y29hbGl0aW9uOnNraWxscy10ZXN0` (Generated dynamically at runtime)
