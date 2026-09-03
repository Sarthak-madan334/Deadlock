import { NextRequest, NextResponse } from 'next/server';
import { SYSTEM_PROMPT, getFallbackData, AnalysisResult } from '@/lib/openrouter';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const plan = typeof body.plan === 'string' ? body.plan.trim() : '';

  if (!plan) {
    return NextResponse.json({ error: 'Missing plan' }, { status: 400 });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.warn('GROQ_API_KEY not set — returning fallback data');
    return NextResponse.json(getFallbackData(plan));
  }

  try {
    // Groq — free tier, no credit card, ultra fast
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        max_tokens: 2800,
        temperature: 0.7,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: `Evaluate this exact business idea. Every agent, score, timeline event, repair, and recommendation must refer to the idea below, not a generic startup. Business idea: ${plan}` },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Groq API error ${response.status}: ${err}`);
    }

    const data = await response.json();
    const text: string = data.choices?.[0]?.message?.content ?? '';
    const clean = text.replace(/```json|```/g, '').trim();
    const result: AnalysisResult = JSON.parse(clean);
    if (!Number.isInteger(result.riskScore) || !Array.isArray(result.agents) || result.agents.length < 5 || !result.verdict) {
      throw new Error('Groq returned incomplete analysis JSON');
    }
    return NextResponse.json(result);
  } catch (err) {
    console.error('Analysis error:', err);
    return NextResponse.json(getFallbackData(plan));
  }
}
