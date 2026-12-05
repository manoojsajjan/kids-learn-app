import { motion } from "framer-motion";

export default function AlphabetCard({ letter }) {
  const speakLetter = (char) => {
    const utter = new SpeechSynthesisUtterance(char);
    utter.pitch = 1.2;
    utter.rate = 0.8;
    utter.lang = "en-US";
    speechSynthesis.speak(utter);
  };

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg w-20 h-20 flex justify-center items-center cursor-pointer border-4 border-pink-300"
      whileHover={{
        scale: 1.2,
        rotate: [0, 10, -10, 0],
        backgroundColor: "#ffe4e6",
      }}
      whileTap={{ scale: 0.9 }}
      onClick={() => speakLetter(letter)}
    >
      <motion.h1
        className="text-4xl font-extrabold text-pink-700 select-none"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        {letter}
      </motion.h1>
    </motion.div>
  );
}
