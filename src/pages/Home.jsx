import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  BookOpen,
  MessageSquare,
  Target,
  Heart,
  Sun,
  Moon,
  Activity,
  Send,
  Bot,
  User,
} from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

const Home = () => {
  const [quote, setQuote] = useState("");
  const [today, setToday] = useState(new Date());
  const [stats, setStats] = useState({ journal: 0, focus: 0, chat: 0 });
  const [darkMode, setDarkMode] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hey Ramki 👋, how are you feeling today?" },
  ]);
  const [input, setInput] = useState("");

  const quotes = [
    "Every sunrise brings new strength and new thoughts. 🌅",
    "Small progress is still progress — keep going. 💪",
    "Your mind is your greatest tool — take care of it. 🧘‍♂️",
    "Focus on growth, not perfection. 🌱",
    "You are your best project. 🚀",
  ];

  const chartData = [
    { day: "Mon", focus: 2 },
    { day: "Tue", focus: 3 },
    { day: "Wed", focus: 1 },
    { day: "Thu", focus: 4 },
    { day: "Fri", focus: 3 },
    { day: "Sat", focus: 5 },
    { day: "Sun", focus: 2 },
  ];

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    const storedJournals =
      JSON.parse(localStorage.getItem("mindmate_journal")) || [];
    const storedFocus = localStorage.getItem("mindmate_focus_sessions") || 0;
    const storedChats = localStorage.getItem("mindmate_chat_sessions") || 0;

    setStats({
      journal: storedJournals.length,
      focus: Number(storedFocus),
      chat: Number(storedChats),
    });
  }, []);

  const hours = today.getHours();
  const greeting =
    hours < 12
      ? "Good Morning ☀️"
      : hours < 18
      ? "Good Afternoon 🌞"
      : "Good Evening 🌙";

  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // Chat handling
  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { from: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "That's great! Keep it up, Ramki 💬" },
      ]);
    }, 1000);
  };

  return (
    <div
      className={`flex flex-col items-center min-h-screen py-10 transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100"
          : "bg-gradient-to-br from-indigo-100 via-white to-indigo-200 text-gray-900"
      }`}
    >
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-white/20 backdrop-blur-md shadow-md hover:scale-105 transition"
        >
          {darkMode ? (
            <Sun className="text-yellow-400 w-5 h-5" />
          ) : (
            <Moon className="text-indigo-600 w-5 h-5" />
          )}
        </button>
      </div>

      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-lg flex flex-col md:flex-row items-center justify-between"
      >
        <div className="text-center md:text-left space-y-3">
          <h1 className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
            {greeting}, Ramki 👋
          </h1>
          <p className="italic text-sm md:text-base">{quote}</p>
          <p className="flex items-center justify-center md:justify-start text-indigo-500 dark:text-indigo-300 gap-2">
            <CalendarDays className="w-5 h-5" /> {formattedDate}
          </p>
        </div>
      </motion.div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-4xl mt-8">
        {[
          {
            icon: <BookOpen className="w-6 h-6 text-indigo-500" />,
            label: "Journal Entries",
            value: stats.journal,
            bg: "bg-indigo-100 dark:bg-indigo-900/30",
          },
          {
            icon: <Target className="w-6 h-6 text-green-500" />,
            label: "Focus Sessions",
            value: stats.focus,
            bg: "bg-green-100 dark:bg-green-900/30",
          },
          {
            icon: <MessageSquare className="w-6 h-6 text-yellow-500" />,
            label: "AI Chats",
            value: stats.chat,
            bg: "bg-yellow-100 dark:bg-yellow-900/30",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className={`${item.bg} p-5 rounded-2xl shadow-md flex flex-col items-center transition`}
          >
            {item.icon}
            <p className="font-semibold text-lg mt-2">{item.value}</p>
            <p className="text-sm opacity-70">{item.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Focus Chart */}
      <div className="w-full max-w-4xl bg-white/20 backdrop-blur-md rounded-3xl shadow p-6 border mt-10">
        <h3 className="flex items-center justify-center gap-2 text-indigo-600 dark:text-indigo-300 font-semibold mb-3">
          <Activity className="w-5 h-5" /> Weekly Focus Trend
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <Tooltip />
            <Line
              type="monotone"
              dataKey="focus"
              stroke="#4f46e5"
              strokeWidth={3}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Chat Interface */}
      <div className="w-full max-w-4xl mt-10 bg-white/20 backdrop-blur-md rounded-3xl shadow-md p-6 border flex flex-col h-96">
        <h3 className="text-indigo-600 dark:text-indigo-300 font-semibold mb-3 flex items-center gap-2">
          <Bot className="w-5 h-5" /> MindMate Chat
        </h3>
        <div className="flex-1 overflow-y-auto space-y-3 mb-3">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.from === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-3 rounded-2xl max-w-xs ${
                  msg.from === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                }`}
              >
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-2 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Type your message..."
          />
          <button
            onClick={handleSend}
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-xl"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-sm mt-10 flex items-center gap-2"
      >
        <Heart className="w-4 h-4 text-pink-500" /> Keep improving yourself —
        your journey matters 🌿
      </motion.p>
    </div>
  );
};

export default Home;
