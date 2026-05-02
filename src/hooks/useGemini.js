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
        safetySettings: [
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        ],
      });

      const history = messages.map((m) => ({
        role: m.role === 'ai' ? 'model' : 'user',
        parts: [{ text: m.text }],
      }));

      // Few-shot example for structural consistency
      if (history.length === 0) {
        history.push({
          role: 'user',
          parts: [{ text: 'How do I register to vote?' }],
        });
        history.push({
          role: 'model',
          parts: [{ text: 'To register as a new voter, you need to fill out Form 6. You can do this online through the NVSP portal or the Voter Helpline app. Do you have your age and address proof ready?' }],
        });
      }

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
