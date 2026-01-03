import apiClient from "./apiClient";

export interface Message {
  id: string;
  chat_id: string;
  user_id: string;
  content: string;
  role: "user" | "assistant" | "system";
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface Chat {
  id: string;
  user_id: string;
  therapist_id: string;
  title: string | null;
  status: string;
  started_at: string;
  ended_at: string | null;
  metadata?: Record<string, any>;
}

export interface ChatWithDetails extends Chat {
  therapist: {
    id: string;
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
  chat_id?: string;
  therapist_id: string;
}

export interface ChatMessageResponse {
  chat_id: string;
  user_message: Message;
  assistant_message: Message;
}

export interface ActiveChatResponse {
  has_active_chat: boolean;
  chat_id: string | null;
  title: string | null;
  started_at: string | null;
  message_count: number;
}

export interface ChatCompleteRequest {
  notes?: string;
}

class ChatService {
  async createChat(therapistId: string, title?: string): Promise<Chat> {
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

  async getChat(chatId: string): Promise<Chat> {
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
    chatId: string,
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

  async deleteChat(chatId: string): Promise<void> {
    try {
      await apiClient.delete(`/chats/${chatId}`);
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to delete chat");
    }
  }

  async getActiveChat(therapistId: string): Promise<ActiveChatResponse> {
    try {
      const response = await apiClient.get<ActiveChatResponse>(
        `/chats/active/${therapistId}`
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch active chat");
    }
  }

  async completeChat(
    chatId: string,
    request?: ChatCompleteRequest
  ): Promise<Chat> {
    try {
      const response = await apiClient.post<Chat>(
        `/chats/${chatId}/complete`,
        request || {}
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to complete chat");
    }
  }
}

export default new ChatService();
