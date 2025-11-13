import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Sparkles } from "lucide-react";

const Journal = () => {
  const [entry, setEntry] = useState("");
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("mindmate_journal");
    return saved ? JSON.parse(saved) : [];
  });
  const [aiReflection, setAiReflection] = useState("");
  const [loading, setLoading] = useState(false);

  // Save entries to local storage
  useEffect(() => {
    localStorage.setItem("mindmate_journal", JSON.stringify(entries));
  }, [entries]);

  const handleAddEntry = () => {
    if (!entry.trim()) return;
    setEntries([
      { text: entry, date: new Date().toLocaleString() },
      ...entries,
    ]);
    setEntry("");
    simulateAIReflection();
  };

  const simulateAIReflection = () => {
    setLoading(true);
    setAiReflection("");
    setTimeout(() => {
      setAiReflection(
        "🌱 That’s a thoughtful reflection. Remember, progress happens one step at a time — be kind to yourself."
      );
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center text-center space-y-5">
      <h2 className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
        <BookOpen className="text-indigo-500" /> Daily Journal 📖
      </h2>

      <textarea
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
        placeholder="Write your thoughts..."
        rows="4"
        className="w-full border border-indigo-200 rounded-xl p-3 text-sm resize-none 
        focus:ring-2 focus:ring-indigo-300 focus:outline-none bg-white/90"
      />

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleAddEntry}
        className="bg-indigo-600 text-white px-4 py-2 rounded-xl w-full hover:bg-indigo-700 transition flex items-center justify-center gap-2"
      >
        <Sparkles size={18} /> Reflect with AI
      </motion.button>

      {/* AI Reflection */}
      {loading ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-500 text-sm italic mt-2"
        >
          Thinking...
        </motion.p>
      ) : (
        aiReflection && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-green-700 text-sm mt-3 bg-green-50 p-3 rounded-xl shadow-sm"
          >
            {aiReflection}
          </motion.p>
        )
      )}

      {/* Journal Entries */}
      <div className="w-full mt-4 space-y-3 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-200">
        {entries.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white shadow-sm border border-indigo-100 rounded-xl p-3 text-left"
          >
            <p className="text-gray-700 text-sm">{item.text}</p>
            <p className="text-xs text-gray-400 mt-1">{item.date}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Journal;
