import { AnalysisAgent } from '@/lib/openrouter';

interface AgentCardProps {
  agent: AnalysisAgent;
  delay?: number;
}

export default function AgentCard({ agent, delay = 0 }: AgentCardProps) {
  const sevClass =
    agent.severity === 'CRITICAL' ? 'sev-critical' :
    agent.severity === 'HIGH' ? 'sev-high' :
    agent.severity === 'MEDIUM' ? 'sev-medium' : 'sev-low';

  const impactColor =
    agent.impact >= 80 ? 'var(--red)' :
    agent.impact >= 60 ? 'var(--amber)' :
    agent.impact >= 40 ? 'var(--blue)' : 'var(--green)';

  return (
    <div style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 'var(--rad-lg)', overflow: 'hidden',
      transition: 'border-color 0.2s, transform 0.2s',
      animation: `slideIn 0.4s ease ${delay}s both`, cursor: 'pointer',
    }}
    onMouseOver={e => {
      (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-bright)';
      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
    }}
    onMouseOut={e => {
      (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
      (e.currentTarget as HTMLDivElement).style.transform = '';
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 16px', borderBottom: '1px solid var(--border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 600 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 6, background: agent.iconBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14
          }}>
            {agent.icon}
          </div>
          <span>{agent.name}</span>
        </div>
        <span className={`severity-pill ${sevClass}`} style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '0.08em',
          textTransform: 'uppercase', padding: '3px 8px', borderRadius: 4
        }}>
          {agent.severity}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: '14px 16px' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 8, lineHeight: 1.4 }}>
          {agent.threatTitle}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 12 }}>
          {agent.reasoning}
        </div>

        {/* Impact bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11, color: 'var(--text3)', marginTop: 8 }}>
          <span>Impact</span>
          <div style={{ flex: 1, height: 3, background: 'var(--border)', borderRadius: 100, overflow: 'hidden' }}>
            <div className="impact-fill" style={{ '--target': `${agent.impact}%`, background: impactColor } as React.CSSProperties} />
          </div>
          <span style={{ minWidth: 28, textAlign: 'right' }}>{agent.impact}%</span>
        </div>

        {/* Confidence */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginTop: 8, paddingTop: 10, borderTop: '1px solid var(--border)', fontSize: 11
        }}>
          <span style={{ color: 'var(--text3)', fontFamily: 'var(--mono)' }}>Confidence</span>
          <span style={{ color: 'var(--text2)', fontFamily: 'var(--mono)' }}>{agent.confidence}</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes progress { from{width:0%} to{width:var(--target)} }
      `}</style>
    </div>
  );
}
