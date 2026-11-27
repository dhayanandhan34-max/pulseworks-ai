// Tiny local store so tasks created in the form show up on the dashboard.
const KEY = "pulseworks_tasks";
export const loadTasks = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};
export const saveTask = (task) => {
  const all = [{ id: Date.now(), ...task }, ...loadTasks()];
  localStorage.setItem(KEY, JSON.stringify(all));
  return all;
};
export const clearTasks = () => localStorage.removeItem(KEY);
