import React, { useState, useEffect, useRef } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import api from '../services/api';
import ReactMarkdown from 'react-markdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impact: string;
  status: string;
}

export const ChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recs, setRecs] = useState<AIRecommendation[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchHistory();
    fetchRecommendations();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/ai/history');
      const loaded = res.data.map((m: any) => ({
        role: m.role,
        content: m.message
      }));
      setMessages(loaded);
      if (loaded.length === 0) {
        setMessages([{ role: 'assistant', content: 'Hello! I am EcoAware, your personal AI Sustainability Assistant. How can I help you lower your carbon footprint today?' }]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const res = await api.get('/ai/recommendations');
      setRecs(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: userMsg });
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.message }]);
      if (res.data.recommendations && res.data.recommendations.length > 0) {
        fetchRecommendations(); // Refresh recommendations list
      }
    } catch (error: any) {
      setMessages(prev => [...prev, { role: 'assistant', content: '**Error:** Failed to reach the AI service.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-8rem)]">
      
      {/* Chat Area */}
      <Card className="col-span-1 lg:col-span-2 flex flex-col h-full !p-0 overflow-hidden border border-gray-200">
        <div className="bg-[var(--color-primary)] text-white p-4 font-bold text-lg">EcoAware AI Assistant</div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-xl shadow-sm ${msg.role === 'user' ? 'bg-[var(--color-primary)] text-white rounded-tr-none' : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'}`}>
                <div className="prose prose-sm max-w-none">
                  <ReactMarkdown>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-200 text-gray-500 p-3 rounded-xl rounded-tl-none shadow-sm flex gap-1">
                <span className="animate-bounce">.</span><span className="animate-bounce delay-100">.</span><span className="animate-bounce delay-200">.</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={sendMessage} className="p-4 bg-white border-t border-gray-200 flex gap-2">
          <Input 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Ask about your footprint, diets, renewable energy..." 
            className="flex-1"
            disabled={loading}
          />
          <Button type="submit" disabled={loading || !input.trim()}>Send</Button>
        </form>
      </Card>

      {/* AI Action Plan Area */}
      <Card className="col-span-1 h-full overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Your Action Plan</h2>
        <p className="text-sm text-gray-500 mb-6">AI-generated recommendations specifically tailored for you.</p>

        {recs.length === 0 ? (
          <p className="text-center text-gray-400 mt-10">Chat with the assistant to generate personalized goals!</p>
        ) : (
          <div className="space-y-4">
            {recs.map(rec => (
              <div key={rec.id} className="border border-gray-200 p-4 rounded-xl shadow-sm bg-white hover:border-[var(--color-primary)] transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900">{rec.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    rec.impact === 'High' || rec.impact === 'Urgent' ? 'bg-red-100 text-red-700' :
                    rec.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {rec.impact}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                <div className="flex justify-between items-center">
                  <span className={`text-xs font-medium uppercase ${rec.status === 'completed' ? 'text-green-600' : 'text-gray-400'}`}>
                    {rec.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
      
    </div>
  );
};
