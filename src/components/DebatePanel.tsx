'use client';

import { useEffect, useRef } from 'react';

interface DebatePanelProps {
  onComplete: () => void;
}

const LOADING_STEPS = [
  { id: 'planner', label: 'Planner Agent', msg: 'Planner Agent mapping threat surface...', pct: 10 },
  { id: 'investor', label: 'Investor Agent', msg: 'Investor Agent analyzing unit economics...', pct: 22 },
  { id: 'customer', label: 'Customer Agent', msg: 'Customer Agent simulating churn signals...', pct: 34 },
  { id: 'competitor', label: 'Competitor Agent', msg: 'Competitor Agent scanning market threats...', pct: 46 },
  { id: 'engineer', label: 'Engineer Agent', msg: 'Engineer Agent reviewing technical debt...', pct: 58 },
  { id: 'legal', label: 'Legal Agent', msg: 'Legal Agent scanning regulatory exposure...', pct: 68 },
  { id: 'ops', label: 'Operations Agent', msg: 'Operations Agent stress-testing supply chain...', pct: 78 },
  { id: 'devil', label: "Devil's Advocate", msg: "Devil's Advocate challenging all conclusions...", pct: 89 },
  { id: 'judge', label: 'Judge Agent', msg: 'Judge Agent rendering final assessment...', pct: 97 },
];

export default function DebatePanel({ onComplete }: DebatePanelProps) {
  const statesRef = useRef<Record<string, 'idle' | 'active' | 'done'>>({});
  const progressRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize states
    LOADING_STEPS.forEach(s => { statesRef.current[s.id] = 'idle'; });

    let step = 0;
    let timeout: ReturnType<typeof setTimeout>;

    function nextStep() {
      if (step >= LOADING_STEPS.length) {
        if (progressRef.current) progressRef.current.style.width = '100%';
        timeout = setTimeout(onComplete, 500);
        return;
      }

      const s = LOADING_STEPS[step];

      // Update active/done states
      if (step > 0) statesRef.current[LOADING_STEPS[step - 1].id] = 'done';
      statesRef.current[s.id] = 'active';

      // Update DOM directly for performance
      LOADING_STEPS.forEach(ls => {
        const el = containerRef.current?.querySelector(`[data-agent="${ls.id}"]`) as HTMLDivElement;
        if (!el) return;
        const dot = el.querySelector('.agent-dot') as HTMLDivElement;
        const state = statesRef.current[ls.id];
        el.style.color = state === 'done' ? 'var(--text2)' : state === 'active' ? 'var(--text)' : 'var(--text3)';
        el.style.borderColor = state === 'done' ? 'rgba(16,185,129,0.2)' : state === 'active' ? 'rgba(255,59,78,0.3)' : 'var(--border)';
        el.style.background = state === 'active' ? 'var(--red-dim)' : 'var(--bg2)';
        if (dot) {
          dot.style.background = state === 'done' ? 'var(--green)' : state === 'active' ? 'var(--red)' : 'var(--text3)';
          dot.style.animation = state === 'active' ? 'pulse 0.8s ease infinite' : 'none';
        }
      });

      if (progressRef.current) progressRef.current.style.width = s.pct + '%';
      if (statusRef.current) statusRef.current.textContent = s.msg;

      step++;
      timeout = setTimeout(nextStep, 600 + Math.random() * 400);
    }

    nextStep();
    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)'
    }}>
      <div style={{ textAlign: 'center', maxWidth: 480, padding: '2rem', width: '100%' }}>
        <div style={{
          fontSize: 13, fontFamily: 'var(--mono)', color: 'var(--red)',
          letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '3rem',
          animation: 'pulse 1.5s ease infinite'
        }}>
          ⬡ Initializing DEADLOCK Analysis
        </div>

        <div ref={containerRef} style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: '2rem'
        }}>
          {LOADING_STEPS.map(s => (
            <div key={s.id} data-agent={s.id} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px',
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 'var(--rad)', fontSize: 12, color: 'var(--text3)',
              transition: 'all 0.3s', textAlign: 'left'
            }}>
              <div className="agent-dot" style={{
                width: 8, height: 8, borderRadius: '50%', background: 'var(--text3)', flexShrink: 0
              }} />
              {s.label}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 100, height: 4, overflow: 'hidden', marginBottom: '1rem'
        }}>
          <div ref={progressRef} style={{
            height: '100%', background: 'var(--red)', borderRadius: 100,
            transition: 'width 0.3s ease', width: '0%',
            boxShadow: '0 0 8px rgba(255,59,78,0.5)'
          }} />
        </div>

        <div ref={statusRef} style={{ fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--text3)' }}>
          Connecting to agent network...
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </div>
  );
}
