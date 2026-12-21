const KEY = "cartivo_recently_viewed";
const MAX_ITEMS = 10;

export const readRecentlyViewed = (): number[] => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];

    return Array.isArray(parsed)
      ? parsed.filter((el): el is number => typeof el === "number")
      : [];
  } catch {
    return [];
  }
};

export const addRecentlyViewed = (id: number) => {
  try {
    const next = [id, ...readRecentlyViewed().filter((el) => el !== id)].slice(
      0,
      MAX_ITEMS,
    );
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage unavailable (private mode, quota): skip silently
  }
};