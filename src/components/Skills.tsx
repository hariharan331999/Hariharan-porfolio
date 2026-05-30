"use client";

import { motion } from "framer-motion";

const skills = [
  "React JS",
  "React Native",
  "JavaScript (ES6+)",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Bootstrap 5",
  "Tailwind CSS",
  "UI/UX Design",
  "Figma",
  "REST API Integration",
  "Nginx Server"
];

export function Skills() {
  return (
    <section id="skills" className="bg-transparent text-white py-24 px-6 md:px-12 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Technical Expertise</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            A comprehensive toolkit for building scalable, high-performance web and mobile applications.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.1, rotate: [0, -5, 5, -5, 0], transition: { duration: 0.4 } }}
              className="px-6 py-3 rounded-full bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-md text-zinc-300 font-medium hover:text-white hover:border-zinc-500 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.02)] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] cursor-pointer"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
