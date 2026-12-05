import { motion } from "framer-motion";

const animals = [
  { name: "Cat", image: "https://img.icons8.com/?size=100&id=ftgzqv4ry3uF&format=png&color=000000" },
  { name: "Dog", image: "https://cdn-icons-png.flaticon.com/512/616/616408.png" },
  { name: "Elephant", image: "https://img.icons8.com/?size=100&id=101717&format=png&color=000000"},
  { name: "Lion", image: "https://img.icons8.com/?size=100&id=33035&format=png&color=000000" },
  { name: "Monkey", image: "https://img.icons8.com/?size=100&id=ENIsUf4V8Y7a&format=png&color=000000" },
  { name: "Cow", image: "https://img.icons8.com/?size=100&id=bMylUSWbVIBr&format=png&color=000000" },
  { name: "Tiger", image: "https://img.icons8.com/?size=100&id=7uJob2d9mFBS&format=png&color=000000" },
  { name: "Rabbit", image: "https://img.icons8.com/?size=100&id=QUGiAMjXC6Iq&format=png&color=000000" },
  { name: "Bear", image: "https://img.icons8.com/?size=100&id=yPTcBK5dVgwT&format=png&color=000000" },
  
];

export default function Animals() {
  const speakAnimal = (name) => {
    const utter = new SpeechSynthesisUtterance(name);
    utter.pitch = 1.1;
    utter.rate = 0.8;
    utter.lang = "en-US";
    speechSynthesis.speak(utter);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-orange-100 flex flex-col items-center text-center py-8 px-4">
      <motion.h1
        className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-orange-600 mb-8"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        🐾 Learn Animals 🐾
      </motion.h1>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 sm:gap-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
      >
        {animals.map((animal) => (
          <motion.div
            key={animal.name}
            className="bg-white rounded-3xl shadow-xl border-4 border-orange-300 flex flex-col items-center p-4 cursor-pointer hover:shadow-2xl transition-all"
            whileHover={{
              scale: 1.1,
              rotate: [0, 3, -3, 0],
              backgroundColor: "#fff7ed",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => speakAnimal(animal.name)}
          >
            <img
              src={animal.image}
              alt={animal.name}
              className="w-20 h-20 sm:w-24 sm:h-24 object-contain mb-3"
            />
            <motion.h2
              className="text-xl sm:text-2xl font-bold text-orange-700 select-none"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              {animal.name}
            </motion.h2>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
