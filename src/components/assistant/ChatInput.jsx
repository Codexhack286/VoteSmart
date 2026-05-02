import { useState } from 'react';
import PropTypes from 'prop-types';
import { Send } from 'lucide-react';

export default function ChatInput({ onSendMessage, isLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 p-4 bg-slate-50 border-t border-slate-200 z-10 rounded-b-2xl">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask anything about the election..."
        className="flex-1 rounded-xl border border-slate-200 px-5 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all text-slate-800 placeholder-slate-400 shadow-sm"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={!text.trim() || isLoading}
        aria-label="Send message"
        className="bg-[#2563EB] text-white rounded-xl px-5 h-[50px] flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 shadow-sm font-medium"
      >
        <Send className="w-5 h-5 ml-0.5" aria-hidden="true" />
      </button>
    </form>
  );
}

ChatInput.propTypes = {
  onSendMessage: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
};
