import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const sections = [
    {
      name: "Alphabets",
      path: "/alphabets",
      color: "from-pink-400 to-rose-500",
      emoji: "🔤",
    },
    {
      name: "Numbers",
      path: "/numbers",
      color: "from-green-400 to-emerald-500",
      emoji: "🔢",
    },
    {
      name: "Colors",
      path: "/colors",
      color: "from-yellow-400 to-orange-500",
      emoji: "🎨",
    },
    {
      name: "Animals",
      path: "/animals",
      color: "from-blue-400 to-sky-500",
      emoji: "🐶",
    },
    {
      name: "Quiz",
      path: "/quiz",
      color: "from-purple-400 to-indigo-500",
      emoji: "🧠",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-green-100 flex flex-col items-center justify-center p-6">
      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-sky-600 mb-10 text-center"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 120 }}
      >
        🌟 Welcome to Kids Learning App 🌟
      </motion.h1>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8 max-w-5xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
        }}
      >
        {sections.map((section) => (
          <motion.div
            key={section.name}
            whileHover={{ scale: 1.1, rotate: [0, 2, -2, 0] }}
            whileTap={{ scale: 0.9 }}
            className={`bg-gradient-to-br ${section.color} text-white rounded-3xl shadow-xl p-6 sm:p-8 text-center cursor-pointer transition-all hover:shadow-2xl`}
          >
            <Link to={section.path}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 120 }}
                className="flex flex-col items-center justify-center"
              >
                <span className="text-5xl sm:text-6xl mb-4 drop-shadow-md">
                  {section.emoji}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold drop-shadow-md">
                  {section.name}
                </h2>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
