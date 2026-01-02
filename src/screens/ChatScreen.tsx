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
import { theme } from "../theme";
import Text from "../components/Text";
import Card from "../components/Card";
import Avatar from "../components/Avatar";
import { Therapist } from "../services/therapistService";
import chatService, { Message } from "../services/chatService";

/**
 * Chat/Therapy Session Screen
 * Real-time chat interface with AI therapist
 */
const ChatScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { therapist, chatId: initialChatId } = route.params as {
    therapist: Therapist;
    chatId?: number;
  };

  const [chatId, setChatId] = useState<number | undefined>(initialChatId);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    loadMessages();
  }, [chatId]);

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

      // Add both messages to the list
      setMessages((prev) => [
        ...prev,
        response.user_message,
        response.assistant_message,
      ]);
    } catch (error: any) {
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
          source={therapist.avatar}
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

          <TouchableOpacity style={styles.menuButton}>
            <Ionicons
              name="ellipsis-vertical"
              size={24}
              color={theme.colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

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
});

export default ChatScreen;
