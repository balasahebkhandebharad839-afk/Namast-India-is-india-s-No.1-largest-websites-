import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Loader2, Map } from 'lucide-react';
import { getTravelAdvice } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface AITravelGuideProps {
  initialQuery?: string;
}

export const AITravelGuide: React.FC<AITravelGuideProps> = ({ initialQuery }) => {
  const [query, setQuery] = useState(initialQuery || '');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // Update query if prop changes
  useEffect(() => {
    if (initialQuery) {
      setQuery(`Tell me about ${initialQuery} and top 3 things to do there.`);
      // Optional: Auto-submit on prop change can be annoying if unexpected, so we just pre-fill
      // But for better UX, let's scroll to this section
      const element = document.getElementById('planner');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [initialQuery]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse(null);
    
    const result = await getTravelAdvice(query);
    setResponse(result);
    setLoading(false);

    // Scroll to result after loading
    setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  return (
    <div id="planner" className="relative py-24 bg-stone-900 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
             <div className="absolute top-1/4 -left-64 w-96 h-96 bg-amber-600 rounded-full blur-[128px]" />
             <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-teal-600 rounded-full blur-[128px]" />
        </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Bot className="w-4 h-4" />
                <span className="text-xs font-semibold tracking-wide uppercase">Powered by Google Gemini</span>
            </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Your Personal AI <span className="text-amber-500">Travel Guide</span>
          </h2>
          <p className="text-stone-400 text-lg">
            Not sure where to go? Want a custom itinerary? Ask our AI expert for hidden gems, 
            local cuisines, and travel tips tailored just for you.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-stone-800/50 backdrop-blur-xl rounded-3xl border border-stone-700/50 p-2 shadow-2xl">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., 'Plan a 3-day spiritual trip to Varanasi' or 'Best time to visit Kerala'"
              className="w-full bg-transparent text-white p-5 pr-14 outline-none placeholder:text-stone-500 text-lg font-medium rounded-2xl"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white p-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
            </button>
          </form>
        </div>

        {response && (
          <div ref={resultRef} className="max-w-3xl mx-auto mt-8 animate-fade-in-up">
            <div className="bg-stone-800 rounded-3xl border border-stone-700 p-8 shadow-xl">
                <div className="flex items-start gap-4 mb-6 pb-6 border-b border-stone-700">
                    <div className="p-3 bg-amber-500/20 rounded-full">
                        <Sparkles className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-white mb-1">Travel Recommendations</h4>
                        <p className="text-stone-400 text-sm">Customized for your request</p>
                    </div>
                </div>
              <div className="prose prose-invert prose-amber max-w-none text-stone-200">
                <ReactMarkdown
                    components={{
                        h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-amber-400 mb-4" {...props} />,
                        h2: ({node, ...props}) => <h2 className="text-xl font-bold text-amber-300 mb-3 mt-6" {...props} />,
                        ul: ({node, ...props}) => <ul className="space-y-2 list-disc list-outside ml-4" {...props} />,
                        li: ({node, ...props}) => <li className="text-stone-300" {...props} />,
                        strong: ({node, ...props}) => <strong className="text-white font-semibold" {...props} />
                    }}
                >
                    {response}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};