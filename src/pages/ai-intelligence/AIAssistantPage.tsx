import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Trash2, Sparkles } from 'lucide-react';
import { useDemoData } from '../../context/DemoDataContext';
import { useLanguage } from '../../hooks/useLanguage';
import { formatCurrencyINR } from '../../utils/formatters';
import { PageHeader } from '../../components/common/PageHeader';
import { Card, CardContent } from '../../components/common/Card';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const SUGGESTED_QUESTIONS = [
  'Meri complaint ka status kya hai?',
  'Agli Gram Sabha kab hai?',
  'PM Awas Yojana kya hai?',
  'Mere ward mein kaun sa development work chal raha hai?',
  'Hamare gaon mein software engineer kaun hai?',
  'How many complaints are pending?',
  'Which projects are delayed?'
];

export function AIAssistantPage() {
  const { villageConfig, complaints, meetings, schemes, projects, professionals } = useDemoData();
  const { lang } = useLanguage();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text:
        lang === 'hi'
          ? `नमस्ते! मैं ${villageConfig.websiteName} का **Demo AI Assistant** हूँ। आप शिकायत स्थिति, ग्राम सभा, योजनाएं, विकास कार्य या गाँव के प्रोफेशनल्स के बारे में हिंदी या अंग्रेजी में पूछ सकते हैं।`
          : `Namaste! I am the **Demo AI Governance Assistant** for ${villageConfig.websiteName}. Ask me anything in Hindi, Hinglish, or English about complaints, Gram Sabha meetings, schemes, development works, or village professionals!`,
      timestamp: 'Now'
    }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const generateDemoResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes('complaint') && (q.includes('pending') || q.includes('kitni') || q.includes('how many'))) {
      const pending = complaints.filter((c) => c.status !== 'Resolved' && c.status !== 'Closed');
      const urgent = pending.filter((c) => c.priority === 'Urgent');
      return `Currently, **${pending.length} out of ${complaints.length}** demo complaints are pending resolution (including **${urgent.length} Urgent** tickets). Top open categories include Water supply, Streetlight, and Drainage.`;
    }

    if (q.includes('meri complaint') || q.includes('complaint') || q.includes('status')) {
      const latest = complaints[0];
      return `Aapki latest demo complaint **${latest.id}** ("${latest.title}", Ward ${latest.ward}) ka current status **${latest.status}** hai. Ise **${latest.assignedOfficerName}** ko assign kiya gaya hai.`;
    }

    if (q.includes('gram sabha') || q.includes('sabha') || q.includes('meeting') || q.includes('agli')) {
      const upcoming = meetings.find((m) => m.status === 'upcoming') || meetings[0];
      return `Agli Gram Sabha **"${upcoming.title}"** date **${upcoming.date}** ko **${upcoming.time}** par **${upcoming.venue}** mein rakhi gayi hai. Quorum target: ${upcoming.quorumRequired} citizens.`;
    }

    if (q.includes('pm awas') || q.includes('awas') || q.includes('yojana') || q.includes('scheme')) {
      const pmay = schemes.find((s) => s.code === 'PMAY-G') || schemes[0];
      return `**${pmay.name} (${pmay.code})** ke antargat patra gramin parivaron ko pucca ghar nirman ke liye **${pmay.benefits}** (Demo info). Jivnara mein abhi ${pmay.enrolledBeneficiaries} demo beneficiaries darj hain.`;
    }

    if (q.includes('delay') || q.includes('delayed')) {
      const delayed = projects.filter((p) => p.status === 'Delayed');
      if (delayed.length === 0) return 'Good news! No development projects are currently marked Delayed in the demo dataset.';
      return `Currently **${delayed.length} project(s)** are flagged as Delayed:\n${delayed
        .map((d) => `• **${d.workId} — ${d.title}** (Ward ${d.ward}, Progress: ${d.progress}%)`)
        .join('\n')}`;
    }

    if (q.includes('ward') || q.includes('development') || q.includes('work') || q.includes('chal raha')) {
      const active = projects.filter((p) => p.status === 'In Progress').slice(0, 3);
      return `Gram Panchayat Jivnara mein abhi **${projects.length} development works** tracked hain (Sample Sanctioned Budget: ${formatCurrencyINR(
        projects.reduce((s, p) => s + p.sanctionedAmount, 0)
      )}). Pramukh ongoing works:\n${active
        .map((p) => `• **Ward ${String(p.ward).padStart(2, '0')}**: ${p.title} (${p.progress}% complete)`)
        .join('\n')}`;
    }

    if (q.includes('software engineer') || q.includes('engineer') || q.includes('gaon mein') || q.includes('mentor')) {
      const engineers = professionals.filter((p) => p.profession === 'Software Engineers');
      return `Hamare gaon ke **${engineers.length} Software Engineers** Village Professional Network par available hain:\n${engineers
        .map((e) => `• **${e.fullName}** (${e.title}, ${e.organization} — Native Ward ${e.nativeWard})`)
        .join('\n')}\nAap Career Guidance page se unhe mentorship request bhej sakte hain!`;
    }

    return `Demo AI Response for "${query}":\n• **Population / Wards**: 10 Wards, ${projects.length} Development Works\n• **Complaints**: ${complaints.length} Total (${complaints.filter((c) => c.status !== 'Resolved' && c.status !== 'Closed').length} Pending)\n• **Schemes**: ${schemes.length} Welfare Schemes\n• **Professionals & Businesses**: ${professionals.length} Mentors listed.\n*(Note: Predefined response generated locally from sample demo data — no real AI API connected.)*`;
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || typing) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = generateDemoResponse(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'assistant',
          text: reply,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setTyping(false);
    }, 650);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'reset',
        sender: 'assistant',
        text: 'Chat cleared! Ask any Hindi or English question below.',
        timestamp: 'Now'
      }
    ]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Governance Assistant (Demo)"
        description="Interactive bilingual chatbot answering from local Gram Panchayat Jivnara sample data — no external AI API connected"
        badge={
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
            <Sparkles className="w-3 h-3" /> Demo AI Assistant (Offline Simulation)
          </span>
        }
        actions={
          <button onClick={clearChat} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-bold text-[#0F172A] hover:bg-[#F8FAFC]">
            <Trash2 className="w-3.5 h-3.5 text-red-600" /> Clear Chat
          </button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Suggested Prompts */}
        <Card className="lg:col-span-4 h-fit">
          <CardContent className="p-5 space-y-3 text-xs">
            <div className="font-bold text-sm text-[#0F172A] flex items-center gap-2">
              <Bot className="w-4 h-4 text-[#14532D]" /> Suggested Questions
            </div>
            <p className="text-[#64748B]">Click any Hindi or English question to test instant demo responses:</p>
            <div className="space-y-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left p-2.5 rounded-lg bg-[#F8FAFC] hover:bg-[#DCFCE7] border border-[#E2E8F0] font-medium text-[#0F172A] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-8 flex flex-col h-[560px]">
          <div className="px-5 py-3 bg-[#14532D] text-white rounded-t-xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-bold">
              <Bot className="w-4 h-4 text-[#F59E0B]" />
              <span>Demo AI Assistant • {villageConfig.websiteName}</span>
            </div>
            <span className="px-2 py-0.5 rounded bg-white/15 text-[10px] font-bold">Predefined Local Data Engine</span>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-3.5 text-xs bg-[#F8FAFC]">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 whitespace-pre-line leading-relaxed shadow-xs ${
                    m.sender === 'user'
                      ? 'bg-[#14532D] text-white rounded-br-none'
                      : 'bg-white border border-[#E2E8F0] text-[#0F172A] rounded-bl-none'
                  }`}
                >
                  <div>{m.text}</div>
                  <div className={`text-[10px] mt-1 ${m.sender === 'user' ? 'text-emerald-200' : 'text-[#64748B]'}`}>
                    {m.timestamp}
                  </div>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E2E8F0] rounded-2xl px-4 py-3 text-xs text-[#64748B] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#14532D] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#14532D] animate-bounce [animation-delay:120ms]" />
                  <span className="w-2 h-2 rounded-full bg-[#14532D] animate-bounce [animation-delay:240ms]" />
                  <span className="ml-1">Analyzing village demo data...</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3.5 border-t border-[#E2E8F0] bg-white rounded-b-xl flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in Hindi or English... e.g. How many complaints are pending?"
              className="flex-1 px-3.5 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-xs focus:outline-none focus:border-[#14532D]"
            />
            <button type="submit" className="px-4 py-2.5 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white text-xs font-bold inline-flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5" /> Send
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}
