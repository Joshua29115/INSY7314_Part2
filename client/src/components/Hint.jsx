import { Info } from 'lucide-react';

export default function Hint({ text }) {
  return (
    <span className="relative inline-flex items-center group">
      <Info className="w-4 h-4 text-slate-300/80" aria-label="help" />
      <span className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap text-xs bg-slate-950/90 border border-white/10 rounded-xl px-3 py-2 opacity-0 group-hover:opacity-100 transition shadow-soft">
        {text}
      </span>
    </span>
  );
}
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
