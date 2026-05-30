"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const experience = [
  {
    role: "Frontend Developer",
    company: "Meshinfrasoft Private Limited",
    period: "Current",
    details: [
      "Developing full-scale digital ecosystems, including the Kiya Cosmetics marketplace.",
      "Building real-time vehicle service platforms with live booking and tracking.",
      "Engineered road maintenance apps connecting users with breakdown assistance providers.",
      "Optimized app performance and responsiveness, achieving a 35% increase in efficiency."
    ]
  },
  {
    role: "Frontend Developer",
    company: "Scoopy Digital & Univoorz",
    period: "Previous",
    details: [
      "Developed SEO-friendly interfaces using React and JavaScript.",
      "Integrated complex REST APIs for immigration guidance platforms using Tailwind and Bootstrap."
    ]
  }
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Alagappa University, Karaikudi",
    period: "2022–2024"
  },
  {
    degree: "Bachelor of Information Technology (B.Tech IT)",
    school: "Kalasalingam University, Krishnankovil",
    period: "2017–2020"
  }
];

export function Experience() {
  return (
    <section id="experience" className="bg-transparent text-white py-24 px-6 md:px-12 relative z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Experience Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="p-3 bg-zinc-900 rounded-2xl border border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
              <Briefcase className="text-red-400" />
            </div>
            <h2 className="text-4xl font-bold tracking-tighter">Experience</h2>
          </motion.div>

          <div className="space-y-12 pl-6 border-l border-zinc-800">
            {experience.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02, x: 10, backgroundColor: "rgba(255, 255, 255, 0.03)" }}
                className="relative pl-8 py-4 -ml-4 rounded-2xl border border-transparent hover:border-zinc-800 transition-colors cursor-default"
              >
                <div className="absolute w-4 h-4 bg-zinc-900 border-2 border-red-500/50 rounded-full -left-[1.05rem] top-1.5 shadow-[0_0_10px_rgba(239,68,68,0.2)]" />
                <h3 className="text-2xl font-bold">{exp.role}</h3>
                <p className="text-lg text-zinc-400 font-medium mb-1">{exp.company}</p>
                <p className="text-sm text-zinc-500 mb-4">{exp.period}</p>
                <ul className="space-y-2 text-zinc-400">
                  {exp.details.map((detail, dIdx) => (
                    <li key={dIdx} className="list-disc ml-4 leading-relaxed">{detail}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="p-3 bg-zinc-900 rounded-2xl border border-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.15)]">
              <GraduationCap className="text-orange-400" />
            </div>
            <h2 className="text-4xl font-bold tracking-tighter">Education</h2>
          </motion.div>

          <div className="space-y-12 pl-6 border-l border-zinc-800">
            {education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02, x: 10, backgroundColor: "rgba(255, 255, 255, 0.03)" }}
                className="relative pl-8 py-4 -ml-4 rounded-2xl border border-transparent hover:border-zinc-800 transition-colors cursor-default"
              >
                <div className="absolute w-4 h-4 bg-zinc-900 border-2 border-red-500/50 rounded-full -left-[1.05rem] top-1.5 shadow-[0_0_10px_rgba(239,68,68,0.2)]" />
                <h3 className="text-2xl font-bold">{edu.degree}</h3>
                <p className="text-lg text-zinc-400 font-medium mb-1">{edu.school}</p>
                <p className="text-sm text-zinc-500">{edu.period}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
