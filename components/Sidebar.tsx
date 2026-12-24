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
  Menu,
  X,
  Zap,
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
  const [open, setOpen] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "",
    studyLevel: "",
    dailyGoal: 30,
  });

  const pathname = usePathname();

  useEffect(() => {
    function updateProfile() {
      setProfile(getSettings());
    }

    updateProfile();

    window.addEventListener(
      "settings-updated",
      updateProfile
    );

    return () => {
      window.removeEventListener(
        "settings-updated",
        updateProfile
      );
    };
  }, []);

  return (
    <>
      {/* Barre mobile */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-white px-5 py-4 lg:hidden">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-xl font-bold text-indigo-600"
        >
          <Zap size={24} />
          StudySprint
        </Link>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded={open}
          aria-controls="dashboard-sidebar"
          className="rounded-xl bg-slate-100 p-2 text-slate-700"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Fond sombre sur mobile */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Menu latéral */}
      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 shrink-0 flex-col overflow-y-auto border-r bg-white p-5 transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 ${
          open
            ? "translate-x-0 visible"
            : "-translate-x-full invisible lg:visible"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/dashboard"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 text-xl font-bold text-indigo-600"
          >
            <div className="rounded-xl bg-indigo-600 p-2 text-white">
              <Zap size={22} />
            </div>

            StudySprint
          </Link>

          <button
            onClick={() => setOpen(false)}
            aria-label="Fermer le menu"
            className="text-slate-500 lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {links.map(({ name, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={
                pathname === href ? "page" : undefined
              }
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                pathname === href
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={20} className="shrink-0" />
              {name}
            </Link>
          ))}
        </nav>

        {/* Profil dynamique */}
        <Link
          href="/settings"
          onClick={() => setOpen(false)}
          className="mt-6 flex items-center gap-3 border-t pt-5"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
            {profile.firstName.charAt(0).toUpperCase() || "?"}
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold">
              {profile.firstName || "Mon profil"}
            </p>

            <p className="truncate text-xs text-slate-500">
              {profile.studyLevel || "Compte étudiant"}
            </p>
          </div>
        </Link>
      </aside>
    </>
  );
}