import { createContext, useContext, useState, ReactNode } from "react";

type UserRole = "citizen" | "officer" | "admin";

interface User {
  id: string;
  name: string;
  nameHi: string;
  role: UserRole;
  phone?: string;
  email?: string;
  village?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (role: UserRole, credentials: any) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (role: UserRole, credentials: any): Promise<boolean> => {
    // Mock login - in real app, this would call backend API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUsers: Record<UserRole, User> = {
      citizen: {
        id: "CIT-001",
        name: "Ramesh Kumar",
        nameHi: "रमेश कुमार",
        role: "citizen",
        phone: credentials.phone || "9876543210",
        village: "Rampur"
      },
      officer: {
        id: "OFF-001",
        name: "Suresh Singh",
        nameHi: "सुरेश सिंह",
        role: "officer",
        email: credentials.email || "officer@gov.in",
        department: "Water Supply"
      },
      admin: {
        id: "ADM-001",
        name: "District Collector",
        nameHi: "जिला कलेक्टर",
        role: "admin",
        email: credentials.email || "admin@gov.in"
      }
    };

    setUser(mockUsers[role]);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}