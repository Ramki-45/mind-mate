import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";

const AIChat = () => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hey there 👋 How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI reply
    setTimeout(() => {
      const aiReply = {
        sender: "ai",
        text: "I hear you 💭 Remember, every day is a new start. What’s one small thing you can do to feel better today?",
      };
      setMessages((prev) => [...prev, aiReply]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="w-full flex flex-col">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center gap-2">
        <Sparkles className="text-indigo-500" />
        AI Motivation Chat 💬
      </h2>

      <div
        className="flex flex-col gap-3 p-4 bg-indigo-50/60 rounded-2xl h-72 overflow-y-auto shadow-inner
        scrollbar-thin scrollbar-thumb-indigo-200 scrollbar-track-transparent"
      >
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`max-w-[80%] p-3 rounded-2xl text-sm md:text-base shadow-sm
              ${
                msg.sender === "user"
                  ? "self-end bg-indigo-600 text-white rounded-br-none"
                  : "self-start bg-white text-gray-700 rounded-bl-none"
              }`}
          >
            {msg.text}
          </motion.div>
        ))}

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="self-start bg-white text-gray-500 px-3 py-2 rounded-2xl rounded-bl-none text-sm"
          >
            AI is typing...
          </motion.div>
        )}
      </div>

      <div className="flex items-center gap-2 mt-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type how you feel today..."
          rows="2"
          className="flex-grow border border-indigo-200 rounded-xl p-3 text-sm resize-none 
          focus:ring-2 focus:ring-indigo-300 focus:outline-none bg-white/90"
        />
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleSend}
          className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition"
        >
          <Send size={18} />
        </motion.button>
      </div>
    </div>
  );
};

export default AIChat;
