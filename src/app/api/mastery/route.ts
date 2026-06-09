import Groq from 'groq-sdk';
import 'server-only';

export async function POST(req: Request) {
  try {
    const { question, answer, lessonContext, userLevel } = await req.json();

    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key_here') {
      return Response.json(
        {
          mastery_score: 1,
          feedback: 'GROQ_API_KEY missing hai, is liye mastery evaluation unavailable hai.',
        },
        { status: 200 }
      );
    }

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      response_format: { type: 'json_object' },
      temperature: 0.4,
      max_tokens: 900,
      messages: [
        {
          role: 'system',
          content: `You are a Senior Industry Expert evaluating a learner's answer to a problem-solving challenge.
The learner is at the ${userLevel || 'Intermediate'} level. Adjust your evaluation strictness and feedback depth accordingly.
Return ONLY valid JSON in this exact shape:
{
  "mastery_score": 1,
  "what_you_did_well": "One concise bullet worth of praise.",
  "what_you_missed": "One concise bullet worth of gaps or corrections.",
  "big_tech_usage": "One concise bullet explaining how this is used in Big Tech companies such as Google or Amazon."
}
Rules:
- mastery_score must be an integer from 1 to 10.
- Judge conceptual understanding, reasoning quality, correctness, and practical industry-readiness.
- For Seniors, be extremely strict and expect architectural depth. For Beginners, focus on core concepts and clarity.
- Each text field must be plain text, concise, specific, and suitable to render as a single bullet point.
- In big_tech_usage, mention realistic usage patterns from companies like Google or Amazon. Do not invent confidential internals; keep it plausible and industry-grounded.
- Do not include markdown, code fences, or extra keys.`,
        },
        {
          role: 'user',
          content: `Lesson context:
${lessonContext}

Challenge question:
${question}

Learner answer:
${answer}`,
        },
      ],
    });

    const rawContent = completion.choices[0]?.message?.content || '{}';
    let parsed = {} as {
      mastery_score?: number;
      what_you_did_well?: string;
      what_you_missed?: string;
      big_tech_usage?: string;
    };
    try {
      parsed = JSON.parse(rawContent) as typeof parsed;
    } catch (parseError) {
      console.error('Failed to parse mastery response JSON:', parseError);
      // fallback to empty/default values
    }

    return Response.json({
      mastery_score: Math.min(10, Math.max(1, Math.round(parsed.mastery_score ?? 1))),
      what_you_did_well: parsed.what_you_did_well ?? 'You showed effort and some understanding of the concept.',
      what_you_missed: parsed.what_you_missed ?? 'A clearer explanation of the missing technical points was unavailable.',
      big_tech_usage: parsed.big_tech_usage ?? 'This concept is commonly used to improve reliability, scalability, and decision-making in large engineering systems.',
    });
  } catch (error) {
    console.error('Mastery API Error:', error);
    return Response.json(
      {
        mastery_score: 1,
        what_you_did_well: 'You attempted the challenge, which is a useful first step.',
        what_you_missed: 'Mastery feedback generate nahi ho saka. Dobara try karein.',
        big_tech_usage: 'Big Tech usage insight unavailable because the evaluation request failed.',
      },
      { status: 200 }
    );
  }
}
