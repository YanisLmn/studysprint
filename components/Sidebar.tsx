"use client";
import { useEffect, useState } from "react";
import { getSettings } from "@/lib/settings";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Upload,
  Brain,
  ClipboardCheck,
  CalendarDays,
  Settings,
} from "lucide-react";

const links = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Mes cours", href: "/courses", icon: BookOpen },
  { name: "Mes résumés", href: "/summaries", icon: FileText },
  { name: "Importer", href: "/upload", icon: Upload },
  { name: "Flashcards", href: "/flashcards", icon: Brain },
  { name: "Quiz", href: "/quiz", icon: ClipboardCheck },
  { name: "Planning", href: "/planning", icon: CalendarDays },
  { name: "Paramètres", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [profile, setProfile] = useState({
  firstName: "",
  studyLevel: "",
  dailyGoal: 30,
});

useEffect(() => {
  function updateProfile() {
    setProfile(getSettings());
  }

  updateProfile();

  window.addEventListener("settings-updated", updateProfile);

  return () => {
    window.removeEventListener("settings-updated", updateProfile);
  };
}, []);
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-white border-r p-6 flex flex-col">
      <h1 className="text-2xl font-bold text-indigo-600 mb-10">
        ⚡ StudySprint
      </h1>

      <nav className="space-y-2 flex-1">
        {links.map(({ name, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
              pathname === href
                ? "bg-indigo-600 text-white shadow-md"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Icon size={20} />
            {name}
          </Link>
        ))}
      </nav>

      <div className="border-t pt-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
          {profile.firstName.charAt(0).toUpperCase() || "?"}
        </div>

        <div>
          <p className="font-semibold">{profile.firstName || "Mon profil"}</p>
          <p className="text-xs text-slate-500">
            {profile.studyLevel || "Compte étudiant"}
          </p>
        </div>
      </div>
    </aside>
  );
}