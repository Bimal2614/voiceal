import React, { createContext, useContext, useReducer, useEffect } from "react";
import authService, { User } from "../services/auth";
import notificationService from "../services/notificationService";

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

type AuthAction =
  | { type: "AUTH_START" }
  | { type: "AUTH_SUCCESS"; payload: User }
  | { type: "AUTH_ERROR"; payload: string }
  | { type: "AUTH_LOGOUT" }
  | { type: "UPDATE_USER"; payload: User }
  | { type: "CLEAR_ERROR" };

const initialState: AuthState = {
  user: null,
  isLoading: false,
  isAuthenticated: false,
  error: null,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "AUTH_START":
      return { ...state, isLoading: true, error: null };
    case "AUTH_SUCCESS":
      return {
        ...state,
        user: action.payload,
        isLoading: false,
        isAuthenticated: true,
        error: null,
      };
    case "UPDATE_USER":
      return {
        ...state,
        user: action.payload,
      };
    case "AUTH_ERROR":
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        error: action.payload,
      };
    case "AUTH_LOGOUT":
      return { ...initialState };
    case "CLEAR_ERROR":
      return { ...state, error: null };
    default:
      return state;
  }
};

interface AuthContextType extends AuthState {
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (
    email: string,
    password: string,
    name: string,
    phone: string,
    dateOfBirth: string,
  ) => Promise<void>;
  signOut: () => Promise<void>;
  updateUser: (user: User) => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Initialize push notifications when user is authenticated
  useEffect(() => {
    if (state.isAuthenticated && state.user) {
      notificationService.initializePushNotifications().catch((error) => {
        console.error("Failed to initialize push notifications:", error);
      });
    }
  }, [state.isAuthenticated]);

  const checkAuthStatus = async () => {
    try {
      const user = await authService.getCurrentUser();
      if (user) {
        dispatch({ type: "AUTH_SUCCESS", payload: user });
      }
    } catch (error) {
      console.error("Error checking auth status:", error);
    }
  };

  const signInWithGoogle = async () => {
    try {
      dispatch({ type: "AUTH_START" });
      // TODO: Implement Google Sign-In when backend supports it
      dispatch({
        type: "AUTH_ERROR",
        payload: "Google Sign-In not yet implemented",
      });
    } catch (error) {
      dispatch({ type: "AUTH_ERROR", payload: "Google Sign-In failed" });
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    try {
      dispatch({ type: "AUTH_START" });

      // Basic validation
      if (!email || !password) {
        dispatch({
          type: "AUTH_ERROR",
          payload: "Email and password are required",
        });
        return;
      }

      if (!email.includes("@")) {
        dispatch({
          type: "AUTH_ERROR",
          payload: "Please enter a valid email address",
        });
        return;
      }

      if (password.length < 8) {
        dispatch({
          type: "AUTH_ERROR",
          payload: "Password must be at least 8 characters",
        });
        return;
      }

      // Call API
      const user = await authService.login({ email, password });
      dispatch({ type: "AUTH_SUCCESS", payload: user });
    } catch (error: any) {
      dispatch({
        type: "AUTH_ERROR",
        payload: error.message || "Sign in failed. Please try again.",
      });
    }
  };

  const signUpWithEmail = async (
    email: string,
    password: string,
    name: string,
    phone: string,
    dateOfBirth: string,
  ) => {
    try {
      dispatch({ type: "AUTH_START" });

      // Basic validation
      if (!name || !email || !password || !phone || !dateOfBirth) {
        dispatch({ type: "AUTH_ERROR", payload: "All fields are required" });
        return;
      }

      if (!email.includes("@")) {
        dispatch({
          type: "AUTH_ERROR",
          payload: "Please enter a valid email address",
        });
        return;
      }

      if (password.length < 8) {
        dispatch({
          type: "AUTH_ERROR",
          payload: "Password must be at least 8 characters",
        });
        return;
      }

      // Call API
      const user = await authService.signup({
        email,
        password,
        full_name: name,
        phone,
        date_of_birth: dateOfBirth,
      });
      dispatch({ type: "AUTH_SUCCESS", payload: user });
    } catch (error: any) {
      dispatch({
        type: "AUTH_ERROR",
        payload: error.message || "Sign up failed. Please try again.",
      });
    }
  };

  const signOut = async () => {
    try {
      await authService.logout();
      dispatch({ type: "AUTH_LOGOUT" });
    } catch (error) {
      console.error("Error signing out:", error);
      // Still logout locally even if API call fails
      dispatch({ type: "AUTH_LOGOUT" });
    }
  };

  const clearError = () => {
    dispatch({ type: "CLEAR_ERROR" });
  };

  const updateUser = (user: User) => {
    dispatch({ type: "UPDATE_USER", payload: user });
  };

  const contextValue: AuthContextType = {
    ...state,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    signOut,
    updateUser,
    clearError,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
