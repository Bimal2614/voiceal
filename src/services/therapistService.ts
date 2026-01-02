import apiClient from "./apiClient";

export interface Therapist {
  id: number;
  name: string;
  title: string | null;
  specialization: string | null;
  avatar_url: string | null;
  rating: number;
  sessions_count: number;
  experience_years: number;
  bio: string | null;
  approach: string | null;
  languages: string[];
  availability: Record<string, string[]>;
  is_active: boolean;
  created_at: string;
}

class TherapistService {
  async getTherapists(skip: number = 0, limit: number = 100): Promise<Therapist[]> {
    try {
      const response = await apiClient.get<Therapist[]>("/therapists/", {
        params: { skip, limit },
      });
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch therapists");
    }
  }

  async getTherapist(id: number): Promise<Therapist> {
    try {
      const response = await apiClient.get<Therapist>(`/therapists/${id}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail);
      }
      throw new Error("Failed to fetch therapist");
    }
  }
}

export default new TherapistService();
