import { AnalysisResult } from '@/lib/openrouter';

interface VerdictPanelProps {
  data: AnalysisResult;
}

export default function VerdictPanel({ data }: VerdictPanelProps) {
  const vc = data.verdictColor;
  const color = vc === 'red' ? 'var(--red)' : vc === 'amber' ? 'var(--amber)' : 'var(--green)';
  const colorDim = vc === 'red' ? 'var(--red-dim)' : vc === 'amber' ? 'var(--amber-dim)' : 'var(--green-dim)';
  const colorBorder = vc === 'red' ? 'rgba(255,59,78,0.3)' : vc === 'amber' ? 'rgba(245,158,11,0.3)' : 'rgba(16,185,129,0.3)';

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', textAlign: 'center', padding: '48px 24px', minHeight: 500
    }}>
      <div style={{
        display: 'inline-block', fontSize: 11, fontFamily: 'var(--mono)',
        letterSpacing: '0.15em', textTransform: 'uppercase', padding: '6px 16px',
        borderRadius: 100, marginBottom: '1.5rem',
        background: colorDim, color, border: `1px solid ${colorBorder}`
      }}>
        ⬡ DEADLOCK ANALYSIS COMPLETE
      </div>

      <div style={{
        fontSize: 'clamp(48px, 8vw, 80px)', fontWeight: 900, letterSpacing: '-0.03em',
        lineHeight: 1, marginBottom: '1rem', color, animation: 'glitch 5s infinite'
      }}>
        {data.verdict.toUpperCase()}
      </div>

      <div style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 480, lineHeight: 1.7, marginBottom: '2.5rem' }}>
        {data.verdictSummary}
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16,
        width: '100%', maxWidth: 640, textAlign: 'left', marginBottom: 24
      }}>
        {/* Failures */}
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--rad-lg)', padding: 16
        }}>
          <div style={{
            fontSize: 10, fontFamily: 'var(--mono)', textTransform: 'uppercase',
            letterSpacing: '0.12em', marginBottom: 12, color: 'var(--red)'
          }}>
            Top 3 Failure Causes
          </div>
          {data.top3Failures.map((f, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'flex-start', gap: 8,
              fontSize: 12, color: 'var(--text2)', lineHeight: 1.5, marginBottom: 8
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--red)', marginTop: 4, flexShrink: 0 }} />
              <span>{f}</span>
            </div>
          ))}
        </div>

        {/* Improvements */}
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--rad-lg)', padding: 16
        }}>
          <div style={{
            fontSize: 10, fontFamily: 'var(--mono)', textTransform: 'uppercase',
            letterSpacing: '0.12em', marginBottom: 12, color: 'var(--green)'
          }}>
            Top 3 Improvements
          </div>
          {data.top3Improvements.map((imp, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'flex-start', gap: 8,
              fontSize: 12, color: 'var(--text2)', lineHeight: 1.5, marginBottom: 8
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', marginTop: 4, flexShrink: 0 }} />
              <span>{imp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Final Recommendation */}
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: 'var(--rad-lg)', padding: '18px 20px',
        maxWidth: 640, textAlign: 'left', width: '100%'
      }}>
        <div style={{
          fontSize: 10, fontFamily: 'var(--mono)', textTransform: 'uppercase',
          letterSpacing: '0.12em', color: 'var(--text3)', marginBottom: 8
        }}>
          Final Recommendation
        </div>
        <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7 }}>
          {data.finalRecommendation}
        </div>
      </div>

      <style jsx>{`
        @keyframes glitch {
          0%,100%{transform:none;opacity:1}
          7%{transform:skew(-0.5deg,-0.9deg);opacity:.75}
          10%{transform:none;opacity:1}
          30%{transform:skew(.8deg,-.01deg);opacity:.75}
          35%{transform:none;opacity:1}
        }
      `}</style>
    </div>
  );
}
