import { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true
            };

        case 'LOGOUT':
            return {
                ...state,
                user: null,
                isAuthenticated: false
            };

        case 'ADMIN_LOGIN':
            return {
                ...state,
                admin: action.payload,
                isAdminAuthenticated: true
            };

        case 'ADMIN_LOGOUT':
            return {
                ...state,
                admin: null,
                isAdminAuthenticated: false
            };

        case 'LOAD_AUTH':
            return {
                ...state,
                ...action.payload,
                loading: false
            };

        default:
            return state;
    }
};

const initialState = {
    user: null,
    admin: null,
    isAuthenticated: false,
    isAdminAuthenticated: false,
    loading: true
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    // Load auth state from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('kryptic_user');
        const savedAdmin = localStorage.getItem('kryptic_admin');

        const loadedState = {
            user: null,
            admin: null,
            isAuthenticated: false,
            isAdminAuthenticated: false
        };

        if (savedUser) {
            try {
                loadedState.user = JSON.parse(savedUser);
                loadedState.isAuthenticated = true;
            } catch (e) {
                console.error('Error loading user:', e);
            }
        }

        if (savedAdmin) {
            try {
                loadedState.admin = JSON.parse(savedAdmin);
                loadedState.isAdminAuthenticated = true;
            } catch (e) {
                console.error('Error loading admin:', e);
            }
        }

        dispatch({ type: 'LOAD_AUTH', payload: loadedState });
    }, []);

    const login = (userData) => {
        localStorage.setItem('kryptic_user', JSON.stringify(userData));
        dispatch({ type: 'LOGIN', payload: userData });
    };

    const logout = () => {
        localStorage.removeItem('kryptic_user');
        dispatch({ type: 'LOGOUT' });
    };

    const adminLogin = (adminData) => {
        localStorage.setItem('kryptic_admin', JSON.stringify(adminData));
        dispatch({ type: 'ADMIN_LOGIN', payload: adminData });
    };

    const adminLogout = () => {
        localStorage.removeItem('kryptic_admin');
        dispatch({ type: 'ADMIN_LOGOUT' });
    };

    // Mock login function - replace with real API call
    const attemptLogin = async (email, password) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock validation
        if (email && password) {
            const mockUser = {
                id: 1,
                name: email.split('@')[0],
                email: email,
                avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=FF6B35&color=fff`
            };
            login(mockUser);
            return { success: true };
        }

        return { success: false, error: 'Invalid credentials' };
    };

    // Mock signup function
    const attemptSignup = async (name, email, password) => {
        await new Promise(resolve => setTimeout(resolve, 1000));

        if (name && email && password) {
            const mockUser = {
                id: Date.now(),
                name,
                email,
                avatar: `https://ui-avatars.com/api/?name=${name}&background=FF6B35&color=fff`
            };
            login(mockUser);
            return { success: true };
        }

        return { success: false, error: 'Please fill all fields' };
    };

    // Mock admin login
    const attemptAdminLogin = async (email, password) => {
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock admin credentials
        if (email === 'admin@krypticlab.com' && password === 'admin123') {
            const mockAdmin = {
                id: 1,
                name: 'Admin',
                email: 'admin@krypticlab.com',
                role: 'admin'
            };
            adminLogin(mockAdmin);
            return { success: true };
        }

        return { success: false, error: 'Invalid admin credentials' };
    };

    return (
        <AuthContext.Provider value={{
            user: state.user,
            admin: state.admin,
            isAuthenticated: state.isAuthenticated,
            isAdminAuthenticated: state.isAdminAuthenticated,
            loading: state.loading,
            login,
            logout,
            adminLogin,
            adminLogout,
            attemptLogin,
            attemptSignup,
            attemptAdminLogin
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
