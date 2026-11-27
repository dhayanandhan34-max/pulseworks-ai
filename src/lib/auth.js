
const USERS_KEY = "pulseworks_users";
const SESSION_KEY = "pulseworks_session";

export function getUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

export function registerUser(user) {
  const users = getUsers();
  const email = user.email.trim().toLowerCase();

  if (users.some((item) => item.email.toLowerCase() === email)) {
    return { success: false, message: "This email is already registered." };
  }

  const newUser = {
    id: Date.now(),
    fullName: user.fullName.trim(),
    email,
    password: user.password,
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true };
}

export function loginUser(email, password) {
  const users = getUsers();

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === email.trim().toLowerCase() &&
      item.password === password
  );

  if (!user) {
    return { success: false, message: "Invalid email or password." };
  }

  const session = {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  return { success: true, user: session };
}

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}
