
import { OpenAI } from 'openai';
import dotenv from 'dotenv';
dotenv.config();

// console.log(process.env.OPENROUTER_API_KEY, 'open router api')
const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

 const askAI = async (question)=> {
   console.log('the quesetion ', question)

  const completion = await openai.chat.completions.create({
    model: process.env.OP_MODEL || 'allenai/molmo-2-8b:free',
    messages: [
      {
        role: 'user',
        content: question,
      },
    ],
  });
  console.log(completion.choices[0].message, 'message');
  console.log(completion.usage.completion_tokens, 'completion tokens');
  console.log('usage', completion.usage);
  return completion.choices[0].message;
}

export default askAI;
