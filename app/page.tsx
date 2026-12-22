import DashboardPreview from "@/components/DashboardPreview";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-blue-50">
      <Navbar />
      <Hero />
      <Features />
    </main>
  );
}