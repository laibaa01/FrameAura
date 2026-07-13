import { useState, useRef, useEffect } from 'react';
import { supabase } from '../supabaseClient.js';

// Fill this in once you deploy the edge function (see supabase/functions/ai-chat).
// Format: https://<your-project-ref>.supabase.co/functions/v1/ai-chat
const AI_CHAT_ENDPOINT = `${import.meta.env.VITE_SUPABASE_FUNCTIONS_URL || ''}/ai-chat`;

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi! I'm FrameAura's assistant. Ask me about products, sizes, custom orders, shipping, or anything else about our frames.",
};

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      // History sent to the API excludes the local welcome message and is
      // capped to the last few turns to keep requests small.
      const history = nextMessages
        .slice(1, -1)
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));

      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData?.session?.access_token;

      const response = await fetch(AI_CHAT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ message: text, history }),
      });

      if (!response.ok) throw new Error(`Server responded ${response.status}`);
      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setMessages((prev) => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again in a moment." },
      ]);
      console.error('AI chat error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div id="support-trigger" className="support-fab" onClick={() => setOpen(true)}>
        <i className="fas fa-headset"></i> <span>Need Help?</span>
      </div>

      <div id="support-modal" className="support-popup" style={{ display: open ? 'flex' : 'none', flexDirection: 'column', height: '480px' }}>
        <div className="popup-header">
          <h3>FrameAura Assistant</h3>
          <span className="close-btn" onClick={() => setOpen(false)}>&times;</span>
        </div>

        <div
          ref={scrollRef}
          className="popup-body"
          style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', padding: '15px' }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                background: m.role === 'user' ? '#4b0082' : '#f0eef5',
                color: m.role === 'user' ? '#fff' : '#333',
                padding: '10px 14px',
                borderRadius: '14px',
                maxWidth: '80%',
                fontSize: '0.9rem',
                lineHeight: 1.4,
              }}
            >
              {m.content}
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', color: '#888', fontSize: '0.85rem', fontStyle: 'italic' }}>
              Typing…
            </div>
          )}
        </div>

        <form onSubmit={sendMessage} style={{ display: 'flex', gap: '8px', padding: '12px 15px', borderTop: '1px solid #eee' }}>
          <input
            type="text"
            placeholder="Ask a question…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{ flex: 1, padding: '10px 12px', borderRadius: '8px', border: '1px solid #ddd' }}
          />
          <button type="submit" className="support-submit-btn" style={{ width: 'auto', padding: '0 18px' }} disabled={loading}>
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </>
  );
}
