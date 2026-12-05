import { useState } from "react";
import { motion } from "framer-motion";

const quizData = [
  {
    question: "Which one is a color?",
    options: ["Cat", "Apple", "Red", "Dog"],
    answer: "Red",
  },
  {
    question: "Which one is an animal?",
    options: ["Lion", "Blue", "Car", "Table"],
    answer: "Lion",
  },
  {
    question: "Which number comes after 2?",
    options: ["1", "3", "5", "0"],
    answer: "3",
  },
  {
    question: "Which letter starts the word Apple?",
    options: ["B", "A", "C", "Z"],
    answer: "A",
  },
  {
    question: "Which is used to write?",
    options: ["Pen", "Shoe", "Ball", "Chair"],
    answer: "Pen",
  },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);

    const utter = new SpeechSynthesisUtterance(option);
    speechSynthesis.speak(utter);

    setTimeout(() => {
      if (option === quizData[current].answer) {
        setScore((prev) => prev + 1);
      }

      if (current + 1 < quizData.length) {
        setCurrent((prev) => prev + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1000);
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-green-100 to-blue-100 p-4">
        <motion.h1
          className="text-3xl sm:text-4xl font-extrabold text-green-600 mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
        >
          🎉 Quiz Finished! 🎉
        </motion.h1>
        <motion.p
          className="text-xl sm:text-2xl font-semibold text-gray-700 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Your Score: {score} / {quizData.length}
        </motion.p>
        <motion.button
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-2xl shadow-md text-lg"
          whileTap={{ scale: 0.9 }}
          onClick={restartQuiz}
        >
          Restart Quiz 🔄
        </motion.button>
      </div>
    );
  }

  const question = quizData[current];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-pink-100 flex flex-col items-center justify-center p-4">
      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-yellow-600 mb-6 text-center"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        🧠 Fun Quiz Time! 🧠
      </motion.h1>

      <motion.div
        className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 w-full max-w-md text-center"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
          {question.question}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {question.options.map((option) => (
            <motion.button
              key={option}
              onClick={() => handleAnswer(option)}
              className={`py-3 rounded-2xl font-semibold text-lg sm:text-xl shadow-md border-2 transition-all ${
                selected === option
                  ? option === question.answer
                    ? "bg-green-400 border-green-500 text-white"
                    : "bg-red-400 border-red-500 text-white"
                  : "bg-white hover:bg-yellow-100 border-yellow-300 text-gray-700"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={selected !== null}
            >
              {option}
            </motion.button>
          ))}
        </div>

        <p className="mt-6 text-gray-600 text-sm">
          Question {current + 1} of {quizData.length}
        </p>
      </motion.div>
    </div>
  );
}
