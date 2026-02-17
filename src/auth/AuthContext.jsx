import { createContext,useContext,useMemo,useState } from "react";

import { api } from "../api/educationApi";

const AuthContext = createContext(null);
export function AuthProvider({ children })  {
  
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");

    const role = localStorage.getItem("role");
    const email = localStorage.getItem("email");
    const id = localStorage.getItem("userId");
    return token ? { token, role, email, id: id ? Number(id) : null } : null;
  });
  async function login(email, password) {
 
      const response = await api.login(email, password);
      
     
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem("email", response.data.email);
        localStorage.setItem("userId", response.data.id);

        setUser({
          token: response.data.token,
          role: response.data.role,
          email: response.data.email,
          id: response.data.id,
        });
        
    }

    function logout() { 
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("email");
        localStorage.removeItem("userId");
        setUser(null);
    }   
    const value = useMemo(() => ({ user, login, logout }), [user]);
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
    return useContext(AuthContext);
      }