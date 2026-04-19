import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { currentUser } from "@/lib/mockData";

interface AuthUser {
  id: string;
  username: string;
  name: string;
  email: string;
  bio?: string | null;
  avatar?: string | null;
  coverPhoto?: string | null;
  website?: string | null;
  location?: string | null;
  isPrivate: boolean;
  isVerified: boolean;
  isAdmin: boolean;
  isBanned: boolean;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  isFollowing: boolean;
  createdAt: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("flarix_token");
    if (token) {
      setUser(currentUser as AuthUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 800));
    localStorage.setItem("flarix_token", "mock_jwt_token_" + Date.now());
    localStorage.setItem("flarix_user", JSON.stringify({ ...currentUser, email }));
    setUser({ ...currentUser, email } as AuthUser);
  };

  const signup = async (name: string, username: string, email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 1000));
    const newUser = { ...currentUser, name, username, email };
    localStorage.setItem("flarix_token", "mock_jwt_token_" + Date.now());
    localStorage.setItem("flarix_user", JSON.stringify(newUser));
    setUser(newUser as AuthUser);
  };

  const logout = () => {
    localStorage.removeItem("flarix_token");
    localStorage.removeItem("flarix_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
