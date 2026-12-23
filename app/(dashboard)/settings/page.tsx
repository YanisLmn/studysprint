"use client";

import { useEffect, useState } from "react";
import { User, Target, Save, CheckCircle } from "lucide-react";

import {
  getSettings,
  saveSettings,
  type UserSettings,
} from "@/lib/settings";

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    firstName: "",
    studyLevel: "",
    dailyGoal: 30,
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  function updateSettings(values: Partial<UserSettings>) {
    setSettings((previous) => ({
      ...previous,
      ...values,
    }));

    setSaved(false);
  }

  function handleSave() {
    saveSettings(settings);
    setSaved(true);
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold">
        Paramètres
      </h1>

      <p className="mt-2 text-slate-500">
        Personnalise ton expérience StudySprint.
      </p>

      <div className="mt-8 flex items-center gap-5 rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-3xl font-bold text-white">
          {settings.firstName.charAt(0).toUpperCase() || "?"}
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            {settings.firstName || "Mon profil"}
          </h2>

          <p className="mt-1 text-slate-500">
            {settings.studyLevel || "Étudiant"}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <User className="text-indigo-600" />

          <h2 className="text-xl font-bold">
            Informations personnelles
          </h2>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <label className="mb-2 block font-medium">
              Prénom
            </label>

            <input
              value={settings.firstName}
              onChange={(e) =>
                updateSettings({ firstName: e.target.value })
              }
              placeholder="Ton prénom"
              className="w-full rounded-xl border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Niveau d'études
            </label>

            <select
              value={settings.studyLevel}
              onChange={(e) =>
                updateSettings({ studyLevel: e.target.value })
              }
              className="w-full rounded-xl border p-3"
            >
              <option value="">Choisir mon niveau</option>
              <option>Collège</option>
              <option>Lycée</option>
              <option>Licence 1</option>
              <option>Licence 2</option>
              <option>Licence 3</option>
              <option>Master</option>
              <option>Autre</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Target className="text-indigo-600" />

          <h2 className="text-xl font-bold">
            Objectif quotidien
          </h2>
        </div>

        <p className="mt-3 text-slate-500">
          Combien de temps souhaites-tu consacrer
          à tes révisions chaque jour ?
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[15, 30, 45, 60].map((minutes) => (
            <button
              key={minutes}
              onClick={() =>
                updateSettings({ dailyGoal: minutes })
              }
              className={`rounded-xl border-2 p-4 font-medium transition ${
                settings.dailyGoal === minutes
                  ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                  : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              {minutes} min
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleSave}
        className="mt-6 flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700"
      >
        <Save size={20} />
        Enregistrer mes paramètres
      </button>

      {saved && (
        <div className="mt-4 flex items-center gap-2 text-green-600">
          <CheckCircle size={20} />
          Paramètres enregistrés !
        </div>
      )}
    </div>
  );
}