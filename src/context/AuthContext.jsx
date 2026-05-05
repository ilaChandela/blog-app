import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("currentUser");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem("currentUser", JSON.stringify(user));
        } else {
            localStorage.removeItem("currentUser");
        }
    }, [user]);

    const login = (userData) => {
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const foundUser = users.find(
            (u) => u.email === userData.email && u.password === userData.password
        );
        if (foundUser) {
            setUser(foundUser);
            return true;
        } else {
            alert("Invalid credentials");
            return false;
        }
    };

    const register = (userData) => {
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const existingUser = users.find(
            (u) => u.email === userData.email
        );
        if (existingUser) {
            alert("User already exists");
            return false;
        } else {
            const newUser = { ...userData, id: Date.now() };
            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));
            setUser(newUser);
            alert("User registered successfully");
            return true;
        }
    };

    const logout = () => {
        setUser(null);
        alert("User logged out successfully");
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};

export default AuthProvider;


