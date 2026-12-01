import lessons from "../assets/lessons.json";

type Lesson = { title: string; preview?: string };

export type CourseModule = {
  label: string;
  lessons: Lesson[];
  lectures: number;
  minutes: number;
  duration: string;
  badge?: string;
  defaultOpen?: boolean;
};

export const formatDuration = (totalMinutes: number) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (!hours) return `${minutes} Min`;
  const hourLabel = `${hours} Hour${hours > 1 ? "s" : ""}`;
  return minutes ? `${hourLabel} ${minutes} Min` : hourLabel;
};

// Add new modules here. Lesson counts and total course length update automatically.
const moduleData: Omit<CourseModule, "lectures" | "duration">[] = [
  {
    label: "Module 1 - Nuxt Basics (Recipe Application MVP)",
    lessons: lessons.sectionOneLessons,
    minutes: 77,
  },
  {
    label: "Module 2 - Nuxt UI",
    lessons: lessons.sectionTwoLessons,
    minutes: 33,
  },
  {
    label: "Module 3 - Server Routes",
    lessons: lessons.sectionThreeLessons,
    minutes: 40,
  },
  {
    label: "Module 4 - Middleware",
    lessons: lessons.sectionFourLessons,
    minutes: 30,
  },
  {
    label: "Module 5 - Basic Authentication With Supabase",
    lessons: lessons.sectionFiveLessons,
    minutes: 36,
  },
  {
    label: "Module 6 - OAuth (Google) With Supabase",
    lessons: lessons.sectionSixLessons,
    minutes: 13,
  },
  {
    label: "Module 7 - Profile Page With Supabase",
    lessons: lessons.sectionSevenLessons,
    minutes: 75,
  },
  {
    label: "Module 8 - Recipe Creator",
    lessons: lessons.sectionEightLessons,
    minutes: 52,
  },
  {
    label: "Module 9 - Recipe CRUD Capabilities",
    badge: "New",
    lessons: lessons.sectionNineLessons,
    minutes: 62,
    defaultOpen: true,
  },
];

export const useCourseModules = () => {
  const modules: CourseModule[] = moduleData.map((m) => ({
    ...m,
    lectures: m.lessons.length,
    duration: formatDuration(m.minutes),
  }));

  const totalLessons = modules.reduce((sum, m) => sum + m.lectures, 0);
  const totalMinutes = modules.reduce((sum, m) => sum + m.minutes, 0);

  // e.g. 418 min -> "Nearly 7 hours", 400 min -> "6.5+ hours".
  const nextHour = Math.ceil(totalMinutes / 60);
  const minutesShort = nextHour * 60 - totalMinutes;
  const totalHoursLabel =
    minutesShort > 0 && minutesShort <= 10
      ? `Nearly ${nextHour} hours`
      : `${Math.floor(totalMinutes / 30) / 2}+ hours`;

  return { modules, totalLessons, totalMinutes, totalHoursLabel };
};
