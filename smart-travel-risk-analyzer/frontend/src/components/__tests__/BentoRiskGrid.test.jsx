import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BentoRiskGrid from '../BentoRiskGrid';

describe('BentoRiskGrid Component', () => {
  it('renders the 6-Vector Risk Intelligence heading', () => {
    render(<BentoRiskGrid />);
    expect(screen.getByText(/6-Vector Risk Intelligence/i)).toBeInTheDocument();
    expect(screen.getByText(/Comprehensive Risk Evaluation Architecture/i)).toBeInTheDocument();
  });

  it('renders key risk vector evaluation cards', () => {
    render(<BentoRiskGrid />);
    expect(screen.getByText(/Security & Civil Threat Detection/i)).toBeInTheDocument();
    expect(screen.getByText(/Extreme Weather & Hazards/i)).toBeInTheDocument();
    expect(screen.getByText(/Healthcare & Medical Readiness/i)).toBeInTheDocument();
    expect(screen.getByText(/Transit & Transport Safety/i)).toBeInTheDocument();
    expect(screen.getByText(/Emergency Hotlines & Dispatch/i)).toBeInTheDocument();
  });
});
