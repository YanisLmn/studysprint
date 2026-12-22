"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  Upload,
  Brain,
  ClipboardCheck,
  CalendarDays,
  Settings,
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Mes cours",
    href: "/courses",
    icon: BookOpen,
  },
  {
    name: "Importer",
    href: "/upload",
    icon: Upload,
  },
  {
    name: "Flashcards",
    href: "/flashcards",
    icon: Brain,
  },
  {
    name: "Quiz",
    href: "/quiz",
    icon: ClipboardCheck,
  },
  {
    name: "Planning",
    href: "/planning",
    icon: CalendarDays,
  },
  {
    name: "Paramètres",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r p-6">
      <h2 className="text-2xl font-bold mb-8">
        📚 StudySprint
      </h2>

      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-slate-100 transition"
            >
              <Icon size={20} />
              {link.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}