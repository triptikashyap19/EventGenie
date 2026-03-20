'use client';

import { useState, useEffect } from 'react';

const STEPS = [
  { label: 'Understanding your event vision', icon: '🔍' },
  { label: 'Searching across India\'s finest venues', icon: '🏰' },
  { label: 'Curating the perfect match', icon: '✨' },
  { label: 'Preparing your royal proposal', icon: '📜' },
];

export default function LoadingAnimation() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const intervals = STEPS.map((_, i) =>
      setTimeout(() => setActiveStep(i), i * 1400)
    );
    return () => intervals.forEach(clearTimeout);
  }, []);

  return (
    <div className="loading-section fade-in">
      <div className="loading-card">
        <div className="loading-orb">
          <div className="loading-orb-inner" />
        </div>
        <div className="loading-title">Discovering India&apos;s finest venues...</div>
        <div className="loading-subtitle">Analyzing your requirements across palaces, resorts & heritage properties</div>
        <div className="loading-steps">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className={`loading-step ${
                i < activeStep ? 'done' : i === activeStep ? 'active' : ''
              }`}
            >
              {i < activeStep ? (
                <span className="step-icon">✓</span>
              ) : i === activeStep ? (
                <span className="step-spinner" />
              ) : (
                <span className="step-icon" style={{ opacity: 0.3 }}>{step.icon}</span>
              )}
              {step.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
