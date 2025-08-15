import { useState } from "react";

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const signUp = async (userData: {
    name: string;
    email: string;
    password: string;
    phone: string;
  }) => {
    // Here you would typically call your backend API
    console.log("Signing up:", userData);
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem("authToken", "dummy-token");
        setIsAuthenticated(true);
        resolve(true);
      }, 1000);
    });
  };

  const signIn = async (credentials: { email: string; password: string }) => {
    // Here you would typically call your backend API
    console.log("Signing in:", credentials);
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        localStorage.setItem("authToken", "dummy-token");
        setIsAuthenticated(true);
        resolve(true);
      }, 1000);
    });
  };

  const signOut = () => {
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
  };

  return { isAuthenticated, signUp, signIn, signOut };
};
