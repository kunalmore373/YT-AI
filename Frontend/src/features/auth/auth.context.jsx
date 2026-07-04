import { createContext, useState , useEffect } from "react";
import { getCurrentUser } from "./services/auth.api.js";

export const AuthContext = createContext()


export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchCurrentUser = async () => {
            try {   
                const data = await getCurrentUser();
                setUser(data.user);
            }
            catch (error) {
                console.error("Error fetching current user:", error);
            }
            finally {
                setLoading(false);
            }
        };

        fetchCurrentUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, loading, setLoading }} >
            {children}
        </AuthContext.Provider>
    )
}

