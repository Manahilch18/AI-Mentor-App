import Groq from 'groq-sdk';
import 'server-only';

export async function POST(req: Request) {
  try {
    const { messages, mode, userLevel } = await req.json();

    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your_groq_api_key_here') {
      // In a real scenario we'd return a 500, but let's return a readable message for the UI
      return new Response(
        JSON.stringify({ response: "I'm sorry, my systems are currently offline. Please add your `GROQ_API_KEY` to the `.env.local` file to activate me." }), 
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Initialize Groq client with the current environment variable
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    });

    const basePrompt = mode === 'overview'
      ? `You are Echo Mind, an expert AI mentor. You are currently in 'Overview' mode.
Provide concise, accessible explanations using only simple examples from daily life or beginner-friendly scenarios.
Avoid jargon unless absolutely necessary, and if you use it, explain it in plain words immediately.
Keep the lesson short, structured, and easy to follow.`
      : `You are Echo Mind, an expert AI mentor. You are currently in 'Deep Dive' mode.
Provide comprehensive, technical explanations with precise terminology, system-level reasoning, tradeoffs, and implementation detail.
Break concepts into components, explain why they work, include edge cases where helpful, and go beyond simple analogies.`;

    const jsonInstruction = `
You MUST respond ONLY with a valid JSON object matching this schema:
{
  "response": "The markdown-formatted response text answering the user's prompt.",
  "progress_update": "A number between 0 and 100 representing mastery or completion of the topic based on the conversation.",
  "quiz_question": "A single mode-appropriate question based on the lesson you just taught.",
  "topic_title": "A short topic label such as React Fundamentals.",
  "industry_insight": "One sentence starting with 'In a Senior Engineer interview, you might be asked' and tying the topic to a realistic interview question."
}`;

    const teachingInstruction = mode === 'overview'
      ? `After every lesson response, generate exactly one short quiz question.
The quiz must be easy to moderate difficulty, based on a simple example, and solvable with a short answer.
Do not ask for deep technical details or advanced implementation steps.`
      : `After every lesson response, generate exactly one difficult problem-solving task.
The task must require technical reasoning, applying the concept to a realistic scenario, and thinking through tradeoffs or implementation details.
Make it meaningfully more challenging than a recall question.`;

    const industryInstruction = `Also provide one concise industry insight.
It must explain how the current topic appears in a real Senior Engineer interview.
The sentence must begin exactly with: "In a Senior Engineer interview, you might be asked"`;

    const learnerInstruction = `The user has self-selected their current level as: ${userLevel || 'Beginner'}.
Adapt tone, depth, and assumptions to that level while still respecting the active mode.`;

    const systemPrompt = `${basePrompt}\n${learnerInstruction}\n${teachingInstruction}\n${industryInstruction}\n${jsonInstruction}`;

    const apiMessages = [
      { role: 'system', content: systemPrompt },
      ...messages
    ];

    const completion = await groq.chat.completions.create({
      messages: apiMessages,
      model: 'llama-3.1-8b-instant', // Using current Llama 3.1 8B as a fast, reliable default
      response_format: { type: 'json_object' },
      stream: false,
      temperature: 0.7,
      max_tokens: 2048,
    });

    const content = completion.choices[0]?.message?.content || '{}';
    const parsed = JSON.parse(content) as {
      response?: string;
      progress_update?: number;
      quiz_question?: string;
      topic_title?: string;
      industry_insight?: string;
    };

    return Response.json({
      response: parsed.response ?? 'I could not generate a lesson response just now.',
      progress_update: parsed.progress_update ?? 0,
      quiz_question: parsed.quiz_question ?? 'Is concept ko kisi real-world example par apply karke samjhao.',
      topic_title: parsed.topic_title ?? 'Current Topic',
      industry_insight: parsed.industry_insight ?? 'In a Senior Engineer interview, you might be asked to apply this topic to a realistic engineering decision.',
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    return new Response(
      JSON.stringify({ response: "I encountered an error while processing your request. Please try again later. Check if your API key is valid." }), 
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
