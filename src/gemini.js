// OpenRouter API integration
// Your key is loaded from the .env file (VITE_OPENROUTER_API_KEY)

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'mistralai/mixtral-8x7b-instruct';

/*
 * Ask the AI a question with optional context about the user's health profile.
 * @param {string} userMessage - The user's question
 * @param {object|null} userProfile - The computed health data to give AI context
 * @param {Array} history - Previous messages [{role, text}]
 * @returns {Promise<string>} - AI response text
 */
export async function askGemini(userMessage, userProfile = null, history = []) {
  if (!OPENROUTER_API_KEY) {
    return "⚠️ OpenRouter API key not set. Please add your key to the .env file as VITE_OPENROUTER_API_KEY and restart the dev server.";
  }

  // Build a system context if we have user profile data
  const systemContext = userProfile
    ? `You are a friendly, expert AI Dietician. The user you are talking to has the following health profile:
- Name: ${userProfile.name}
- BMI: ${userProfile.bmi} (${userProfile.bmiCategory})
- Daily Calorie Target: ${userProfile.targetCalories} kcal
- Protein Needs: ${userProfile.protein}g/day
- Hydration Goal: ${userProfile.water}L/day
- Health Goal: ${userProfile.goal === 'loss' ? 'Fat Loss' : userProfile.goal === 'gain' ? 'Muscle Gain' : 'Maintenance'}
- Diet Preference: ${userProfile.dietPreference}

Answer their nutrition and health questions using this profile for personalized advice. Be concise, warm, and actionable. Do not repeat the profile data unless relevant.`
    : `You are a friendly, expert AI Dietician. Answer the user's nutrition and health questions concisely and helpfully.`;

  // Build conversation history in OpenAI/OpenRouter format
  const messages = [
    { role: "system", content: systemContext },
    ...history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.text
    })),
    { role: "user", content: userMessage }
  ];

  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'HTTP-Referer': window.location.origin,
      'X-Title': 'AI Dietician',
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      max_tokens: 512,
      temperature: 0.7,
    })
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = err?.error?.message || 'Unknown error';
    throw new Error(`OpenRouter API error: ${msg}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "Sorry, I couldn't generate a response.";
}