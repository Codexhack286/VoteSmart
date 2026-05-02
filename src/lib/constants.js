import { Calendar, MessageSquare, CheckCircle, MapPin, Target } from 'lucide-react';

export const NAV_ITEMS = [
  { path: '/timeline', label: 'Timeline', icon: Calendar, desc: 'Election stages', color: 'from-blue-500 to-indigo-500' },
  { path: '/assistant', label: 'Assistant', icon: MessageSquare, desc: 'AI chat helper', color: 'from-violet-500 to-purple-500' },
  { path: '/fact-checker', label: 'Fact Check', icon: CheckCircle, desc: 'Verify claims', color: 'from-emerald-500 to-green-500' },
  { path: '/map', label: 'Map', icon: MapPin, desc: 'Find booths', color: 'from-red-500 to-rose-500' },
  { path: '/quiz', label: 'Quiz', icon: Target, desc: 'Test knowledge', color: 'from-amber-500 to-orange-500' },
];

export const PERSONA_LABELS = {
  firstTime: 'First-Time Voter',
  rural: 'Rural Voter',
  researcher: 'Policy Researcher',
  student: 'School Student',
};

export const ECI_LINKS = [
  { label: "Register to Vote (Form 6)", url: "https://voters.eci.gov.in/signup/register" },
  { label: "Check Your Name in Voter List", url: "https://electoralsearch.eci.gov.in" },
  { label: "Find Your Polling Booth", url: "https://voters.eci.gov.in" },
  { label: "Download Voter ID (e-EPIC)", url: "https://voters.eci.gov.in/download-eepic" },
  { label: "File a Complaint (cVIGIL)", url: "https://cvigil.eci.gov.in" },
  { label: "Candidate Affidavits (MyNeta)", url: "https://myneta.info" },
  { label: "ECI Official Website", url: "https://www.eci.gov.in" },
];
