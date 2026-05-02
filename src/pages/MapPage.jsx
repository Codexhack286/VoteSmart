import BoothFinder from '../components/BoothFinder';
import { MapPin } from 'lucide-react';

export default function MapPage() {
  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto h-[calc(100vh-8rem)]">
      <div className="mb-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center shadow-sm">
          <MapPin className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-[#1B3A6B] tracking-tight">Polling Station Locator</h1>
          <p className="text-slate-400 text-xs font-medium">Interactive map to help you find where to vote.</p>
        </div>
      </div>

      <div className="h-[calc(100%-5rem)]">
        <BoothFinder />
      </div>
    </div>
  );
}
