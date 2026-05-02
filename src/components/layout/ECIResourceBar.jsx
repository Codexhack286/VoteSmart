import { ExternalLink, Landmark } from 'lucide-react';
import { ECI_LINKS } from '../../lib/constants';

export default function ECIResourceBar() {
  return (
    <div className="bg-gradient-to-r from-[#1B3A6B] to-[#0F3460] text-white py-3 px-5 shrink-0 z-40 sticky bottom-0 w-full overflow-x-auto scrollbar-hide border-t border-white/10">
      <div className="flex items-center gap-3 text-sm">
        <span className="flex items-center gap-2 text-white/70 font-bold pr-3 border-r border-white/20 shrink-0">
          <Landmark className="w-4 h-4 text-white/50" aria-hidden="true" />
          🇮🇳 ECI Links
        </span>
        {ECI_LINKS.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-200 shrink-0 group border border-white/5 hover:border-white/15 backdrop-blur-sm"
          >
            <span className="text-white/90 font-medium text-xs whitespace-nowrap group-hover:text-white transition-colors">
              {link.label}
            </span>
            <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-white/80 transition-colors" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
