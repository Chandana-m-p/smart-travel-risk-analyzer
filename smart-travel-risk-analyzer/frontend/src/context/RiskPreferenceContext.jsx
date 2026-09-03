import React, { createContext, useContext, useState, useEffect } from 'react';

const RiskPreferenceContext = createContext();

export function RiskPreferenceProvider({ children }) {
  const [isLowDensityLowRisk, setIsLowDensityLowRisk] = useState(() => {
    const saved = localStorage.getItem('smart_travel_risk_preference');
    return saved === 'LOW_DENSITY_LOW_RISK';
  });

  useEffect(() => {
    if (isLowDensityLowRisk) {
      localStorage.setItem('smart_travel_risk_preference', 'LOW_DENSITY_LOW_RISK');
    } else {
      localStorage.setItem('smart_travel_risk_preference', 'STANDARD');
    }
  }, [isLowDensityLowRisk]);

  const toggleLowDensityLowRisk = () => {
    setIsLowDensityLowRisk(prev => !prev);
  };

  const filterDestinationsByPreference = (destinations, calcScoreFn) => {
    if (!isLowDensityLowRisk) return destinations;
    return destinations.filter(d => {
      const score = calcScoreFn(d.riskData);
      // Low Risk threshold <= 45
      return score <= 45;
    });
  };

  return (
    <RiskPreferenceContext.Provider
      value={{
        isLowDensityLowRisk,
        setIsLowDensityLowRisk,
        toggleLowDensityLowRisk,
        filterDestinationsByPreference
      }}
    >
      {children}
    </RiskPreferenceContext.Provider>
  );
}

export function useRiskPreference() {
  const context = useContext(RiskPreferenceContext);
  if (!context) {
    throw new Error('useRiskPreference must be used within a RiskPreferenceProvider');
  }
  return context;
}
