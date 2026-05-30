"use client";

import { Mail, Phone, MapPin, Globe } from "lucide-react";

export function Contact() {
  return (
    <footer id="contact" className="bg-black/40 backdrop-blur-md text-white py-12 px-6 md:px-12 border-t border-white/10 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Let&apos;s work together.</h2>
          <p className="text-zinc-500 max-w-sm">
            I am currently open to new opportunities and exciting frontend projects.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-zinc-400 font-medium text-sm md:text-base">
          <a href="mailto:itsyourshariharan@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors">
            <Mail size={18} />
            <span>itsyourshariharan@gmail.com</span>
          </a>
          <a href="tel:9361899029" className="flex items-center gap-3 hover:text-white transition-colors">
            <Phone size={18} />
            <span>9361899029</span>
          </a>
          <div className="flex items-center gap-3">
            <MapPin size={18} />
            <span>Shengottai</span>
          </div>
          <a href="https://hariharan99portfolio.netlify.app" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
            <Globe size={18} />
            <span>hariharan99portfolio.netlify.app</span>
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-zinc-900 text-center text-sm text-zinc-600 flex justify-between items-center">
        <p>© {new Date().getFullYear()} A. Hari Haran. All rights reserved.</p>
        <p>Built with Next.js & Framer Motion</p>
      </div>
    </footer>
  );
}
