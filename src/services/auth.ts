import AsyncStorage from "@react-native-async-storage/async-storage";
import apiClient, { STORAGE_KEYS } from "./apiClient";

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  date_of_birth: string | null;
  is_active: boolean;
  is_verified: boolean;
  avatar_url: string | null;
  bio: string | null;
  location: string | null;
  created_at: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  email: string;
  password: string;
  full_name?: string;
  phone: string;
  date_of_birth: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<User> {
    try {
      // Call login API
      const response = await apiClient.post<AuthResponse>(
        "/auth/login",
        credentials
      );

      const { access_token, refresh_token } = response.data;

      // Store tokens
      await AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access_token);
      await AsyncStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refresh_token);

      // Get user profile
      const user = await this.getCurrentUser();
      if (!user) {
        throw new Error("Failed to fetch user profile");
      }

      return user;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Login failed. Please try again.");
    }
  }

  async signup(data: SignupData): Promise<User> {
    try {
      // Call signup API
      const response = await apiClient.post<AuthResponse>("/auth/signup", data);

      const { access_token, refresh_token } = response.data;

      // Store tokens
      await AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access_token);
      await AsyncStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refresh_token);

      // Get user profile
      const user = await this.getCurrentUser();
      if (!user) {
        throw new Error("Failed to fetch user profile");
      }

      return user;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Signup failed. Please try again.");
    }
  }

  async logout(): Promise<void> {
    try {
      const refreshToken = await AsyncStorage.getItem(
        STORAGE_KEYS.REFRESH_TOKEN
      );

      if (refreshToken) {
        // Call logout API
        await apiClient.post("/auth/logout", {
          refresh_token: refreshToken,
        });
      }
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      // Clear local storage regardless of API result
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.ACCESS_TOKEN,
        STORAGE_KEYS.REFRESH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]);
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await apiClient.get<User>("/auth/me");
      const user = response.data;

      // Cache user data
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));

      return user;
    } catch (error) {
      console.error("Get current user error:", error);
      // Try to return cached user data
      const cachedUserJson = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      if (cachedUserJson) {
        return JSON.parse(cachedUserJson);
      }
      return null;
    }
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    try {
      const response = await apiClient.put<User>("/profile/me", data);
      const user = response.data;

      // Update cached user data
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user));

      return user;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to update profile");
    }
  }

  async getToken(): Promise<string | null> {
    return AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await this.getToken();
    return !!token;
  }
}

export default new AuthService();
