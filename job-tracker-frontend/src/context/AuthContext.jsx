import { createContext, useContext, useState, useEffect } from "react";
import apiAxios from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({
    children
}) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            apiAxios.get('/user')
                .then(response => {
                    setUser(response.data);
                })
                .catch(() => {
                    localStorage.removeItem('token');
                    setToken(null);
                })
                .finally(() => {
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, [token]);

    const login = async ( email, password ) => {
        const response = await apiAxios.post('/login', { email, password });
        const { token: newToken, user: newUser} = response.data;

        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(newUser));
        setToken(newToken);
        setUser(newUser);
    }

    const register = async (name, email, password, password_confirmation) => {
        const response = await apiAxios.post('/register', { name, email, password, password_confirmation });
        const { token: newToken, user: newUser} = response.data;

        localStorage.setItem('token', newToken);
        localStorage.setItem('user', JSON.stringify(newUser));
        setToken(newToken);
        setUser(newUser);
    }

    const logout = async () => {
        try {
            await apiAxios.post('/logout');
        } catch (error) {
            console.error('Error logging out:', error);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setToken(null);
            setUser(null);
        }
    }

    return (
        <AuthContext.Provider value={{ user, token, setUser, setToken, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}

export default AuthContext;