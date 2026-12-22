export type Course = {
  id: string;
  name: string;
  text: string;
  pages: number;
  words: number;
  createdAt: string;
};

const STORAGE_KEY = "studysprint-courses";

export function getCourses(): Course[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : [];
}

export function saveCourse(
  name: string,
  text: string,
  pages: number
): Course {
  const courses = getCourses();

  const course: Course = {
    id: crypto.randomUUID(),
    name: name.replace(/\.pdf$/i, ""),
    text,
    pages,
    words: text.trim().split(/\s+/).length,
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([course, ...courses])
  );

  return course;
}

export function deleteCourse(id: string) {
  const courses = getCourses();

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      courses.filter((course) => course.id !== id)
    )
  );
}