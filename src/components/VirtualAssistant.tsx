import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, User, Bot, Sparkles, Headset } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const VirtualAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Welcome to Garden Life Investment. I am your executive assistant. How may I serve you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const quickReplies = [
    "Services & Pricing",
    "Online Store Questions",
    "Membership / VIP Access",
    "Daily Motivation",
    "Chat with a Human",
  ];

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    
    if (text === "Chat with a Human") {
      setIsTyping(true);
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: "I understand. I am connecting you with one of our executive consultants. Please wait a moment while we transition this conversation.",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setIsTyping(false);
      }, 1500);
      return;
    }

    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            role: "user",
            parts: [{ text: `You are the Executive Virtual Assistant for Garden Life Investment CC, a luxury Namibian firm. 
            Our services include: 
            1. Executive Creative & Brand Development (Graphic design, logos, branding).
            2. Advanced IT & Digital Solutions (System diagnostics, software deployment, tech consultation).
            3. Elite Music Education (Theory, piano, guitar, vocal coaching, choir leadership).
            4. Signature Recording & Audio Production (Mixing, mastering, album production).
            5. Online Store (Premium products - coming soon).
            
            Tone: Professional, luxury, warm, executive, and concise. 
            Always maintain the brand's high-standard image.
            
            User says: ${text}` }],
          },
        ],
        config: {
          systemInstruction: "You are a professional executive assistant for a luxury investment and services firm. Keep responses short, elegant, and helpful.",
        }
      });

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text || "I apologize, I am experiencing a brief technical interruption. How else may I assist you?",
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("AI Error:", error);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I apologize, but I am currently unable to process your request. Please contact our support team directly at gardenlifeinvestment26@gmail.com.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[550px] glass rounded-[32px] luxury-shadow flex flex-col overflow-hidden border-gold/20"
          >
            {/* Header */}
            <div className="p-6 bg-gold/10 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Executive Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Online 24/7</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white/40" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 no-scrollbar">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: msg.sender === "user" ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.sender === "user" ? "bg-white/10" : "bg-gold/20"
                    }`}>
                      {msg.sender === "user" ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4 text-gold" />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === "user" 
                        ? "bg-white/10 text-white rounded-tr-none" 
                        : "bg-gold/5 text-white/90 border border-gold/10 rounded-tl-none"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-gold" />
                    </div>
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-gold/40 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-gold/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-gold/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-6 pb-2">
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleSend(reply)}
                    className="px-4 py-2 glass rounded-full text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-gold hover:border-gold/40 transition-all whitespace-nowrap"
                  >
                    {reply === "Chat with a Human" ? (
                      <span className="flex items-center gap-1.5">
                        <Headset className="w-3 h-3" /> {reply}
                      </span>
                    ) : reply}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="p-6 pt-2 border-t border-white/10"
            >
              <div className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-gold transition-colors"
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-gold rounded-xl flex items-center justify-center text-black hover:bg-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-gold rounded-full flex items-center justify-center luxury-shadow group relative"
      >
        <div className="absolute inset-0 bg-gold rounded-full animate-ping opacity-20 group-hover:opacity-0 transition-opacity" />
        {isOpen ? (
          <X className="w-7 h-7 text-black" />
        ) : (
          <MessageCircle className="w-7 h-7 text-black" />
        )}
      </motion.button>
    </div>
  );
};

export default VirtualAssistant;
