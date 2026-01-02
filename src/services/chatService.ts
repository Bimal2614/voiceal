import apiClient from "./apiClient";

export interface Message {
  id: number;
  chat_id: number;
  user_id: number;
  content: string;
  role: "user" | "assistant" | "system";
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface Chat {
  id: number;
  user_id: number;
  therapist_id: number;
  title: string | null;
  status: string;
  started_at: string;
  ended_at: string | null;
  metadata?: Record<string, any>;
}

export interface ChatWithDetails extends Chat {
  therapist: {
    id: number;
    name: string;
    title: string | null;
    avatar_url: string | null;
  };
  message_count: number;
  last_message: string | null;
  last_message_at: string | null;
}

export interface ChatMessageRequest {
  message: string;
  chat_id?: number;
  therapist_id: number;
}

export interface ChatMessageResponse {
  chat_id: number;
  user_message: Message;
  assistant_message: Message;
}

class ChatService {
  async createChat(therapistId: number, title?: string): Promise<Chat> {
    try {
      const response = await apiClient.post<Chat>("/chats/", {
        therapist_id: therapistId,
        title,
      });
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to create chat");
    }
  }

  async getChats(skip: number = 0, limit: number = 50): Promise<ChatWithDetails[]> {
    try {
      const response = await apiClient.get<ChatWithDetails[]>("/chats/", {
        params: { skip, limit },
      });
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch chats");
    }
  }

  async getChat(chatId: number): Promise<Chat> {
    try {
      const response = await apiClient.get<Chat>(`/chats/${chatId}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch chat");
    }
  }

  async getChatMessages(
    chatId: number,
    skip: number = 0,
    limit: number = 100
  ): Promise<Message[]> {
    try {
      const response = await apiClient.get<Message[]>(
        `/chats/${chatId}/messages`,
        { params: { skip, limit } }
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch messages");
    }
  }

  async sendMessage(request: ChatMessageRequest): Promise<ChatMessageResponse> {
    try {
      const response = await apiClient.post<ChatMessageResponse>(
        "/chats/message",
        request
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to send message");
    }
  }

  async deleteChat(chatId: number): Promise<void> {
    try {
      await apiClient.delete(`/chats/${chatId}`);
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to delete chat");
    }
  }
}

export default new ChatService();
