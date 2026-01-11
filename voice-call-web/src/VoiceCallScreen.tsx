import React, { useState, useEffect, useRef } from "react";
import { RetellWebClient } from "retell-client-js-sdk";
import "./VoiceCallScreen.css";

interface TherapistData {
  name: string;
  avatar: string;
  specialty: string;
  agent_id: string;
}

interface TranscriptItem {
  role: string;
  content: string;
}

interface CallData {
  agentId: string;
  accessToken: string;
  therapist: TherapistData;
}

// Mock data for testing - will be replaced by postMessage data
const MOCK_DATA: CallData = {
  agentId: "agent_123456789",
  accessToken: "mock_access_token_for_testing",
  therapist: {
    name: "Dr. Sarah Johnson",
    avatar: "https://i.pravatar.cc/300?img=47",
    specialty: "Anxiety & Stress Management",
    agent_id: "agent_123456789",
  },
};

const VoiceCallScreen: React.FC = () => {
  const [callData, setCallData] = useState<CallData>(MOCK_DATA);
  const [isCalling, setIsCalling] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [transcript, setTranscript] = useState<TranscriptItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const retellClientRef = useRef<RetellWebClient | null>(null);
  const durationIntervalRef = useRef<number | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement>(null);

  // Initialize Retell client
  useEffect(() => {
    retellClientRef.current = new RetellWebClient();

    const client = retellClientRef.current;

    // Event listeners
    client.on("call_started", () => {
      console.log("Call started");
      setIsCalling(true);
      setIsConnecting(false);
    });

    client.on("call_ended", () => {
      console.log("Call ended");
      setIsCalling(false);
      setCallDuration(0);
      setIsConnecting(false);
    });

    client.on("error", (error: any) => {
      console.error("Call error:", error);
      setIsCalling(false);
      setCallDuration(0);
      setIsConnecting(false);
      setError("Call error occurred. Please try again.");
    });

    client.on("update", (update: any) => {
      if (update.transcript && Array.isArray(update.transcript)) {
        setTranscript(update.transcript);
      }
    });

    return () => {
      if (client) {
        client.stopCall();
      }
    };
  }, []);

  // Listen for postMessage data from React Native WebView
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;

        if (data.type === "INIT_CALL_DATA") {
          console.log("Received call data:", data.payload);
          setCallData(data.payload);
          setError(null);
        }
      } catch (err) {
        console.error("Error parsing message:", err);
      }
    };

    window.addEventListener("message", handleMessage);

    // Also listen for React Native's postMessage
    if ((window as any).ReactNativeWebView) {
      document.addEventListener("message", handleMessage as any);
    }

    // Notify parent that web app is ready
    setTimeout(() => {
      if ((window as any).ReactNativeWebView) {
        (window as any).ReactNativeWebView.postMessage(
          JSON.stringify({ type: "WEB_READY" })
        );
      } else if (window.parent !== window) {
        window.parent.postMessage({ type: "WEB_READY" }, "*");
      }
    }, 100);

    return () => {
      window.removeEventListener("message", handleMessage);
      if ((window as any).ReactNativeWebView) {
        document.removeEventListener("message", handleMessage as any);
      }
    };
  }, []);

  // Call duration timer
  useEffect(() => {
    if (isCalling) {
      durationIntervalRef.current = window.setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
        durationIntervalRef.current = null;
      }
    }

    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
    };
  }, [isCalling]);

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptEndRef.current) {
      transcriptEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [transcript]);

  const startCall = async () => {
    if (!callData.accessToken || !callData.agentId) {
      setError("Missing call credentials. Please try again.");
      return;
    }

    setIsConnecting(true);
    setError(null);
    setTranscript([]);

    try {
      if (retellClientRef.current) {
        await retellClientRef.current.startCall({
          accessToken: callData.accessToken,
        });
      }
    } catch (err: any) {
      console.error("Failed to start call:", err);
      setIsConnecting(false);
      setError(err.message || "Failed to start call. Please try again.");
    }
  };

  const endCall = () => {
    if (retellClientRef.current) {
      retellClientRef.current.stopCall();
    }
    setIsCalling(false);
    setCallDuration(0);
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="voice-call-container">
      <div className="voice-call-content">
        {/* Therapist Info */}
        <div className="therapist-info">
          <div className="avatar-container">
            <img
              src={callData.therapist.avatar}
              alt={callData.therapist.name}
              className="avatar"
            />
          </div>
          <h1 className="therapist-name">{callData.therapist.name}</h1>
          <p className="therapist-specialty">{callData.therapist.specialty}</p>

          {/* Call Status */}
          {isConnecting && (
            <div className="status-container">
              <p className="status-text">Connecting...</p>
            </div>
          )}

          {isCalling && (
            <div className="status-container">
              <div className="live-indicator" />
              <h2 className="duration-text">{formatDuration(callDuration)}</h2>
            </div>
          )}
        </div>

        {/* Voice Wave Animation */}
        {isCalling && (
          <div className="wave-container">
            <div className="wave wave-1" />
            <div className="wave wave-2" />
            <div className="wave wave-3" />
            <div className="wave wave-4" />
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="error-card">
            <svg
              className="error-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <p className="error-text">{error}</p>
          </div>
        )}

        {/* Transcript */}
        {transcript.length > 0 && (
          <div className="transcript-card">
            <div className="transcript-header">
              <svg
                className="transcript-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="transcript-title">Live Transcript</h3>
            </div>

            <div className="transcript-scroll">
              {transcript.map((item, index) => (
                <div
                  key={index}
                  className={`transcript-item ${
                    item.role === "user" ? "user-transcript" : ""
                  }`}
                >
                  <p className="transcript-role">
                    {item.role === "user" ? "You" : callData.therapist.name}
                  </p>
                  <p className="transcript-content">{item.content}</p>
                </div>
              ))}
              <div ref={transcriptEndRef} />
            </div>
          </div>
        )}

        {/* Call Controls */}
        <div className="controls">
          {!isCalling && !isConnecting && (
            <button className="start-button" onClick={startCall}>
              <svg
                className="button-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
              </svg>
              <span>Start Voice Call</span>
            </button>
          )}

          {(isCalling || isConnecting) && (
            <button className="end-button" onClick={endCall}>
              <svg
                className="button-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
              </svg>
              <span>{isConnecting ? "Cancel" : "End Call"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VoiceCallScreen;
