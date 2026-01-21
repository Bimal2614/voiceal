import apiClient from "./apiClient";

export interface SessionSummary {
  id: string;
  chat_id: string | null;
  therapist_id: string;
  therapist_name: string;
  therapist_avatar: string | null;
  session_type: "chat" | "voice";
  status: string;
  started_at: string;
  ended_at: string | null;
  duration_minutes: number | null;
  message_count: number | null;
  summary: string | null;
  recording_url?: string | null;
  transcript?: string | null;
}

export interface Message {
  id: string;
  chat_id: string;
  user_id: string;
  content: string;
  role: "user" | "assistant" | "system";
  timestamp: string;
}

export interface SessionDetail {
  id: string;
  chat_id: string | null;
  therapist_id: string;
  therapist: {
    id: string;
    name: string;
    title: string | null;
    specialization: string | null;
    avatar_url: string | null;
  };
  session_type: "chat" | "voice";
  status: string;
  started_at: string;
  ended_at: string | null;
  duration_minutes: number | null;
  message_count: number | null;
  summary: string | null;
  transcription: string | null;
  recording_url: string | null;
  messages: Message[];
}

class SessionService {
  async getSessions(
    sessionType?: "chat" | "voice",
    skip: number = 0,
    limit: number = 50
  ): Promise<SessionSummary[]> {
    try {
      const params: any = { skip, limit };
      if (sessionType) {
        params.session_type = sessionType;
      }

      const response = await apiClient.get<SessionSummary[]>("/sessions/", {
        params,
      });
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch sessions");
    }
  }

  async getSessionDetail(sessionId: string): Promise<SessionDetail> {
    try {
      const response = await apiClient.get<SessionDetail>(
        `/sessions/${sessionId}`
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch session details");
    }
  }
}

export default new SessionService();
