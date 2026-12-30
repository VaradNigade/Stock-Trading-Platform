import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const API = "http://localhost:3002/auth";
const LOGIN_PAGE = "http://localhost:5173/login";
const HOME_PAGE = "http://localhost:5173/";

export function AuthProvider({ children }) {
  const [username, setUsername] = useState("");

  // runs once when the dashboard opens
  useEffect(() => {
    axios.post(`${API}/verify`, {}, { withCredentials: true })
      .then(({ data }) => {
        if (data.status) setUsername(data.username);
        else window.location.href = LOGIN_PAGE;
      })
      .catch(() => (window.location.href = LOGIN_PAGE));
  }, []);

  const logout = async () => {
    await axios.post(`${API}/logout`, {}, { withCredentials: true });
    window.location.href = HOME_PAGE;
  };

  if (!username) return <p>Loading...</p>;

  return (
    <AuthContext.Provider value={{ username, logout }}>
      {children}
    </AuthContext.Provider>
  );
}