import { createContext, useContext, useState, type ReactNode } from "react";



interface Users {
    name: string;
    isloggedin: boolean;
}

interface ThemeContextType {
    theme: "light" | "dark";
    toggleTheme: () => void;
}

interface UserContextType {
    user: Users;
    login: (name: string) => void;
    logOut: () => void;
}

interface AppContextType {
    themes: ThemeContextType
    users: UserContextType 
}

interface ProviderProps {
    children: ReactNode;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<ProviderProps> = ({children}) => {
    const [theme, setTheme] = useState<"light" | "dark">("light");

    const [user, setUser] = useState<Users>({name: "Guest", isloggedin: false});

    const toggleTheme = (): void => {
        setTheme(prev => prev === "light" ? "dark" : "light")
    };

    const login = (name: string): void => {
        setUser({name: "Guest", isloggedin: true})
    };

    const logOut = (): void => {
        setUser({name: "Guest", isloggedin: false})
    };
    const value: AppContextType ={
        themes: {theme, toggleTheme},
        users: {user, login, logOut}
    };

    return (
        <AppContext.Provider value={value}>
            ({children})
        </AppContext.Provider>
    );

    
}

export const useAppContext = (): AppContextType => {
    const context = useContext (AppContext)

    if(!context) {
        throw new Error("useAppContext must be used within AppProvider")
    }
    return context;
};

export const useTheme = () => useAppContext().themes;
export const useUser = () => useAppContext().users
