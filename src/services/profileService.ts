import apiClient from "./apiClient";

export interface UserStats {
  total_sessions: number;
  total_chats: number;
  days_active: number;
  total_messages: number;
  avg_mood: number | null;
}

class ProfileService {
  async getStats(): Promise<UserStats> {
    try {
      const response = await apiClient.get<UserStats>("/profile/stats");
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch user statistics");
    }
  }
}

export default new ProfileService();
