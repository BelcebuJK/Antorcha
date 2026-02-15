import React, { createContext, useState, useEffect, useContext } from 'react';
import { Platform } from 'react-native';
import {
    getAuth,
    onAuthStateChanged,
    User,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    GoogleAuthProvider,
    signInWithPopup,
    deleteUser
} from 'firebase/auth';
import { app } from '../config/firebaseConfig';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    signIn: (email: string, pass: string) => Promise<void>;
    signUp: (email: string, pass: string) => Promise<void>;
    logout: () => Promise<void>;
    signInWithGoogle: () => Promise<void>;
    deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    signIn: async () => { },
    signUp: async () => { },
    logout: async () => { },
    signInWithGoogle: async () => { },
    deleteAccount: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const auth = getAuth(app);

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (loading) {
                console.warn("Auth check timed out, proceeding to app.");
                setLoading(false);
            }
        }, 5000);

        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setUser(user);
            setLoading(false);
            clearTimeout(timeout);
        });
        return () => {
            unsubscribe();
            clearTimeout(timeout);
        };
    }, []);

    const signIn = async (email: string, pass: string) => {
        await signInWithEmailAndPassword(auth, email, pass);
    };

    const signUp = async (email: string, pass: string) => {
        await createUserWithEmailAndPassword(auth, email, pass);
    };

    const logout = async () => {
        await signOut(auth);
    };

    const deleteAccount = async () => {
        if (auth.currentUser) {
            await deleteUser(auth.currentUser);
        }
    };

    const signInWithGoogle = async () => {
        if (Platform.OS === 'web') {
            const provider = new GoogleAuthProvider();
            try {
                await signInWithPopup(auth, provider);
            } catch (error: any) {
                console.error("Google Sign-In Error (Web):", error);
                throw error;
            }
        } else {
            console.log("Google Sign-In initiated. (Requires native setup)");
            throw new Error("La autenticación con Google requiere configuración nativa adicional.");
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, signIn, signUp, logout, signInWithGoogle, deleteAccount }}>
            {children}
        </AuthContext.Provider>
    );
};
