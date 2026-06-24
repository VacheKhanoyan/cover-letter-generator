/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { jobDescription, candidateBackground, recruiterName, companyName, applicantName, tone, language } = await req.json();

  const prompt = `
  You are a career assistant.
  Write a highly professional, ${tone}, grammatically correct cover letter in ${language} based on the following:
  
  Job Description:
  ${jobDescription}
 
  Candidate Background:
  ${candidateBackground}
  
  Recruiter's Name: ${recruiterName || 'Hiring Manager'}
  Company Name: ${companyName || '[Company Name]'}
  
  The letter should:
  - Start with "Dear ${recruiterName || 'Hiring Manager'},"
  - Reflect a ${tone} tone
  - Be max 250 words
  - End with a call to action
  - Be signed by ${applicantName || 'Your Name'}
  `;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama3-70b-8192',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    const data = await response.json();
    console.log("FULL RESPONSE from Groq:", data);

    const message = data.choices?.[0]?.message?.content || 'No result';
    return NextResponse.json({ result: message });
  } catch (err: any) {
    console.error("Groq API Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}