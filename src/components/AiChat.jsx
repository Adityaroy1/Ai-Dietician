import React, { useState, useRef, useEffect } from 'react';
import { askGemini } from '../gemini';

const SUGGESTED = [
  "What foods help with my goal?",
  "Give me a high-protein snack idea",
  "How to stay full on fewer calories?",
  "Best pre-workout meal for me?",
];

export default function AiChat({ userProfile }) {
  const [messages, setMessages] = useState([
    { role: 'ai', text: `Hi ${userProfile?.name || 'there'}! 👋 I'm your New Dietician powered by AI. Ask me anything about your nutrition plan, meal ideas, or health goals!` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  // useEffect(() => {
  //   bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  // }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;

    const userMsg = { role: 'user', text: msg };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Build history (exclude the greeting message)
    const history = messages.slice(1);

    try {
      const reply = await askGemini(msg, userProfile, history);
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: `❌ Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-chat-section">
      <div className="ai-chat-header">
        <i className="fas fa-robot" style={{ color: 'var(--primary)', fontSize: '1.3rem' }}></i>
        <h3>Ask Your AI Dietician</h3>
        <span className="ai-badge">🤖AI</span>
      </div>

      {/* Suggested Prompts */}
      <div className="suggested-prompts">
        {SUGGESTED.map(p => (
          <button key={p} className="prompt-chip" onClick={() => sendMessage(p)} disabled={loading}>
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat-bubble ${msg.role === 'user' ? 'user' : 'ai'}`}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="chat-bubble ai loading">
            ✦ Deititian is thinking…
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="chat-input-row">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask about your diet, meals, habits..."
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
          disabled={loading}
        />
        <button className="chat-send-btn" onClick={() => sendMessage()} disabled={loading || !input.trim()}>
          {loading ? '...' : <><i className="fas fa-paper-plane"></i> Send</>}
        </button>
      </div>

      {/* <p className="api-key-notice">
        Powered by Google Gemini API &mdash;{' '}
        <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer">
          Get your free key
        </a>
      </p> */}
    </div>
  );
}
