import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([
    { role: 'bot', text: "Hello! I'm your Idle Wheels Assistant. How can I help you today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const { backendUrl } = useAppContext();
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!msg.trim()) return;

    const userMessage = msg;
    setChat(prev => [...prev, { role: 'user', text: userMessage }]);
    setMsg("");
    setLoading(true);

    try {
      const res = await axios.post(`${backendUrl}/api/chat/chat`, {
        message: userMessage
      });

      if (res.data.success) {
        setChat(prev => [...prev, { role: 'bot', text: res.data.reply }]);
      } else {
        setChat(prev => [...prev, { role: 'bot', text: "I'm having a bit of trouble. Please try again later." }]);
      }
    } catch {
      setChat(prev => [...prev, { role: 'bot', text: "It seems my connection to the server was interrupted. Is Langflow running?" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[10000] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`glass w-[350px] md:w-[400px] rounded-[2rem] border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col mb-4 ${isMinimized ? 'h-20' : 'h-[500px]'}`}
          >
            {/* Header */}
            <div className="bg-[#6366f1] p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Bot className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-black font-heading text-sm uppercase tracking-tighter">Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-[9px] text-white/60 font-bold uppercase tracking-widest">Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Minus className="text-white w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <X className="text-white w-4 h-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-[#020617]/40">
                  {chat.map((c, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: c.role === 'user' ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      key={i}
                      className={`flex ${c.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                        c.role === 'user' 
                          ? 'bg-[#6366f1] text-white rounded-tr-none' 
                          : 'bg-white/5 text-white/80 border border-white/10 rounded-tl-none'
                      }`}>
                        <p className="leading-relaxed">{c.text}</p>
                      </div>
                    </motion.div>
                  ))}
                  {loading && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                      <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/10">
                        <div className="flex gap-1">
                          <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce"></span>
                          <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                          <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <form onSubmit={sendMessage} className="p-4 bg-[#020617]/60 border-t border-white/10 flex gap-3">
                  <input
                    type="text"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    placeholder="Ask about cars, prices..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 text-sm text-white placeholder:text-white/20 outline-none focus:border-[#6366f1]/50 transition-all font-medium"
                  />
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-12 h-12 bg-[#6366f1] rounded-xl flex items-center justify-center hover:bg-[#4f46e5] transition-all shadow-[0_0_20px_-5px_rgba(99,102,241,0.5)] disabled:opacity-50"
                  >
                    <Send className="text-white w-5 h-5" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      {!isOpen && (
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-[#6366f1] rounded-2xl flex items-center justify-center shadow-[0_10px_30px_-5px_rgba(99,102,241,0.5)] border border-white/20 relative group"
        >
          <div className="absolute inset-0 bg-white/20 rounded-2xl scale-0 group-hover:scale-100 transition-transform duration-500"></div>
          <MessageSquare className="text-white w-7 h-7 relative z-10" />
        </motion.button>
      )}
    </div>
  );
};

export default Chatbot;
