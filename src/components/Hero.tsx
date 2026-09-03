'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let animId: number;

    type Particle = { x: number; y: number; vx: number; vy: number; r: number; opacity: number; color: string };
    let particles: Particle[] = [];

    function init() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
      particles = [];
      for (let i = 0; i < 80; i++) {
        particles.push({
          x: Math.random() * canvas!.width,
          y: Math.random() * canvas!.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.4 + 0.1,
          color: Math.random() > 0.85 ? '#ff3b4e' : '#94a3b8',
        });
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas!.width;
        if (p.x > canvas!.width) p.x = 0;
        if (p.y < 0) p.y = canvas!.height;
        if (p.y > canvas!.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = '#94a3b8';
            ctx.globalAlpha = (1 - d / 100) * 0.08;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    }

    init();
    animate();
    const handleResize = () => { init(); };
    window.addEventListener('resize', handleResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', handleResize); };
  }, []);

  const handleRun = () => {
    if (!input.trim()) return;
    sessionStorage.setItem('deadlock_plan', input.trim());
    router.push('/analysis');
  };

  return (
    <div style={{
      position: 'relative', minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'var(--bg)'
    }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Scan line */}
      <div style={{
        position: 'absolute', left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(255,59,78,0.3), transparent)',
        animation: 'scan 8s linear infinite', pointerEvents: 'none'
      }} />

      <div style={{
        position: 'relative', zIndex: 10, textAlign: 'center',
        maxWidth: 720, padding: '2rem', animation: 'fadeIn 1s ease 0.3s both'
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 14px', border: '1px solid rgba(255,59,78,0.3)',
          borderRadius: 100, fontSize: 11, fontWeight: 600, letterSpacing: '0.15em',
          color: 'var(--red)', textTransform: 'uppercase', marginBottom: '2rem',
          background: 'var(--red-dim)', fontFamily: 'var(--mono)'
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--red)', animation: 'pulse 1s ease infinite' }} />
          AI Failure Intelligence System v2.4
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(60px, 11vw, 104px)', fontWeight: 900, lineHeight: 0.95,
          letterSpacing: '-0.04em', marginBottom: '1.5rem', animation: 'glitch 4s 1s infinite'
        }}>
          DEAD<span style={{ color: 'var(--red)' }}>LOCK</span>
        </h1>

        <p style={{
          fontSize: 16, color: 'var(--text2)', lineHeight: 1.7,
          maxWidth: 480, margin: '0 auto 2.5rem', fontWeight: 300
        }}>
          Multi-agent threat analysis for business ideas, startups, and strategies. Discover failure before it happens.
        </p>

        {/* Input */}
        <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
          {/* Corner decorations */}
          {[
            { top: -1, left: -1, borderWidth: '2px 0 0 2px' },
            { top: -1, right: -1, borderWidth: '2px 2px 0 0' },
            { bottom: -1, left: -1, borderWidth: '0 0 2px 2px' },
            { bottom: -1, right: -1, borderWidth: '0 2px 2px 0' },
          ].map((s, i) => (
            <div key={i} style={{
              position: 'absolute', width: 12, height: 12,
              borderColor: 'var(--red)', borderStyle: 'solid', opacity: 0.6, ...s
            }} />
          ))}
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) handleRun(); }}
            rows={3}
            placeholder="Describe your business idea, startup plan, career goal, or strategy..."
            style={{
              width: '100%', background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-bright)', borderRadius: 'var(--rad-lg)',
              padding: '18px 24px', fontFamily: 'var(--font)', fontSize: 15,
              color: 'var(--text)', outline: 'none', resize: 'none',
              transition: 'border-color 0.2s, box-shadow 0.2s',
            }}
            onFocus={e => {
              e.target.style.borderColor = 'rgba(255,59,78,0.5)';
              e.target.style.boxShadow = '0 0 0 3px rgba(255,59,78,0.08)';
            }}
            onBlur={e => {
              e.target.style.borderColor = 'var(--border-bright)';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        <button
          onClick={handleRun}
          disabled={loading || !input.trim()}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '16px 36px', background: 'var(--red)', border: 'none',
            borderRadius: 'var(--rad-lg)', color: '#fff', fontFamily: 'var(--font)',
            fontSize: 15, fontWeight: 700, letterSpacing: '0.08em',
            cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s', width: '100%', justifyContent: 'center',
            textTransform: 'uppercase', opacity: loading || !input.trim() ? 0.5 : 1,
          }}
          onMouseOver={e => { if (!loading && input.trim()) { e.currentTarget.style.background = '#ff5566'; e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,59,78,0.3)'; } }}
          onMouseOut={e => { e.currentTarget.style.background = 'var(--red)'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
        >
          ⚡ Run Failure Simulation
        </button>

        <div style={{
          display: 'flex', gap: '2rem', justifyContent: 'center',
          marginTop: '2rem', fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--mono)'
        }}>
          7 AI Agents &nbsp;·&nbsp; <span style={{ color: 'var(--text2)' }}>Multi-Agent Reasoning</span> &nbsp;·&nbsp; Real-time Analysis
        </div>
      </div>

      <style jsx>{`
        @keyframes scan { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
        @keyframes glitch {
          0%,100%{transform:none;opacity:1}
          7%{transform:skew(-0.5deg,-0.9deg);opacity:.75}
          10%{transform:none;opacity:1}
          30%{transform:skew(.8deg,-.01deg);opacity:.75}
          35%{transform:none;opacity:1}
        }
        textarea::placeholder { color: var(--text3); }
      `}</style>
    </div>
  );
}
