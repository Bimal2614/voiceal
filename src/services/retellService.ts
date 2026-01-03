import * as RetellSDK from "retell-client-js-sdk";
import apiClient from "./apiClient";

export interface TranscriptUpdate {
  role: "agent" | "user";
  content: string;
  transcript?: Array<{ role: string; content: string }>;
}

export interface CallRegistrationResponse {
  call_id: string;
  accessToken: string;
  agent_id?: string;
}

class RetellService {
  private client: any;
  private isInitialized: boolean = false;

  constructor() {
    this.client = new (RetellSDK as any).RetellWebClient();
  }

  getClient(): any {
    return this.client;
  }

  async registerCall(agentId: string): Promise<CallRegistrationResponse> {
    try {
      const response = await apiClient.post<CallRegistrationResponse>(
        "/voice_call/register-call-on-your-server",
        {
          agent_id: agentId,
        }
      );
      return response.data;
    } catch (error: any) {
      console.error("Failed to register call:", error);
      throw new Error(
        error.response?.data?.detail || "Failed to register call. Please try again."
      );
    }
  }

  async startCall(accessToken: string): Promise<void> {
    try {
      await this.client.startCall({
        accessToken: accessToken,
        sampleRate: 48000,
        captureDeviceId: "default",
        emitRawAudioSamples: false,
      });
      this.isInitialized = true;
    } catch (error) {
      console.error("Failed to start call:", error);
      throw error;
    }
  }

  stopCall(): void {
    if (this.isInitialized) {
      this.client.stopCall();
      this.isInitialized = false;
    }
  }

  isCallActive(): boolean {
    return this.isInitialized;
  }
}

export const retellService = new RetellService();
