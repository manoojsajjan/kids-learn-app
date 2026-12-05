import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  const sections = [
    { name: "Alphabets", color: "from-pink-400 to-pink-600", path: "/alphabets" },
    { name: "Numbers", color: "from-yellow-400 to-yellow-600", path: "/numbers" },
    { name: "Colors", color: "from-green-400 to-green-600", path: "/colors" },
    { name: "Quiz", color: "from-blue-400 to-blue-600", path: "/quiz" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-yellow-100 flex flex-col items-center justify-center text-center px-4 py-10">
      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pink-600 mb-6 leading-tight"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        🌈 Welcome to <br className="sm:hidden" /> Kids Learn 🌈
      </motion.h1>

      <motion.p
        className="text-base sm:text-lg text-gray-700 mb-10 max-w-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Fun and interactive way to learn alphabets, numbers, and colors — with
        cute animations and sounds!
      </motion.p>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-2xl">
        {sections.map((section, i) => (
          <motion.div
            key={section.name}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              to={section.path}
              className={`block bg-gradient-to-r ${section.color} text-white font-bold py-5 sm:py-6 rounded-2xl shadow-lg text-lg sm:text-xl md:text-2xl hover:shadow-xl transition-all`}
            >
              {section.name}
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
