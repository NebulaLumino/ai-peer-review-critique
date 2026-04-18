import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) { _clientPromise = (async () => { const { default: OpenAI } = await import('openai'); return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' }); })(); }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { manuscript_draft, reviewer_perspective } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: `You are an experienced peer reviewer for top-tier scientific journals. Provide a thorough, constructive critical review of the following manuscript from the perspective of a ${reviewer_perspective || 'general scientific'} reviewer.

Manuscript: ${manuscript_draft}
Reviewer Perspective: ${reviewer_perspective}

Provide a structured review with:
1. Summary: 2-3 sentence overview of the manuscript's contribution
2. Major Concerns (3-5): Fundamental flaws in experimental design, logic, or conclusions. For each, explain why it is a concern and what specific revision would address it
3. Minor Concerns (5-8): Presentation issues, clarity, figure quality, supplementary material gaps
4. Statistical Concerns: power analysis, appropriate tests, multiple comparison corrections, effect sizes
5. Literature Context: is the introduction comprehensive? Are key references missing?
6. Ethical Red Flags: animal/human subjects issues, data fabrication concerns, reproducibility
7. Decision Recommendation: Major Revision / Minor Revision / Reject / Accept with rationale
8. Specific Revision Instructions: numbered list of required changes for reconsideration

Be thorough, specific, and constructive. Reference specific lines or sections when possible.` }] });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) { return NextResponse.json({ error: err.message }, { status: 500 }); }
}