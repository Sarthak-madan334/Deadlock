import { NextRequest, NextResponse } from 'next/server';
import { SYSTEM_PROMPT, getFallbackData, AnalysisResult } from '@/lib/openrouter';

export async function POST(req: NextRequest) {
  const { plan } = await req.json();

  if (!plan || typeof plan !== 'string') {
    return NextResponse.json({ error: 'Missing plan' }, { status: 400 });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.warn('GROQ_API_KEY not set — returning fallback data');
    return NextResponse.json(getFallbackData());
  }

  try {
    // Groq — free tier, no credit card, ultra fast
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 4000,
        temperature: 0.9,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: `Analyze this plan with maximum critical rigor: "${plan}"` },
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
    return NextResponse.json(result);
  } catch (err) {
    console.error('Analysis error:', err);
    return NextResponse.json(getFallbackData());
  }
}
