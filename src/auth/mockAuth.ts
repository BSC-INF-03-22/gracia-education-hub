export type MockRole = "ceo" | "ict" | "edu";

const SESSION_KEY = "gracia_mock_role";

const MOCK_ACCOUNTS: {
  username: string;
  password: string;
  role: MockRole;
}[] = [
  {
    username: "admin",
    password: "admin",
    role: "ceo",
  },
  {
    username: "user",
    password: "user",
    role: "ict",
  },
  {
    username: "edu",
    password: "edu",
    role: "edu",
  },
];

export function authenticateMockUser(
  username: string,
  password: string
): MockRole | null {
  const account = MOCK_ACCOUNTS.find(
    (item) =>
      item.username === username.trim() &&
      item.password === password
  );

  return account?.role ?? null;
}

export function setMockRole(role: MockRole): void {
  sessionStorage.setItem(SESSION_KEY, role);
}

export function getMockRole(): MockRole | null {
  const role = sessionStorage.getItem(SESSION_KEY);

  if (role === "ceo" || role === "ict" || role === "edu") {
    return role;
  }

  return null;
}

export function clearMockSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}