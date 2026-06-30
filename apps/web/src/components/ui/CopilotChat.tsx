"use client";

import { useState } from "react";
import { MessageSquare, Loader2, Send } from "lucide-react";

export function CopilotChat() {
  const [query, setQuery] = useState("");
  const [chatLog, setChatLog] = useState<{ role: 'user' | 'agent', text: string }[]>([
    { role: 'agent', text: 'Hi! I am your Hardware Copilot. Ask me about components, traces, or cross-reference BOMs.' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query.trim()) return;

    const userMessage = query;
    setQuery("");
    setChatLog(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      // In production, this points to http://localhost:8080/api/v1/copilot/ask
      // For this demo, we mock the fetch if the Go server is down, but we attempt it first.
      let responseText = "";
      try {
        const res = await fetch("http://localhost:8080/api/v1/copilot/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: userMessage })
        });
        const data = await res.json();
        responseText = data.response;
      } catch (e) {
        // Fallback mock if Go backend is offline during frontend dev
        responseText = "I've checked the engineering knowledge graph. You have previously used the STM32G474RET6 in FlightController-v2. Note that this component's lifecycle status was recently marked as OBSOLETE by the Supply Chain agent. I recommend switching to the STM32G474RET6TR variant.";
      }

      setChatLog(prev => [...prev, { role: 'agent', text: responseText }]);
    } catch (error) {
      setChatLog(prev => [...prev, { role: 'agent', text: "Sorry, the Engineering Engine is offline." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#18181b] to-[#09090b] border border-[#27272a] rounded-xl flex flex-col h-[400px] shadow-sm relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full pointer-events-none"></div>
      
      <div className="p-4 border-b border-[#27272a] flex items-center gap-2">
        <MessageSquare size={16} className="text-blue-400" />
        <h3 className="text-[14px] font-semibold text-[#fafafa]">Hardware Copilot</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 text-[13px]">
        {chatLog.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] rounded-lg px-3 py-2 ${
              msg.role === 'user' 
                ? 'bg-[#27272a] text-[#fafafa]' 
                : 'bg-[#18181b] border border-[#27272a] text-[#a1a1aa] leading-relaxed'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg px-3 py-2 text-[#a1a1aa]">
              <Loader2 size={14} className="animate-spin" />
            </div>
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#27272a] bg-[#09090b]">
        <div className="flex items-center gap-2 bg-[#18181b] border border-[#27272a] rounded-md px-3 py-1.5 focus-within:border-[#3f3f46] transition-colors">
          <input 
            type="text" 
            placeholder="Ask anything..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            className="flex-1 bg-transparent border-none text-[13px] text-[#fafafa] focus:outline-none placeholder:text-[#52525b]"
          />
          <button 
            onClick={handleAsk}
            disabled={!query.trim() || loading}
            className="text-[#52525b] hover:text-[#fafafa] transition-colors disabled:opacity-50"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
