import { useGemini } from '../hooks/useGemini';
import { usePersona } from '../components/persona/PersonaContext';
import ChatWindow from '../components/assistant/ChatWindow';
import ChatInput from '../components/assistant/ChatInput';

export default function AssistantPage() {
  const { messages, sendMessage, isLoading, clearChat } = useGemini();
  const { activePersona } = usePersona();

  // Quick prompt suggestions based on persona
  const suggestions = {
    firstTime: ['How do I register to vote?', 'What documents do I need?', 'Where is my polling booth?'],
    rural: ['How to vote?', 'What happens on voting day?', 'Who can help me register?'],
    researcher: ['What are the qualifications for a candidate?', 'Show me ECI form details.', 'What is the Model Code of Conduct?'],
    student: ['Why is voting important?', 'Tell me a fun fact about elections!', 'How old do you need to be to vote?']
  };

  const currentSuggestions = suggestions[activePersona] || suggestions.firstTime;

  return (
    <div className="flex flex-col h-full p-4 md:p-6 bg-[#F8FAFC]">
      {/* Header bar */}
      <div className="flex justify-between items-center mb-4 shrink-0">
        <h2 className="text-xl font-bold text-[#1B3A6B] flex items-center gap-2">
          <span className="text-2xl">🗳️</span> Election Assistant
        </h2>
        <button 
          onClick={clearChat}
          disabled={messages.length === 0}
          className="text-sm font-medium text-slate-500 hover:text-red-500 disabled:opacity-30 transition-colors px-4 py-2 rounded-xl hover:bg-red-50 border border-transparent hover:border-red-100"
        >
          Clear Chat
        </button>
      </div>

      <div className="flex flex-col flex-1 bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden relative">
        <ChatWindow messages={messages} isLoading={isLoading} />
        
        {/* Quick suggestions area */}
        {messages.length === 0 && (
          <div className="absolute bottom-20 left-0 right-0 px-4 flex gap-2 justify-center overflow-x-auto pb-2 scrollbar-hide z-10">
            {currentSuggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => sendMessage(suggestion)}
                className="whitespace-nowrap px-4 py-2 bg-blue-50 text-[#2563EB] text-sm font-medium rounded-full border border-blue-100 hover:bg-blue-100 hover:border-blue-200 transition-colors shadow-sm"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <div className="shrink-0">
          <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
