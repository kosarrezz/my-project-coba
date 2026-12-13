
const STORAGE_KEY = "courseCompare";

export const getCompareCourses = () => {
  try {
    const courses = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    return Array.isArray(courses) ? courses : [];
  } catch {
    return [];
  }
};

export const saveCompareCourses = (courses) => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
};

export const clearCompareCourses = () => {
  sessionStorage.removeItem(STORAGE_KEY);
};
