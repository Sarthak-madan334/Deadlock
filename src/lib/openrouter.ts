export interface AnalysisAgent {
  name: string;
  icon: string;
  iconBg: string;
  threatTitle: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  impact: number;
  reasoning: string;
  confidence: string;
}

export interface TimelineEvent {
  month: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
}

export interface RepairItem {
  icon: string;
  title: string;
  issue: string;
  fix: string;
  improvement: string;
}

export interface ComparisonData {
  original: {
    successProbability: string;
    riskScore: string;
    timeToFailure: string;
    costImpact: string;
    burnRate: string;
    teamRetention: string;
  };
  repaired: {
    successProbability: string;
    riskScore: string;
    timeToFailure: string;
    costImpact: string;
    burnRate: string;
    teamRetention: string;
  };
}

export interface AnalysisResult {
  riskScore: number;
  survivalProbability: string;
  confidenceScore: string;
  verdict: string;
  verdictColor: 'red' | 'amber' | 'green';
  verdictSummary: string;
  agents: AnalysisAgent[];
  timeline: TimelineEvent[];
  repairs: RepairItem[];
  comparison: ComparisonData;
  top3Failures: string[];
  top3Improvements: string[];
  finalRecommendation: string;
}

export const SYSTEM_PROMPT = `You are DEADLOCK, an elite multi-agent AI failure intelligence system. Analyze the exact one-line business idea supplied by the user. Do not reuse a previous answer, demo text, or generic startup risks.

First extract the specific customer, product, business model, acquisition channel, geography, constraints, and maturity signals from the line. Then score only what is supported by that line. If information is missing, mark it as an assumption and lower confidence rather than inventing facts. Reward evidence such as paying customers, retention, revenue, pilots, narrow scope, and profitability. Penalize regulation, safety-critical claims, dependency concentration, unclear demand, high capital needs, and weak differentiation. Make every agent, timeline event, repair, comparison value, and final recommendation specific to the submitted idea.

Return ONLY valid JSON (no markdown, no explanation, no code fences) with this exact structure:
{
  "riskScore": <integer 1-100, be realistic and harsh>,
  "survivalProbability": "<X%>",
  "confidenceScore": "<X%>",
  "verdict": <"High Risk" | "Moderate Risk" | "Promising" | "Critical Failure Risk">,
  "verdictColor": <"red" | "amber" | "green">,
  "verdictSummary": "<2-3 sentence cinematic summary of the overall prognosis>",
  "agents": [
    {
      "name": "Investor",
      "icon": "💰",
      "iconBg": "rgba(245,158,11,0.15)",
      "threatTitle": "<specific threat title>",
      "severity": <"CRITICAL" | "HIGH" | "MEDIUM" | "LOW">,
      "impact": <integer 1-100>,
      "reasoning": "<2-3 sentences of hard-hitting analysis>",
      "confidence": "<XX%>"
    },
    {
      "name": "Customer",
      "icon": "👥",
      "iconBg": "rgba(59,130,246,0.12)",
      "threatTitle": "<specific threat>",
      "severity": <"CRITICAL" | "HIGH" | "MEDIUM" | "LOW">,
      "impact": <integer 1-100>,
      "reasoning": "<2-3 sentences>",
      "confidence": "<XX%>"
    },
    {
      "name": "Competitor",
      "icon": "⚔️",
      "iconBg": "rgba(139,92,246,0.15)",
      "threatTitle": "<specific threat>",
      "severity": <"CRITICAL" | "HIGH" | "MEDIUM" | "LOW">,
      "impact": <integer 1-100>,
      "reasoning": "<2-3 sentences>",
      "confidence": "<XX%>"
    },
    {
      "name": "Engineer",
      "icon": "⚙️",
      "iconBg": "rgba(6,182,212,0.1)",
      "threatTitle": "<specific threat>",
      "severity": <"CRITICAL" | "HIGH" | "MEDIUM" | "LOW">,
      "impact": <integer 1-100>,
      "reasoning": "<2-3 sentences>",
      "confidence": "<XX%>"
    },
    {
      "name": "Legal",
      "icon": "⚖️",
      "iconBg": "rgba(245,158,11,0.15)",
      "threatTitle": "<specific threat>",
      "severity": <"CRITICAL" | "HIGH" | "MEDIUM" | "LOW">,
      "impact": <integer 1-100>,
      "reasoning": "<2-3 sentences>",
      "confidence": "<XX%>"
    },
    {
      "name": "Operations",
      "icon": "🔧",
      "iconBg": "rgba(16,185,129,0.12)",
      "threatTitle": "<specific threat>",
      "severity": <"CRITICAL" | "HIGH" | "MEDIUM" | "LOW">,
      "impact": <integer 1-100>,
      "reasoning": "<2-3 sentences>",
      "confidence": "<XX%>"
    },
    {
      "name": "Devil's Advocate",
      "icon": "👁",
      "iconBg": "rgba(255,59,78,0.15)",
      "threatTitle": "<the most contrarian, unexpected threat>",
      "severity": <"CRITICAL" | "HIGH" | "MEDIUM" | "LOW">,
      "impact": <integer 1-100>,
      "reasoning": "<2-3 sentences of contrarian, counter-intuitive analysis that challenges all other agent conclusions>",
      "confidence": "<XX%>"
    }
  ],
  "timeline": [
    {"month": "Month 1", "severity": "medium", "title": "<event>", "description": "<what happens and why>"},
    {"month": "Month 3", "severity": "high", "title": "<event>", "description": "<what happens>"},
    {"month": "Month 6", "severity": "critical", "title": "<event>", "description": "<what happens>"},
    {"month": "Month 12", "severity": "high", "title": "<event>", "description": "<what happens>"}
  ],
  "repairs": [
    {
      "icon": "🛡",
      "title": "<repair area>",
      "issue": "<original problem, 1-2 sentences>",
      "fix": "<recommended fix, 1-2 sentences>",
      "improvement": "<+XX% [metric]>"
    },
    {
      "icon": "⚡",
      "title": "<repair area>",
      "issue": "<original problem>",
      "fix": "<recommended fix>",
      "improvement": "<+XX% [metric]>"
    },
    {
      "icon": "🔬",
      "title": "<repair area>",
      "issue": "<original problem>",
      "fix": "<recommended fix>",
      "improvement": "<+XX% [metric]>"
    },
    {
      "icon": "💡",
      "title": "<repair area>",
      "issue": "<original problem>",
      "fix": "<recommended fix>",
      "improvement": "<+XX% [metric]>"
    }
  ],
  "comparison": {
    "original": {
      "successProbability": "<XX%>",
      "riskScore": "<integer>",
      "timeToFailure": "<timeframe>",
      "costImpact": "<$amount or description>",
      "burnRate": "<timeframe>",
      "teamRetention": "<XX%>"
    },
    "repaired": {
      "successProbability": "<XX%>",
      "riskScore": "<integer>",
      "timeToFailure": "<timeframe>",
      "costImpact": "<$amount or description>",
      "burnRate": "<timeframe>",
      "teamRetention": "<XX%>"
    }
  },
  "top3Failures": ["<cause 1>", "<cause 2>", "<cause 3>"],
  "top3Improvements": ["<improvement 1>", "<improvement 2>", "<improvement 3>"],
  "finalRecommendation": "<2-3 sentence final recommendation, direct and actionable>"
}`;

export function getFallbackData(plan = ''): AnalysisResult {
  const normalizedPlan = plan.toLowerCase();
  const has = (...terms: string[]) => terms.some(term => normalizedPlan.includes(term));

  // Keep the offline experience useful when the LLM request is unavailable.
  // These signals are intentionally transparent and deterministic, rather than
  // returning the same demo analysis for every submitted plan.
  const signals = [
    has('health', 'medical', 'therapy', 'diagnos', 'patient') ? 14 : 0,
    has('fintech', 'bank', 'payment', 'loan', 'crypto', 'investment') ? 12 : 0,
    has('teen', 'minor', 'child', 'kids', 'student') ? 10 : 0,
    has('subscription', 'monthly', 'saas') ? 5 : 0,
    has('marketplace', 'platform', 'network') ? 4 : 0,
    has('hardware', 'device', 'manufactur', 'supply chain', 'inventory') ? 9 : 0,
    has('education', 'school', 'course', 'learning') ? 5 : 0,
    has('regulated', 'compliance', 'legal', 'government') ? 8 : 0,
    has('viral', 'social', 'community') ? 3 : 0,
    has('enterprise', 'b2b', 'business') ? -4 : 0,
    has('pilot', 'validated', 'revenue', 'paying customers', 'customers') ? -7 : 0,
  ];
  const riskScore = Math.max(18, Math.min(96, 58 + signals.reduce((sum, value) => sum + value, 0)));
  const survival = Math.max(8, 100 - riskScore + 6);
  const confidence = Math.min(94, 68 + Math.min(20, Math.floor(normalizedPlan.length / 80)));
  const verdict = riskScore >= 78 ? 'Critical Failure Risk' : riskScore >= 58 ? 'High Risk' : riskScore >= 38 ? 'Moderate Risk' : 'Promising';
  const verdictColor = riskScore >= 58 ? 'red' : riskScore >= 38 ? 'amber' : 'green';

  const result: AnalysisResult = {
    riskScore: 72,
    survivalProbability: "34%",
    confidenceScore: "81%",
    verdict: "High Risk",
    verdictColor: "red",
    verdictSummary: "This plan carries substantial execution risk across multiple dimensions. Market entry timing, capital efficiency, and competitive moat are primary concerns that threaten long-term viability.",
    agents: [
      { name: "Investor", icon: "💰", iconBg: "rgba(245,158,11,0.15)", threatTitle: "Insufficient unit economics model", severity: "HIGH", impact: 78, reasoning: "The plan lacks a clear path to profitability. Customer acquisition costs appear underestimated and lifetime value projections are overly optimistic given typical market dynamics.", confidence: "79%" },
      { name: "Customer", icon: "👥", iconBg: "rgba(59,130,246,0.12)", threatTitle: "Unvalidated demand assumptions", severity: "CRITICAL", impact: 89, reasoning: "Target customer pain points are assumed rather than validated. Early churn risk is high without strong onboarding and retention mechanisms built from day one.", confidence: "84%" },
      { name: "Competitor", icon: "⚔️", iconBg: "rgba(139,92,246,0.15)", threatTitle: "Incumbent response underestimated", severity: "HIGH", impact: 73, reasoning: "Established players have significant capital to respond aggressively. Without a defensible moat, market share gains will be temporary and costly to maintain.", confidence: "76%" },
      { name: "Engineer", icon: "⚙️", iconBg: "rgba(6,182,212,0.1)", threatTitle: "Technical scaling constraints", severity: "MEDIUM", impact: 62, reasoning: "The architecture will face scaling challenges at 10x growth. Technical debt accumulation in year one will significantly slow feature velocity when competition intensifies.", confidence: "71%" },
      { name: "Legal", icon: "⚖️", iconBg: "rgba(245,158,11,0.15)", threatTitle: "Regulatory blind spots", severity: "MEDIUM", impact: 55, reasoning: "Multiple jurisdictional compliance requirements are unaddressed. Regulatory changes in this sector could materially impact unit economics within 18 months.", confidence: "68%" },
      { name: "Operations", icon: "🔧", iconBg: "rgba(16,185,129,0.12)", threatTitle: "Supply chain single points of failure", severity: "HIGH", impact: 71, reasoning: "Over-reliance on single vendors creates brittleness. A disruption in any critical dependency could halt operations for weeks, causing permanent customer loss.", confidence: "77%" },
      { name: "Devil's Advocate", icon: "👁", iconBg: "rgba(255,59,78,0.15)", threatTitle: "Success itself is the fatal risk", severity: "CRITICAL", impact: 82, reasoning: "If this plan succeeds faster than expected, the organization will be unprepared for the operational and cultural complexity that comes with rapid scale. Success without infrastructure is just a slower failure.", confidence: "66%" }
    ],
    timeline: [
      { month: "Month 1", severity: "medium", title: "Initial traction metrics underperform", description: "Early user acquisition costs 2.3x projected. Team morale begins to strain under pressure to hit unrealistic launch targets." },
      { month: "Month 3", severity: "high", title: "Competitor response mobilizes", description: "A well-funded incumbent launches a competing feature at 40% lower price point, directly targeting the same customer segment." },
      { month: "Month 6", severity: "critical", title: "Runway crisis point", description: "Burn rate exceeds projections by 60%. Fundraising becomes urgent but investor sentiment has cooled following the competitor announcement." },
      { month: "Month 12", severity: "high", title: "Pivot or die decision point", description: "The founding team faces a critical strategic decision. Core product assumptions require fundamental rethinking to survive." }
    ],
    repairs: [
      { icon: "🛡", title: "Demand Validation", issue: "Customer demand is assumed from secondary research rather than validated with real users and willingness-to-pay data.", fix: "Run a 90-day paid pilot with 50 customers before full build. Track activation, retention, and NPS weekly.", improvement: "+42% success probability" },
      { icon: "⚡", title: "Moat Architecture", issue: "There is no defensible competitive advantage that prevents incumbents from copying the core value proposition.", fix: "Identify and double down on one network effect, switching cost, or data advantage that compounds over time.", improvement: "+38% competitive resilience" },
      { icon: "🔬", title: "Unit Economics", issue: "CAC and LTV projections use industry averages rather than channel-specific data for this exact market segment.", fix: "Run 3 paid acquisition experiments across different channels to establish real CAC before scaling spend.", improvement: "+31% capital efficiency" },
      { icon: "💡", title: "Operational Redundancy", issue: "Critical vendor dependencies create single points of failure that could halt operations in a disruption event.", fix: "Dual-source all tier-1 vendors within 6 months and build 8 weeks of critical inventory buffer.", improvement: "+55% operational resilience" }
    ],
    comparison: {
      original: { successProbability: "28%", riskScore: "72", timeToFailure: "14 months", costImpact: "$2.4M total loss", burnRate: "18 months runway", teamRetention: "52%" },
      repaired: { successProbability: "61%", riskScore: "38", timeToFailure: "Never (ongoing)", costImpact: "+$890K efficiency gain", burnRate: "28 months runway", teamRetention: "84%" }
    },
    top3Failures: ["Unvalidated customer demand leads to product-market fit failure", "Insufficient competitive moat invites immediate incumbent retaliation", "Capital misallocation exhausts runway before proving core hypothesis"],
    top3Improvements: ["90-day paid pilot dramatically de-risks product development investment", "Network effect architecture creates defensible and compounding advantage", "Dual-sourced supply chain eliminates largest operational single point of failure"],
    finalRecommendation: "Do not scale this plan in its current form. Invest 3-4 months and $50-80K in rigorous demand validation and competitive moat design before committing capital to full development. The underlying insight may be valuable, but the execution architecture needs fundamental restructuring."
  };

  const focus = has('health', 'medical', 'therapy', 'patient') ? 'safety, clinical validation, and privacy' :
    has('fintech', 'bank', 'payment', 'loan', 'crypto') ? 'trust, fraud prevention, and regulatory compliance' :
    has('hardware', 'device', 'manufactur', 'inventory') ? 'manufacturing reliability, supply chain, and working capital' :
    has('education', 'school', 'course', 'learning') ? 'learning outcomes, retention, and institutional adoption' :
    has('marketplace', 'platform') ? 'liquidity, trust, and balancing both sides of the marketplace' :
    'customer validation, distribution, and unit economics';

  result.riskScore = riskScore;
  result.survivalProbability = `${survival}%`;
  result.confidenceScore = `${confidence}%`;
  result.verdict = verdict;
  result.verdictColor = verdictColor;
  result.verdictSummary = `This plan's estimated risk is driven primarily by ${focus}. The offline analysis is scenario-sensitive and should be replaced by the full model response when the AI provider is available.`;
  result.agents = result.agents.map((agent, index) => ({
    ...agent,
    threatTitle: `${agent.threatTitle} (${focus})`,
    reasoning: `${agent.reasoning} For this scenario, the key lens is ${focus}.`,
    impact: Math.max(15, Math.min(98, agent.impact + riskScore - 72 + (index % 2 === 0 ? 2 : -2))),
    confidence: `${Math.max(55, Math.min(96, confidence + index - 3))}%`,
  }));
  result.timeline = result.timeline.map(event => ({
    ...event,
    title: `${event.title} in this ${focus} scenario`,
    description: `${event.description} Monitor ${focus} closely.`
  }));
  result.repairs = result.repairs.map(repair => ({
    ...repair,
    issue: `${repair.issue} This is especially important for ${focus}.`,
    fix: `${repair.fix} Prioritize evidence related to ${focus}.`,
  }));
  result.comparison = {
    ...result.comparison,
    original: { ...result.comparison.original, successProbability: `${Math.max(5, 100 - riskScore - 2)}%`, riskScore: `${riskScore}` },
    repaired: { ...result.comparison.repaired, successProbability: `${Math.min(86, survival + 28)}%`, riskScore: `${Math.max(12, riskScore - 30)}` },
  };
  result.top3Failures = [
    `${focus[0].toUpperCase()}${focus.slice(1)} are not yet sufficiently proven`,
    `${result.top3Failures[1]} in this specific scenario`,
    `${result.top3Failures[2]} given the plan's stated constraints`,
  ];
  result.finalRecommendation = riskScore >= 70
    ? `Pause full-scale execution and run a focused validation sprint around ${focus}. Prove the riskiest assumption with real users, measurable outcomes, and a budget limit before committing further capital.`
    : `Proceed with a measured pilot focused on ${focus}. Track retention, willingness to pay, and operational reliability before increasing spend or scope.`;

  return result;
}
