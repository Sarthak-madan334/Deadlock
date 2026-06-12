'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import AgentCard from '@/components/AgentCard';
import DebatePanel from '@/components/DebatePanel';
import Timeline from '@/components/Timeline';
import VerdictPanel from '@/components/VerdictPanel';
import { AnalysisResult } from '@/lib/openrouter';

type Phase = 'loading' | 'analysis';

export default function AnalysisPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('loading');
  const [plan, setPlan] = useState('');
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState('warroom');
  const [loadingDone, setLoadingDone] = useState(false);
  const [apiDone, setApiDone] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem('deadlock_plan');
    if (!stored) { router.replace('/'); return; }
    setPlan(stored);

    // Call API
    fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: stored }),
    })
      .then(r => r.json())
      .then((result: AnalysisResult) => {
        setData(result);
        setApiDone(true);
      })
      .catch(() => setApiDone(true));
  }, [router]);

  // Both loading animation and API must finish before showing analysis
  useEffect(() => {
    if (loadingDone && apiDone && data) {
      setPhase('analysis');
    }
  }, [loadingDone, apiDone, data]);

  const handleLoadingComplete = useCallback(() => {
    setLoadingDone(true);
  }, []);

  if (phase === 'loading') {
    return <DebatePanel onComplete={handleLoadingComplete} />;
  }

  if (!data) return null;

  const criticalHigh = data.agents.filter(a => a.severity === 'CRITICAL' || a.severity === 'HIGH').length;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar
        subject={plan}
        verdictColor={data.verdictColor}
        verdict={data.verdict}
        onNewAnalysis={() => router.push('/')}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div style={{ padding: 24 }}>
        {/* WAR ROOM */}
        {activeTab === 'warroom' && (
          <div className="animate-fadeIn">
            {/* Metrics strip */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 12, marginBottom: 24
            }}>
              {[
                { label: 'Risk Score', value: data.riskScore, sub: 'out of 100', color: 'red' },
                { label: 'Survival Probability', value: data.survivalProbability, sub: '12-month estimate', color: 'amber' },
                { label: 'Confidence Score', value: data.confidenceScore, sub: 'analysis confidence', color: 'blue' },
                { label: 'Threats Found', value: criticalHigh, sub: 'critical + high', color: 'red' },
              ].map(m => (
                <div key={m.label} style={{
                  background: 'var(--bg2)', border: '1px solid var(--border)',
                  borderRadius: 'var(--rad-lg)', padding: '18px 20px', position: 'relative', overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                    background: m.color === 'red' ? 'var(--red)' : m.color === 'amber' ? 'var(--amber)' : 'var(--blue)'
                  }} />
                  <div style={{ fontSize: 10, fontFamily: 'var(--mono)', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8 }}>
                    {m.label}
                  </div>
                  <div style={{
                    fontSize: 36, fontWeight: 700, lineHeight: 1, fontFamily: 'var(--mono)', marginBottom: 4,
                    color: m.color === 'red' ? 'var(--red)' : m.color === 'amber' ? 'var(--amber)' : 'var(--blue)',
                    animation: 'countUp 0.6s ease'
                  }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{m.sub}</div>
                </div>
              ))}
            </div>

            {/* Agent section header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontSize: 12, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text3)' }}>
                Agent Threat Analysis
              </span>
              <span style={{
                fontSize: 11, fontFamily: 'var(--mono)', color: 'var(--text3)',
                background: 'var(--bg3)', border: '1px solid var(--border)',
                padding: '2px 8px', borderRadius: 100
              }}>
                {data.agents.length} / 7 Agents
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 12 }}>
              {data.agents.map((agent, i) => (
                <AgentCard key={agent.name} agent={agent} delay={i * 0.08} />
              ))}
            </div>
          </div>
        )}

        {/* TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="animate-fadeIn">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 12, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text3)' }}>
                Projected Failure Timeline
              </span>
            </div>
            <Timeline timeline={data.timeline} />
          </div>
        )}

        {/* REPAIR ENGINE */}
        {activeTab === 'repair' && (
          <div className="animate-fadeIn">
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontSize: 12, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text3)' }}>
                Repair Engine — Automated Fix Generation
              </span>
            </div>
            {data.repairs.map((r, i) => (
              <div key={i} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 'var(--rad-lg)', overflow: 'hidden', marginBottom: 12,
                animation: `slideIn 0.4s ease ${i * 0.1}s both`
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '14px 16px', borderBottom: '1px solid var(--border)'
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, background: 'var(--green-dim)',
                    border: '1px solid rgba(16,185,129,0.2)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0
                  }}>
                    {r.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{r.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--mono)', marginTop: 2 }}>Automated Fix</div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                  <div style={{ padding: '14px 16px', borderRight: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 10, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8, color: 'var(--red)' }}>
                      Original Issue
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6 }}>{r.issue}</div>
                  </div>
                  <div style={{ padding: '14px 16px' }}>
                    <div style={{ fontSize: 10, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8, color: 'var(--green)' }}>
                      Recommended Fix
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6 }}>{r.fix}</div>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 10,
                      padding: '4px 10px', background: 'var(--green-dim)',
                      border: '1px solid rgba(16,185,129,0.2)', borderRadius: 100,
                      fontSize: 11, color: 'var(--green)', fontFamily: 'var(--mono)'
                    }}>
                      ▲ {r.improvement}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* COMPARISON */}
        {activeTab === 'comparison' && (
          <div className="animate-fadeIn">
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontSize: 12, fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text3)' }}>
                Future State Comparison
              </span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {/* Original */}
              <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--rad-lg)', overflow: 'hidden' }}>
                <div style={{
                  padding: '14px 16px', borderBottom: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                }}>
                  <span style={{ fontSize: 12, fontFamily: 'var(--mono)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text3)' }}>
                    Original Trajectory
                  </span>
                  <span className="status-chip danger">Current Path</span>
                </div>
                <div style={{ padding: 16 }}>
                  {Object.entries(data.comparison.original).map(([label, val]) => (
                    <div key={label} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '10px 0', borderBottom: '1px solid var(--border)'
                    }}>
                      <span style={{ fontSize: 12, color: 'var(--text2)' }}>
                        {label === 'successProbability' ? 'Success Probability' :
                         label === 'riskScore' ? 'Risk Score' :
                         label === 'timeToFailure' ? 'Time to Failure' :
                         label === 'costImpact' ? 'Cost Impact' :
                         label === 'burnRate' ? 'Runway' : 'Team Retention'}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--mono)', color: 'var(--red)' }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Repaired */}
              <div style={{ background: 'var(--bg2)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 'var(--rad-lg)', overflow: 'hidden' }}>
                <div style={{
                  padding: '14px 16px', borderBottom: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                }}>
                  <span style={{ fontSize: 12, fontFamily: 'var(--mono)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--green)' }}>
                    Repaired Future
                  </span>
                  <span className="status-chip success">After Fixes</span>
                </div>
                <div style={{ padding: 16 }}>
                  {Object.entries(data.comparison.repaired).map(([label, val]) => (
                    <div key={label} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '10px 0', borderBottom: '1px solid var(--border)'
                    }}>
                      <span style={{ fontSize: 12, color: 'var(--text2)' }}>
                        {label === 'successProbability' ? 'Success Probability' :
                         label === 'riskScore' ? 'Risk Score' :
                         label === 'timeToFailure' ? 'Time to Failure' :
                         label === 'costImpact' ? 'Cost Impact' :
                         label === 'burnRate' ? 'Runway' : 'Team Retention'}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 700, fontFamily: 'var(--mono)', color: 'var(--green)' }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VERDICT */}
        {activeTab === 'verdict' && (
          <div className="animate-fadeIn">
            <VerdictPanel data={data} />
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes countUp { from{opacity:0;transform:scale(0.8)} to{opacity:1;transform:scale(1)} }
        @keyframes slideIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}
