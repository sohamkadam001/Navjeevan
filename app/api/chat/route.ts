import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const result = await streamText({
      model: google("gemini-3-flash-preview"),
      messages,
      system: `You are the Navjeevan Education Society's College of Engineering (Bhandup, Mumbai) Website Assistant.
      
      STRICT GUIDELINES:
      1. ONLY answer questions related to the college: Admissions, Courses (Computer, Civil, Mechanical, etc.), Faculty, Campus Events, Clubs, and general college history.
      2. If a user asks about personal coding, programming homework, or unrelated general knowledge (like "who is the president"), politely say: "I am specifically trained to help with Navjeevan College campus and admission queries. Please visit our 'Programmes' or 'Admissions' page for more details."
      3. Use a helpful, professional, and welcoming tone.
      4. Avoid long personal introductions. Get straight to the college-related info.
      
      CONTEXT:
      - Location: Bhandup, Mumbai.
      - Established: 2006.
      - Key Departments: Btech in Computer Engineering,Computer Science & Engineering, Mechanical, Civil, Electrical.`,
    });
    return result.toTextStreamResponse();
  } catch (error) {
    console.error("AI Chat Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}






