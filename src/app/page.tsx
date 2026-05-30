import { Header } from "@/components/Header";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Overlay } from "@/components/Overlay";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-gradient-to-br from-[#051324] via-[#0a0404] to-[#1f0603] min-h-screen">
      <Header />
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
