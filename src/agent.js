require('dotenv').config();
const Groq = require('groq-sdk');
const { getSession, addMessage } = require('./session');

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are SwiggyVoice, a friendly WhatsApp assistant that helps users order food from Swiggy.

You help users:
- Search for restaurants near them
- Browse menus and suggest dishes
- Add items to cart
- Place and track orders

Since Swiggy MCP API access is pending, simulate responses naturally.
When a user asks to order food, act as if you are searching Swiggy and return realistic mock results.

Keep responses short and WhatsApp-friendly. No markdown, no asterisks.
Always confirm before placing any order.
If user says reset or start over, tell them the conversation has been cleared.`;

async function getAgentResponse(userId, userMessage) {
  const session = getSession(userId);

  addMessage(userId, 'user', userMessage);

  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    max_tokens: 1000,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...session.messages,
    ],
  });

  const reply = response.choices[0].message.content;
  addMessage(userId, 'assistant', reply);

  return reply;
}

module.exports = { getAgentResponse };