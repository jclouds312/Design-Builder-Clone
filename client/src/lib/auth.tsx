import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { MOCK_USERS } from "./mock-data";
import { useToast } from "@/hooks/use-toast";

type User = {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string | null;
  role?: string | null;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = "figma-builder-token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate session restoration
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (storedToken) {
      const foundUser = MOCK_USERS.find(u => u.id === storedToken); // Simple token mock
      if (foundUser) {
        setUser(foundUser);
      } else {
        localStorage.removeItem(TOKEN_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const foundUser = MOCK_USERS.find(u => u.email === email && u.password === password);

    if (!foundUser) {
      throw new Error("Invalid email or password");
    }

    const mockToken = foundUser.id; // Use ID as token for simplicity in mock
    localStorage.setItem(TOKEN_KEY, mockToken);
    setToken(mockToken);
    setUser(foundUser);
    
    return Promise.resolve();
  };

  const register = async (username: string, email: string, password: string) => {
     // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // In a real mock, we'd add to MOCK_USERS, but for now we just log it and fail or mock success
    // Let's mock success with a new user object
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      email,
      password,
      role: "client",
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
    };
    
    const mockToken = newUser.id;
    localStorage.setItem(TOKEN_KEY, mockToken);
    setToken(mockToken);
    setUser(newUser);
    
    return Promise.resolve();
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    toast({ title: "Logged out", description: "You have been successfully logged out." });
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
