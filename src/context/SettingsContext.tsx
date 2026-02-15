import React, { createContext, useState, useContext, ReactNode } from 'react';
import { theme as defaultTheme } from '../theme';

type Language = 'es' | 'en';

interface SettingsContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    primaryColor: string;
    setPrimaryColor: (color: string) => void;
    t: (key: string) => string;
}

const translations = {
    es: {
        welcome: "Bienvenido, Conductor",
        online: "En línea",
        net_income: "Utilidad Neta",
        expenses: "Gastos Detectados",
        scanner: "Escáner IA",
        settings: "Configuración",
        logout: "Cerrar Sesión",
        language: "Idioma",
        theme: "Color de Marca",
        coming_soon: "Próximamente",
        permissions_needed: "Permisos Requeridos",
        google_login: "Continuar con Google",
        tax_assistant: "Asistente Fiscal IA",
        insights: "Análisis de Ganancias",
        fare_calculator: "Calculadora de Rentabilidad",
        delete_account: "Eliminar Cuenta",
    },
    en: {
        welcome: "Welcome, Driver",
        online: "Online",
        net_income: "Net Income",
        expenses: "Detected Expenses",
        scanner: "AI Scanner",
        settings: "Settings",
        logout: "Logout",
        language: "Language",
        theme: "Brand Color",
        coming_soon: "Coming Soon",
        permissions_needed: "Permissions Required",
        google_login: "Continue with Google",
        tax_assistant: "AI Tax Assistant",
        insights: "Earnings Analytics",
        fare_calculator: "Profitability Calculator",
        delete_account: "Delete Account",
    }
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>('es');
    const [primaryColor, setPrimaryColor] = useState(defaultTheme.colors.primary);

    const t = (key: string) => {
        return (translations[language] as any)[key] || key;
    };

    return (
        <SettingsContext.Provider value={{ language, setLanguage, primaryColor, setPrimaryColor, t }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) throw new Error('useSettings must be used within SettingsProvider');
    return context;
};
