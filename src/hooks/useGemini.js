import { useState } from 'react';
import { genAI } from '../lib/gemini';
import { usePersona } from '../components/persona/PersonaContext';
import { personaPrompts } from '../lib/personaPrompts';

export function useGemini() {
  const { activePersona } = usePersona();
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user', text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const systemPrompt = personaPrompts[activePersona] || personaPrompts.firstTime;

      const model = genAI.getGenerativeModel({
        model: 'gemini-2.5-flash',
        systemInstruction: systemPrompt,
      });

      const history = messages.map((m) => ({
        role: m.role === 'ai' ? 'model' : 'user',
        parts: [{ text: m.text }],
      }));

      const chat = model.startChat({ history });
      const result = await chat.sendMessage(text);
      const responseText = result.response.text();

      const aiMessage = { role: 'ai', text: responseText, timestamp: new Date() };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error('Gemini error:', err);
      setError(err.message || 'Failed to get response');
      const errorMessage = {
        role: 'ai',
        text: 'Sorry, I encountered an error connecting to the assistant. Please try again.',
        isError: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
  };

  return { messages, sendMessage, isLoading, error, clearChat };
}
