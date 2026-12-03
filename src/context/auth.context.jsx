import { createContext, useState, useEffect } from "react";
import { verify } from "../services/auth.service";

const AuthContext = createContext();

function AuthProviderWrapper({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState(null);


function storeToken(token) {
    localStorage.setItem("authToken", token);
}

async function authenticateUser() {
    const storedToken = localStorage.getItem("authToken");
    if (!storedToken) {
        setIsLoggedIn(false);
        setIsLoading(false);
        setUser(null);
        return null;
    }
    try {
       const response = await verify(storedToken)
       setIsLoggedIn(true);
       setUser(response.data);
       setIsLoading(false);
       return response.data;
    } catch {
        localStorage.removeItem("authToken")
        setIsLoggedIn(false);
        setUser(null);
        setIsLoading(false);
        return null;
    }
}

function logOutUser() {
    localStorage.removeItem("authToken")
    setIsLoggedIn(false);
    setUser(null);
    setIsLoading(false)
}

useEffect(() => {
    // Restore authentication from the stored token on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    authenticateUser()
}, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, isLoading, user, storeToken, authenticateUser, logOutUser }}>
        {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { AuthContext, AuthProviderWrapper };