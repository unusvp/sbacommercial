"use client";
import * as React from "react";

export type MockUser = {
  id: string;
  name: string;
  email: string;
  role: "borrower" | "broker";
  company?: string;
};

type StoredUser = MockUser & { password: string };

type AuthContextValue = {
  user: MockUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signup: (data: {
    name: string;
    email: string;
    password: string;
    role: "borrower" | "broker";
    company?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
};

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

const USERS_KEY = "sbacl_users";
const SESSION_KEY = "sbacl_session";

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<MockUser | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      if (session) setUser(JSON.parse(session));
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  const login: AuthContextValue["login"] = async (email, password) => {
    await new Promise((r) => setTimeout(r, 500));
    const users = readUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      return { ok: false, error: "We couldn't find an account with that email and password." };
    }
    const { password: _pw, ...publicUser } = found;
    setUser(publicUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    return { ok: true };
  };

  const signup: AuthContextValue["signup"] = async ({ name, email, password, role, company }) => {
    await new Promise((r) => setTimeout(r, 500));
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "An account with that email already exists." };
    }
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
      role,
      company,
    };
    writeUsers([...users, newUser]);
    const { password: _pw, ...publicUser } = newUser;
    setUser(publicUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
