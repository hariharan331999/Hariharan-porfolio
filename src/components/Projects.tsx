"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code } from "lucide-react";

const projects = [
  {
    title: "LivFit Health Monitor",
    description: "A complete fitness tracking app designed from scratch. Handled everything from wireframe flow to productionizing using Nginx and TypeScript.",
    tags: ["TypeScript", "React", "Nginx", "Figma"],
    link: "#",
  },
  {
    title: "Vehicle Service Platform",
    description: "Real-time service tracking and payment integration for automotive repair providers. Includes live booking features.",
    tags: ["React Native", "REST API", "Payments"],
    link: "#",
  },
  {
    title: "Kiya Cosmetics Ecosystem",
    description: "A multi-platform e-commerce solution for the beauty industry, encompassing Customer, Seller, and Admin apps.",
    tags: ["React JS", "E-Commerce", "Tailwind CSS"],
    link: "#",
  }
];

export function Projects() {
  return (
    <section id="projects" className="bg-transparent text-white py-32 px-6 md:px-12 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Selected Work</h2>
          <div className="h-[1px] w-full bg-zinc-800" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ scale: 1.03, y: -10, boxShadow: "0px 20px 40px rgba(0,0,0,0.8)" }}
              transition={{ duration: 0.6, delay: idx * 0.1 + 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col justify-between p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-xl hover:bg-zinc-900/60 transition-colors duration-500 overflow-hidden h-[400px] cursor-pointer"
            >
              {/* Subtle gradient glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map((tag, tagIdx) => (
                      <span key={tagIdx} className="text-xs font-medium px-3 py-1 rounded-full bg-zinc-800 text-zinc-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white">
                    <ArrowUpRight size={20} />
                  </a>
                </div>
                <h3 className="text-3xl font-bold tracking-tight mb-4">{project.title}</h3>
                <p className="text-zinc-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="pt-8 border-t border-zinc-800/50 flex justify-between items-center text-sm font-medium text-zinc-500 group-hover:text-zinc-300 transition-colors relative z-10">
                <span>View Case Study</span>
                <Code size={18} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
