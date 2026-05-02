import PropTypes from 'prop-types';
import { Bot } from 'lucide-react';

export default function MessageBubble({ message }) {
  const isAI = message.role === 'ai';
  
  return (
    <div className={`flex w-full mb-4 ${isAI ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex items-end gap-2 max-w-[85%] md:max-w-[75%] ${isAI ? 'flex-row' : 'flex-row-reverse'}`}>
        {isAI && (
          <div className="w-8 h-8 rounded-full bg-[#1B3A6B] flex items-center justify-center shrink-0 mb-1 shadow-sm">
            <Bot className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
        )}
        <div 
          className={`rounded-2xl px-5 py-3 ${
            isAI 
              ? 'bg-slate-100 border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm' 
              : 'bg-[#2563EB] text-white rounded-br-sm shadow-md'
          } ${message.isError ? 'border-red-300 bg-red-50 text-red-800' : ''}`}
        >
          <div className="prose prose-sm md:prose-base whitespace-pre-wrap leading-relaxed max-w-none">
            {message.text}
          </div>
          <div className={`text-[10px] mt-1.5 ${isAI ? 'text-slate-400 text-left' : 'text-blue-200 text-right'}`}>
            {message.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) || ''}
          </div>
        </div>
      </div>
    </div>
  );
}

MessageBubble.propTypes = {
  message: PropTypes.shape({
    role: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    timestamp: PropTypes.instanceOf(Date),
    isError: PropTypes.bool,
  }).isRequired,
};
