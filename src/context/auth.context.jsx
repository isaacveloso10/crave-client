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
    } catch (error) {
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
    authenticateUser()
}, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, isLoading, user, storeToken, authenticateUser, logOutUser }}>
        {children}
    </AuthContext.Provider>
  )
}
export { AuthContext, AuthProviderWrapper };