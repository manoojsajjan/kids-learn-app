import { motion } from "framer-motion";
import AlphabetCard from "./AlphabestCart";

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Alphabets() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-pink-100 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold text-pink-700 mb-8">
        ✨ Learn Alphabets ✨
      </h1>

      <motion.div
        className="grid grid-cols-4 sm:grid-cols-6 gap-6"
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
        {alphabets.map((letter) => (
          <AlphabetCard key={letter} letter={letter} />
        ))}
      </motion.div>
    </div>
  );
}
