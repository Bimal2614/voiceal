import React, { useState, useRef, useEffect } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import Button from "../components/Button";
import { Therapist } from "../services/therapistService";
import chatService, { Message, ChatWithDetails } from "../services/chatService";

/**
 * Chat/Therapy Session Screen
 * Real-time chat interface with AI therapist
 */
const ChatScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { therapist, chatId: initialChatId } = route.params as {
    therapist: Therapist;
    chatId?: string;
  };

  const [chatId, setChatId] = useState<string | undefined>(initialChatId);
  const [chatSessions, setChatSessions] = useState<ChatWithDetails[]>([]);
  const [showSessionSelector, setShowSessionSelector] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadChatSessions();
  }, [therapist.id]);

  useEffect(() => {
    loadMessages();
  }, [chatId]);

  useEffect(() => {
    // Store current chat ID in local storage
    if (chatId) {
      storeChatId();
    }
  }, [chatId]);

  const loadChatSessions = async () => {
    try {
      const allChats = await chatService.getChats();
      // Filter chats for this specific therapist
      const therapistChats = allChats.filter(
        (chat) => chat.therapist_id === therapist.id
      );
      setChatSessions(therapistChats);

      // If no chatId provided, check for active chat first
      if (!initialChatId) {
        const activeChat = await chatService.getActiveChat(therapist.id);
        if (activeChat.has_active_chat && activeChat.chat_id) {
          setChatId(activeChat.chat_id);
        } else {
          // Fallback to stored chat ID
          const storedChatId = await AsyncStorage.getItem(
            `chat_${therapist.id}`
          );
          if (
            storedChatId &&
            therapistChats.find((c) => c.id === storedChatId)
          ) {
            setChatId(storedChatId);
          }
        }
      }
    } catch (error: any) {
      console.error("Error loading chat sessions:", error);
    }
  };

  const storeChatId = async () => {
    try {
      if (chatId) {
        await AsyncStorage.setItem(`chat_${therapist.id}`, chatId);
      }
    } catch (error) {
      console.error("Error storing chat ID:", error);
    }
  };

  const handleStartNewChat = async () => {
    try {
      // Check if there's an active chat first
      if (chatId) {
        Alert.alert(
          "Active Chat Exists",
          "You have an active chat. Please complete it before starting a new one.",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Complete Current Chat",
              onPress: handleCompleteChat,
            },
          ]
        );
        return;
      }

      // Clear current chat
      setChatId(undefined);
      setMessages([]);
      await AsyncStorage.removeItem(`chat_${therapist.id}`);
      setShowSessionSelector(false);
      Alert.alert("New Chat", "Send a message to start a new conversation.");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to start new chat");
    }
  };

  const handleCompleteChat = async () => {
    if (!chatId) {
      Alert.alert("No Active Chat", "There is no active chat to complete.");
      return;
    }

    Alert.alert(
      "Complete Chat",
      "Are you sure you want to complete this chat session? You won't be able to send more messages.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Complete",
          style: "destructive",
          onPress: async () => {
            try {
              await chatService.completeChat(chatId);
              Alert.alert(
                "Chat Completed",
                "This chat session has been completed. You can start a new session now."
              );
              // Reload chat sessions
              await loadChatSessions();
              // Clear current chat
              setChatId(undefined);
              setMessages([]);
              await AsyncStorage.removeItem(`chat_${therapist.id}`);
            } catch (error: any) {
              Alert.alert("Error", error.message || "Failed to complete chat");
            }
          },
        },
      ]
    );
  };

  const handleSelectChat = (selectedChatId: string) => {
    // Clear messages before switching to avoid showing stale data
    setMessages([]);
    setChatId(selectedChatId);
    setShowSessionSelector(false);
  };

  useEffect(() => {
    if (isTyping) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isTyping]);

  const loadMessages = async () => {
    if (!chatId) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const loadedMessages = await chatService.getChatMessages(chatId);
      setMessages(loadedMessages);
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to load messages");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (inputText.trim().length === 0 || isSending) return;

    const messageText = inputText.trim();
    setInputText("");
    setIsSending(true);

    // Create temporary user message and add to UI immediately
    const tempUserMessage: Message = {
      id: `temp-${Date.now()}`,
      chat_id: chatId || "",
      user_id: "",
      content: messageText,
      role: "user",
      timestamp: new Date().toISOString(),
    };

    // Add user message to list immediately for instant feedback
    setMessages((prev) => [...prev, tempUserMessage]);

    // Show typing indicator for assistant
    setIsTyping(true);

    try {
      const response = await chatService.sendMessage({
        message: messageText,
        chat_id: chatId,
        therapist_id: therapist.id,
      });

      // Update chat ID if this is a new chat
      if (!chatId) {
        setChatId(response.chat_id);
      }

      // Replace temp message with actual user message and add assistant message
      setMessages((prev) => {
        // Remove the temporary message
        const withoutTemp = prev.filter((msg) => msg.id !== tempUserMessage.id);
        // Add both actual messages from response
        return [
          ...withoutTemp,
          response.user_message,
          response.assistant_message,
        ];
      });
    } catch (error: any) {
      // Remove the temporary message on error
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== tempUserMessage.id)
      );
      Alert.alert("Error", error.message || "Failed to send message");
      // Restore the input text on error
      setInputText(messageText);
    } finally {
      setIsSending(false);
      setIsTyping(false);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.role === "user";
    const timestamp = new Date(item.timestamp);

    return (
      <View
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.aiMessageContainer,
        ]}
      >
        {!isUser && (
          <Avatar
            source={therapist.avatar_url || undefined}
            name={therapist.name}
            size="sm"
            style={styles.avatar}
          />
        )}

        <Card
          variant={isUser ? "default" : "glass"}
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.aiBubble,
          ]}
        >
          <Text
            variant="body1"
            color={isUser ? "primary" : "secondary"}
            style={styles.messageText}
          >
            {item.content}
          </Text>
          <Text variant="caption" color="tertiary" style={styles.timestamp}>
            {timestamp.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            })}
          </Text>
        </Card>

        {isUser && <View style={styles.avatarPlaceholder} />}
      </View>
    );
  };

  const renderTypingIndicator = () => {
    if (!isTyping) return null;

    return (
      <View style={[styles.messageContainer, styles.aiMessageContainer]}>
        <Avatar
          source={therapist.avatar_url || undefined}
          name={therapist.name}
          size="sm"
          style={styles.avatar}
        />
        <Card variant="glass" style={styles.typingBubble}>
          <Animated.View
            style={[styles.typingDot, { transform: [{ scale: pulseAnim }] }]}
          />
        </Card>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        {/* Loading Indicator */}
        {isLoading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        )}

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>

          <View style={styles.therapistHeader}>
            <Avatar
              source={therapist.avatar_url || undefined}
              name={therapist.name}
              size="sm"
              status="online"
            />
            <View style={styles.therapistHeaderText}>
              <Text variant="body1" weight="semibold">
                {therapist.name}
              </Text>
              <Text variant="caption" color="secondary">
                {therapist.specialization || "Active now"}
              </Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            {chatId && (
              <TouchableOpacity
                style={styles.completeButton}
                onPress={handleCompleteChat}
              >
                <Ionicons
                  name="checkmark-circle-outline"
                  size={24}
                  color={theme.colors.primary}
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={styles.menuButton}
              onPress={() => setShowSessionSelector(!showSessionSelector)}
            >
              <Ionicons
                name="ellipsis-vertical"
                size={24}
                color={theme.colors.textPrimary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Session Selector */}
        {showSessionSelector && (
          <Card variant="glass" style={styles.sessionSelector}>
            <View style={styles.sessionSelectorHeader}>
              <Text variant="h6">Chat Sessions</Text>
              <TouchableOpacity onPress={() => setShowSessionSelector(false)}>
                <Ionicons
                  name="close"
                  size={24}
                  color={theme.colors.textPrimary}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.newChatButton}
              onPress={handleStartNewChat}
            >
              <Ionicons
                name="add-circle-outline"
                size={20}
                color={theme.colors.primary}
              />
              <Text variant="body1" style={styles.newChatText}>
                Start New Chat
              </Text>
            </TouchableOpacity>

            <View style={styles.sessionList}>
              {chatSessions.length === 0 ? (
                <Text variant="body2" color="tertiary" align="center">
                  No previous sessions
                </Text>
              ) : (
                chatSessions.map((session) => (
                  <TouchableOpacity
                    key={session.id}
                    style={[
                      styles.sessionItem,
                      session.id === chatId && styles.sessionItemActive,
                    ]}
                    onPress={() => handleSelectChat(session.id)}
                  >
                    <View style={styles.sessionItemContent}>
                      <Text variant="body1" weight="medium">
                        {session.title || "Chat Session"}
                      </Text>
                      <Text variant="caption" color="tertiary">
                        {new Date(session.started_at).toLocaleDateString()} •{" "}
                        {session.message_count} messages
                      </Text>
                    </View>
                    {session.id === chatId && (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color={theme.colors.primary}
                      />
                    )}
                  </TouchableOpacity>
                ))
              )}
            </View>
          </Card>
        )}

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
          keyboardVerticalOffset={90}
        >
          {/* Messages */}
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderMessage}
            contentContainerStyle={styles.messagesList}
            onContentSizeChange={() =>
              flatListRef.current?.scrollToEnd({ animated: true })
            }
            ListFooterComponent={renderTypingIndicator}
            showsVerticalScrollIndicator={false}
          />

          {/* Input */}
          <View style={styles.inputContainer}>
            <Card variant="glass" style={styles.inputCard}>
              <TextInput
                style={styles.input}
                placeholder="Type your message..."
                placeholderTextColor={theme.colors.textMuted}
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={500}
              />

              <TouchableOpacity
                style={[
                  styles.sendButton,
                  inputText.trim().length > 0 &&
                    !isSending &&
                    styles.sendButtonActive,
                ]}
                onPress={handleSendMessage}
                disabled={inputText.trim().length === 0 || isSending}
              >
                {isSending ? (
                  <ActivityIndicator
                    size="small"
                    color={theme.colors.textPrimary}
                  />
                ) : (
                  <Ionicons
                    name="send"
                    size={20}
                    color={
                      inputText.trim().length > 0
                        ? theme.colors.textPrimary
                        : theme.colors.textMuted
                    }
                  />
                )}
              </TouchableOpacity>
            </Card>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  safeArea: {
    flex: 1,
  },
  loadingContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -20 }, { translateY: -20 }],
    zIndex: 1000,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.default,
  },
  backButton: {
    width: 40,
  },
  therapistHeader: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  therapistHeaderText: {
    marginLeft: theme.spacing.md,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[2],
  },
  completeButton: {
    width: 40,
    alignItems: "center",
  },
  menuButton: {
    width: 40,
    alignItems: "flex-end",
  },
  keyboardView: {
    flex: 1,
  },
  messagesList: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  messageContainer: {
    flexDirection: "row",
    marginBottom: theme.spacing.md,
  },
  userMessageContainer: {
    justifyContent: "flex-end",
  },
  aiMessageContainer: {
    justifyContent: "flex-start",
  },
  avatar: {
    marginRight: theme.spacing[2],
  },
  avatarPlaceholder: {
    width: 32,
    marginLeft: theme.spacing[2],
  },
  messageBubble: {
    maxWidth: "75%",
    padding: theme.spacing.md,
  },
  userBubble: {
    backgroundColor: theme.colors.primary,
  },
  aiBubble: {
    backgroundColor: theme.colors.backgroundElevated,
  },
  messageText: {
    marginBottom: theme.spacing[1],
  },
  timestamp: {
    fontSize: 10,
  },
  typingBubble: {
    padding: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
  },
  inputContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.default,
  },
  inputCard: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing.md,
  },
  input: {
    flex: 1,
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.textPrimary,
    maxHeight: 100,
    paddingVertical: theme.spacing[2],
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.backgroundElevated,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: theme.spacing[2],
  },
  sendButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  sessionSelector: {
    margin: theme.spacing.lg,
    padding: theme.spacing.lg,
    maxHeight: 400,
  },
  sessionSelectorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  newChatButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: theme.spacing.md,
    backgroundColor: theme.colors.backgroundElevated,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderStyle: "dashed",
    marginBottom: theme.spacing.md,
  },
  newChatText: {
    marginLeft: theme.spacing[2],
    color: theme.colors.primary,
  },
  sessionList: {
    maxHeight: 250,
  },
  sessionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing.md,
    backgroundColor: theme.colors.backgroundElevated,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing[2],
  },
  sessionItemActive: {
    backgroundColor: `${theme.colors.primary}15`,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  sessionItemContent: {
    flex: 1,
  },
});

export default ChatScreen;
