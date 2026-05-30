"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function Overlay() {
  const { scrollYProgress } = useScroll();

  // Section 1: A. Hari Haran (Fades in 0% to 5%, Visible 5% to 10%, Fades out 10% to 15%)
  const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.1, 0.15], [0, 1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], [50, -50]);

  // Section 2: Crafting seamless... (Fades in 25% to 30%, Visible 30% to 40%, Fades out 40% to 45%)
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

  return (
    <div className="absolute inset-0 w-full h-full max-w-7xl mx-auto px-6 md:px-12 pointer-events-none">
      
      {/* Section 1: Name and Title */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="absolute top-[35%] md:top-[40%] left-6 md:left-12 flex flex-col items-start text-left max-w-xl md:max-w-2xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-xl mb-4">
          A. Hari Haran
        </h1>
        <p className="text-lg md:text-xl text-zinc-300 font-medium tracking-wide drop-shadow-lg">
          Frontend Developer | React Native & React JS Specialist
        </p>
      </motion.div>

      {/* Section 2: Crafting seamless... */}
      <motion.div 
        style={{ opacity: opacity2, y: y2 }}
        className="absolute top-[35%] md:top-[40%] left-6 md:left-12 flex flex-col items-start text-left max-w-xl md:max-w-2xl"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white leading-[1.1] drop-shadow-xl">
          Crafting seamless <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-500 drop-shadow-none">
            digital experiences
          </span> <br />
          for 4+ years.
        </h2>
        <p className="mt-4 text-lg md:text-xl text-zinc-300 drop-shadow-lg leading-relaxed">
          I turn complex ideas into high-performance web and mobile apps that users actually love.
        </p>
      </motion.div>

    </div>
  );
}
