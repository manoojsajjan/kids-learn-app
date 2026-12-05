import { motion } from "framer-motion";

export default function Numbers() {
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  const speakNumber = (num) => {
    const utter = new SpeechSynthesisUtterance(num.toString());
    utter.pitch = 1.1;
    utter.rate = 0.8;
    utter.lang = "en-US";
    speechSynthesis.speak(utter);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-sky-100 flex flex-col items-center justify-center text-center p-4 sm:p-8">
      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-green-600 mb-8"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        🔢 Learn Numbers 🔢
      </motion.h1>

      <motion.div
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 sm:gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
        }}
      >
        {numbers.map((num) => (
          <motion.div
            key={num}
            className="bg-white rounded-2xl shadow-lg border-4 border-green-300 flex items-center justify-center cursor-pointer w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28"
            whileHover={{
              scale: 1.2,
              rotate: [0, 10, -10, 0],
              backgroundColor: "#dcfce7",
            }}
            whileTap={{ scale: 0.9 }}
            onClick={() => speakNumber(num)}
          >
            <motion.h2
              className="text-4xl sm:text-5xl font-extrabold text-green-700 select-none"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              {num}
            </motion.h2>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
