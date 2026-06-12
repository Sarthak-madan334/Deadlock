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
      {/* Top bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 24px', borderBottom: '1px solid var(--border)',
        background: 'var(--bg2)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 900, letterSpacing: '-0.02em', color: 'var(--red)', fontFamily: 'var(--mono)' }}>
            DEADLOCK
          </span>
          <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
          {subject && (
            <span style={{
              fontSize: 12, fontFamily: 'var(--mono)', color: 'var(--text2)',
              maxWidth: 320, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              textTransform: 'uppercase', letterSpacing: '0.1em'
            }}>
              {subject.length > 60 ? subject.substring(0, 60) + '...' : subject}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={`status-chip ${analyzing ? 'danger animate-pulse' : chipClass}`}>
            ● {analyzing ? 'ANALYZING' : verdict?.toUpperCase()}
          </span>
          {onNewAnalysis && (
            <button
              onClick={onNewAnalysis}
              style={{
                background: 'transparent', border: '1px solid var(--border)',
                borderRadius: 6, padding: '6px 12px', color: 'var(--text3)',
                cursor: 'pointer', fontSize: 12, transition: 'all 0.2s', fontFamily: 'var(--font)'
              }}
              onMouseOver={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseOut={e => (e.currentTarget.style.color = 'var(--text3)')}
            >
              New Analysis
            </button>
          )}
        </div>
      </div>

      {/* Nav tabs */}
      {onTabChange && (
        <div style={{
          display: 'flex', gap: 2, padding: '0 24px',
          borderBottom: '1px solid var(--border)', background: 'var(--bg2)',
          overflowX: 'auto',
        }}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              style={{
                padding: '12px 18px', fontSize: 12, fontWeight: 500,
                color: activeTab === tab.id ? 'var(--text)' : 'var(--text3)',
                cursor: 'pointer', background: 'transparent', border: 'none',
                borderBottom: `2px solid ${activeTab === tab.id ? 'var(--red)' : 'transparent'}`,
                transition: 'all 0.2s', whiteSpace: 'nowrap', letterSpacing: '0.03em',
                fontFamily: 'var(--font)',
              }}
              onMouseOver={e => { if (activeTab !== tab.id) e.currentTarget.style.color = 'var(--text2)'; }}
              onMouseOut={e => { if (activeTab !== tab.id) e.currentTarget.style.color = 'var(--text3)'; }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
