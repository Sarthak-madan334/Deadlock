import { TimelineEvent } from '@/lib/openrouter';

interface TimelineProps {
  timeline: TimelineEvent[];
}

const colorMap = {
  critical: { color: 'var(--red)', dim: 'rgba(255,59,78,0.15)', nodeClass: 'critical' },
  high: { color: 'var(--amber)', dim: 'rgba(245,158,11,0.15)', nodeClass: 'high' },
  medium: { color: 'var(--blue)', dim: 'rgba(59,130,246,0.12)', nodeClass: 'medium' },
  low: { color: 'var(--green)', dim: 'rgba(16,185,129,0.12)', nodeClass: 'low' },
};

export default function Timeline({ timeline }: TimelineProps) {
  return (
    <div>
      {/* Track */}
      <div style={{ position: 'relative', padding: '8px 0', marginBottom: 16 }}>
        {/* Line */}
        <div style={{
          position: 'absolute', left: 12, right: 12, top: '50%',
          height: 1, background: 'linear-gradient(90deg, var(--red), var(--amber), var(--text3))',
          transform: 'translateY(-50%)', zIndex: 0, marginTop: 4
        }} />
        <div style={{ display: 'flex', position: 'relative', zIndex: 1 }}>
          {timeline.map((t, i) => {
            const c = colorMap[t.severity] || colorMap.low;
            return (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  border: `2px solid ${c.color}`, background: 'var(--bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9, fontFamily: 'var(--mono)', fontWeight: 700,
                  color: c.color, cursor: 'pointer', transition: 'all 0.2s', marginBottom: 8,
                  boxShadow: t.severity === 'critical' ? `0 0 8px rgba(255,59,78,0.4)` : undefined
                }}>
                  {i + 1}
                </div>
                <div style={{ fontSize: 10, fontFamily: 'var(--mono)', color: 'var(--text3)', textAlign: 'center' }}>
                  {t.month}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Events */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 24
      }}>
        {timeline.map((t, i) => {
          const c = colorMap[t.severity] || colorMap.low;
          return (
            <div key={i} style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 'var(--rad)', padding: 14,
              animation: `slideIn 0.4s ease ${i * 0.1}s both`
            }}>
              <span style={{
                fontSize: 10, fontFamily: 'var(--mono)', padding: '2px 8px',
                borderRadius: 4, display: 'inline-block', marginBottom: 8,
                background: c.dim, color: c.color, border: `1px solid ${c.color}33`
              }}>
                {t.month}
              </span>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, color: 'var(--text)' }}>
                {t.title}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>
                {t.description}
              </div>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes slideIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}
