import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, User, Bot, Menu } from "lucide-react";

const AIChat = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hey Ramki! 👋 How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg = { sender: "user", text: input };
    setMessages([...messages, newMsg]);
    setInput("");

    // Simulate bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "I'm processing your request 🤖..." },
      ]);
    }, 800);
  };

  return (
    <div className="flex w-full h-[500px] sm:h-[550px] bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden border border-indigo-100">
      {/* 🌙 Sidebar */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{
          x: sidebarOpen ? 0 : -100,
          opacity: sidebarOpen ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
        className={`${
          sidebarOpen ? "w-48 sm:w-56" : "w-0"
        } bg-indigo-600 text-white p-4 flex flex-col gap-4 overflow-hidden`}
      >
        <h3 className="text-lg font-semibold mb-2">Chat Topics</h3>
        <ul className="space-y-2 text-sm">
          <li className="hover:bg-indigo-500 p-2 rounded-md cursor-pointer">
            🧠 AI Assistant
          </li>
          <li className="hover:bg-indigo-500 p-2 rounded-md cursor-pointer">
            💡 Productivity Tips
          </li>
          <li className="hover:bg-indigo-500 p-2 rounded-md cursor-pointer">
            🎯 Focus Coaching
          </li>
          <li className="hover:bg-indigo-500 p-2 rounded-md cursor-pointer">
            📖 Journal Reflection
          </li>
        </ul>
      </motion.div>

      {/* 💬 Chat Area */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-indigo-50">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-full hover:bg-indigo-200 transition"
          >
            <Menu className="w-5 h-5 text-indigo-700" />
          </button>
          <h2 className="font-semibold text-indigo-700 text-lg">
            AI Chat Assistant
          </h2>
          <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-md">
            <User className="w-4 h-4" />
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-br from-indigo-50 to-white">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] p-3 rounded-xl shadow-sm ${
                  msg.sender === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-white border border-indigo-100 text-gray-700"
                }`}
              >
                <p className="text-sm">{msg.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="p-3 border-t bg-white flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-300 outline-none text-sm"
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 transition"
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
