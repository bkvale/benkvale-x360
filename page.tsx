import Hero from "@/components/Hero";
import WorkSection from "@/components/WorkSection";
import LabSection from "@/components/LabSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="relative z-10 flex flex-col gap-12">
       <Hero />
       <WorkSection />
       <LabSection />
       <ContactSection />
       
       <footer className="py-8 border-t border-white/5 text-center">
         <p className="font-tech text-xs text-gray-600 uppercase tracking-[0.3em]">
           © 2024 Ben Kvale // System Status: Optimal
         </p>
       </footer>
    </main>
  );
}
