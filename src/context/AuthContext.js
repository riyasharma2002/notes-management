import React, { createContext, useState, useEffect, useContext } from 'react';
import { storage } from '../utils/storage';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const currentUser = await storage.getCurrentUser();
            setUser(currentUser);
        } catch (e) {
            console.error('Failed to load user session', e);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (username, password) => {
        try {
            const validUser = await storage.validateUser(username, password);
            if (validUser) {
                await storage.setCurrentUser(validUser.id);
                setUser(validUser);
                return { success: true };
            } else {
                return { success: false, error: 'Invalid username or password' };
            }
        } catch (e) {
            return { success: false, error: e.message };
        }
    };

    const signup = async (username, password) => {
        try {
            const newUser = await storage.saveUser({ username, password });
            await storage.setCurrentUser(newUser.id);
            setUser(newUser);
            return { success: true };
        } catch (e) {
            return { success: false, error: e.message };
        }
    };

    const logout = async () => {
        try {
            await storage.setCurrentUser(null);
            setUser(null);
        } catch (e) {
            console.error('Logout failed', e);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
