export type UserSettings = {
  firstName: string;
  studyLevel: string;
  dailyGoal: number;
};

const STORAGE_KEY = "studysprint-settings";

const defaultSettings: UserSettings = {
  firstName: "",
  studyLevel: "",
  dailyGoal: 30,
};

export function getSettings(): UserSettings {
  if (typeof window === "undefined") {
    return defaultSettings;
  }

  const data = localStorage.getItem(STORAGE_KEY);

  return data
    ? { ...defaultSettings, ...JSON.parse(data) }
    : defaultSettings;
}

export function saveSettings(settings: UserSettings) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(settings)
  );

  window.dispatchEvent(new Event("settings-updated"));
}