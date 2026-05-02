import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import MessageBubble from './MessageBubble';
import { Bot } from 'lucide-react';

export default function ChatWindow({ messages, isLoading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-transparent flex flex-col min-h-0 relative">
      {messages.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-slate-500 flex-col gap-4">
          <div className="text-6xl mb-2 drop-shadow-sm">💬</div>
          <h3 className="text-xl font-semibold text-slate-700">I'm ready to help!</h3>
          <p className="text-center max-w-sm text-sm">Ask me anything about the election process, voting booth, or registration.</p>
        </div>
      ) : (
        messages.map((msg, idx) => (
          <MessageBubble key={idx} message={msg} />
        ))
      )}
      
      {isLoading && (
        <div className="flex justify-start mb-4">
          <div className="flex items-end gap-2 max-w-[85%] md:max-w-[75%]">
            <div className="w-8 h-8 rounded-full bg-[#1B3A6B] flex items-center justify-center shrink-0 mb-1">
              <Bot className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div className="bg-slate-100 border border-slate-200 rounded-2xl rounded-bl-sm px-5 py-4 shadow-sm flex gap-2 items-center">
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:200ms]"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:400ms]"></div>
            </div>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}

ChatWindow.propTypes = {
  messages: PropTypes.arrayOf(PropTypes.shape({
    role: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    timestamp: PropTypes.instanceOf(Date),
    isError: PropTypes.bool,
  })).isRequired,
  isLoading: PropTypes.bool.isRequired,
};
