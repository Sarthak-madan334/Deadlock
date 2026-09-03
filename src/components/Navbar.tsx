'use client';

import { useState } from 'react';

interface NavbarProps {
  subject?: string;
  verdictColor?: 'red' | 'amber' | 'green';
  verdict?: string;
  onNewAnalysis?: () => void;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const TABS = [
  { id: 'warroom', label: 'War Room' },
  { id: 'timeline', label: 'Failure Timeline' },
  { id: 'repair', label: 'Repair Engine' },
  { id: 'comparison', label: 'Future Comparison' },
  { id: 'verdict', label: 'Final Verdict' },
];

export default function Navbar({ subject, verdictColor, verdict, onNewAnalysis, activeTab, onTabChange }: NavbarProps) {
  const chipClass = verdictColor === 'red' ? 'danger' : verdictColor === 'amber' ? 'warning' : 'success';
  const analyzing = !verdict;

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      {/* Top bar & Nav tabs combined */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        padding: '8px 16px 0', borderBottom: '1px solid var(--border)',
        background: 'var(--bg2)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 21, fontWeight: 900, letterSpacing: '-0.03em', color: 'var(--red)', fontFamily: 'var(--mono)' }}>
              DEADLOCK
            </span>
            <span className={`status-chip ${analyzing ? 'danger animate-pulse' : chipClass}`}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    background: analyzing ? 'var(--red)' : verdictColor === 'green' ? 'var(--green)' : verdictColor === 'amber' ? 'var(--amber)' : 'var(--red)',
                    color: 'white', padding: '5px 9px', borderRadius: '12px'
                  }}>
              {verdictColor === 'green' && !analyzing ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              )}
              {analyzing ? 'ANALYZING' : verdict?.toUpperCase()}
            </span>
          </div>
          {onNewAnalysis && (
             <button
               onClick={onNewAnalysis}
               style={{
                 background: 'transparent', border: '1px solid var(--border)',
                 borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)',
                 cursor: 'pointer', transition: 'all 0.2s'
               }}
             >
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
             </button>
           )}
        </div>

        {/* Nav tabs */}
        {onTabChange && (
          <div style={{
            display: 'flex', gap: 16,
            overflowX: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}>
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                style={{
                  padding: '8px 4px', fontSize: 13, fontWeight: 500,
                  color: activeTab === tab.id ? 'var(--text)' : 'var(--text3)',
                  cursor: 'pointer', background: 'transparent', border: 'none',
                  borderBottom: `2px solid ${activeTab === tab.id ? 'var(--red)' : 'transparent'}`,
                  transition: 'all 0.2s', whiteSpace: 'nowrap',
                  minHeight: '44px',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
