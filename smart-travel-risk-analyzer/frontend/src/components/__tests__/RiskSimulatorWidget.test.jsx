import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import RiskSimulatorWidget from '../RiskSimulatorWidget';

describe('RiskSimulatorWidget Component', () => {
  it('renders simulator header and default destination Bengaluru', () => {
    render(<RiskSimulatorWidget />);
    expect(screen.getByText(/Real-Time Risk Calculation Playground/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Bengaluru/i).length).toBeGreaterThan(0);
  });

  it('switches selected destination when clicked', () => {
    render(<RiskSimulatorWidget />);
    const tokyoBtn = screen.getByText('Tokyo');
    fireEvent.click(tokyoBtn);
    expect(screen.getByText(/VERY LOW RISK/i)).toBeInTheDocument();
  });

  it('toggles traveler profile mode between Solo and Business', () => {
    render(<RiskSimulatorWidget />);
    const businessBtn = screen.getByRole('button', { name: /Business Trip/i });
    fireEvent.click(businessBtn);
    expect(screen.getByText(/Business Delegation/i)).toBeInTheDocument();
  });
});
