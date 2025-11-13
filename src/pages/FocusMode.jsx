import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Target } from "lucide-react";

const FocusMode = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isActive, setIsActive] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    let timer;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) {
      setCompleted(true);
      setIsActive(false);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    if (completed) return;
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setCompleted(false);
    setTimeLeft(25 * 60);
  };

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");
  const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100;

  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <h2 className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
        <Target className="text-indigo-500" /> Focus Mode 🎯
      </h2>
      <p className="text-gray-600 text-sm md:text-base">
        Stay focused for 25 minutes — you’ve got this! 💪
      </p>

      {/* Circular Timer */}
      <div className="relative w-48 h-48">
        <svg className="w-full h-full rotate-[-90deg]">
          <circle
            cx="96"
            cy="96"
            r="85"
            stroke="#e5e7eb"
            strokeWidth="10"
            fill="none"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="85"
            stroke="#4f46e5"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 85}
            strokeDashoffset={2 * Math.PI * 85 * (1 - progress / 100)}
            initial={false}
            animate={{
              strokeDashoffset: 2 * Math.PI * 85 * (1 - progress / 100),
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-semibold text-indigo-700">
            {minutes}:{seconds}
          </span>
          <span className="text-sm text-gray-500 mt-1">min:sec</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleTimer}
          className={`px-6 py-2 rounded-xl text-white font-medium transition 
            ${
              isActive
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-green-600 hover:bg-green-700"
            }`}
        >
          {isActive ? (
            <div className="flex items-center gap-2">
              <Pause size={18} /> Pause
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Play size={18} /> Start
            </div>
          )}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={resetTimer}
          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-400 transition flex items-center gap-2"
        >
          <RotateCcw size={18} /> Reset
        </motion.button>
      </div>

      {/* Completion Message */}
      <AnimatePresence>
        {completed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-green-600 font-semibold"
          >
            🎉 Great job! You finished a full focus session. Take a short break
            ☕
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FocusMode;
