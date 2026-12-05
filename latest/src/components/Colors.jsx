import { motion } from "framer-motion";

const colors = [
  { name: "Red", code: "#ef4444" },
  { name: "Blue", code: "#3b82f6" },
  { name: "Green", code: "#22c55e" },
  { name: "Yellow", code: "#eab308" },
  { name: "Orange", code: "#f97316" },
  { name: "Purple", code: "#a855f7" },
  { name: "Pink", code: "#ec4899" },
  { name: "Brown", code: "#92400e" },
  { name: "Black", code: "#000000" },
  { name: "White", code: "#ffffff" },
];

export default function Colors() {
  const speakColor = (name) => {
    const utter = new SpeechSynthesisUtterance(name);
    utter.pitch = 1.1;
    utter.rate = 0.8;
    utter.lang = "en-US";
    speechSynthesis.speak(utter);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-blue-100 flex flex-col items-center text-center py-10 px-4">
      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-pink-600 mb-8"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        🌈 Learn Colors 🌈
      </motion.h1>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 max-w-4xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08 },
          },
        }}
      >
        {colors.map((color) => (
          <motion.div
            key={color.name}
            className="rounded-3xl shadow-xl border-4 border-white flex flex-col items-center justify-center cursor-pointer aspect-square"
            style={{ backgroundColor: color.code }}
            whileHover={{
              scale: 1.15,
              rotate: [0, 5, -5, 0],
              boxShadow: "0px 0px 20px rgba(0,0,0,0.2)",
            }}
            whileTap={{ scale: 0.9 }}
            onClick={() => speakColor(color.name)}
          >
            <motion.h2
              className={`text-xl sm:text-2xl font-bold ${
                color.name === "White" ? "text-black" : "text-white"
              } drop-shadow-md select-none`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              {color.name}
            </motion.h2>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
