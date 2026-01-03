# Chat Flow Verification

## Current Implementation Analysis

### ✅ **Requirement 1: Core Principles**

#### Only one active chat per user-therapist pair

- **Backend**: POST /chats/message checks for existing active chat before creating new one (line 342-353 in chats.py) ✅
- **Error message**: "You already have an active chat session with this therapist" ✅

#### Chat statuses: active, completed

- **Backend**: Chat model has status field with "active" and "completed" ✅
- **Complete endpoint**: POST /chats/{chat_id}/complete sets status to "completed" ✅

#### Chat sessions created implicitly via Message API

- **Backend**: POST /chats/message creates chat if chat_id is not provided (line 354-376) ✅
- **Frontend**: Never calls createChat() directly, only sendMessage() ✅

---

### ✅ **Requirement 2: Chat Session Discovery**

#### Endpoint: GET /chats/active/{therapist_id}

- **Current Implementation**: GET /chats/active/{therapist_id} ✅
- **Returns**:
  ```json
  {
    "has_active_chat": true/false,
    "chat_id": "123",
    "status": "active",
    "title": "Session with...",
    "started_at": "...",
    "message_count": 10
  }
  ```
- **Frontend Usage**: Called in loadChatSessions() on screen mount ✅

---

### ✅ **Requirement 3: Message API - Single Entry Point**

#### POST /chats/message

**Case 1: First Message (No chat_id provided)**

```typescript
{
  "therapist_id": "456",
  "message": "Hi, I need help"
}
```

**Backend Behavior**:

1. ✅ Checks for existing active chat (line 342-353)
2. ✅ If exists, returns error
3. ✅ If not exists, creates new chat with status "active" (line 365-376)
4. ✅ Saves user message (line 379-386)
5. ✅ Generates AI response (line 388-446)
6. ✅ Saves assistant message (line 448-456)
7. ✅ Returns ChatMessageResponse with both messages

**Case 2: Subsequent Messages (chat_id provided)**

```typescript
{
  "chat_id": "123",
  "therapist_id": "456",
  "message": "Thanks for your help"
}
```

**Backend Behavior**:

1. ✅ Finds existing chat (line 318-330)
2. ✅ Checks if completed, rejects if so (line 329-334)
3. ✅ Saves messages and returns response

---

### ✅ **Requirement 4: Frontend Flow**

#### On Screen Open (ChatScreen.tsx loadChatSessions - line 67-87)

1. ✅ Calls `chatService.getActiveChat(therapist.id)`
2. ✅ If active chat exists, sets `chatId`
3. ✅ Fallback to stored chat ID from AsyncStorage
4. ✅ Calls `loadMessages()` which fetches messages for that chat

#### On First Message (handleSendMessage - line 238-268)

```typescript
const response = await chatService.sendMessage({
  message: messageText,
  chat_id: chatId, // undefined on first message
  therapist_id: therapist.id,
});

// Update chat ID if this is a new chat
if (!chatId) {
  setChatId(response.chat_id); // ✅ Stores chat_id for future use
}
```

#### Persistence (storeChatId - line 89-97)

```typescript
const storeChatId = async () => {
  if (chatId) {
    await AsyncStorage.setItem(`chat_${therapist.id}`, chatId); // ✅ Persists to AsyncStorage
  }
};
```

#### Message Display (renderMessage - line 270-312)

- ✅ Checks `item.role === "user"` for user messages
- ✅ User messages: displayed on RIGHT (userMessageContainer with justifyContent: flex-end)
- ✅ Assistant messages: displayed on LEFT (aiMessageContainer with justifyContent: flex-start)
- ✅ Shows therapist avatar for assistant messages
- ✅ Messages stored in state array, separate for each therapist

---

## ✅ **Verification of Specific Use Cases**

### Use Case 1: First Time Opening Chat

1. User opens chat with therapist
2. `loadChatSessions()` calls `getActiveChat(therapist.id)`
3. No active chat exists → `has_active_chat: false`
4. `chatId` remains `undefined`
5. User types first message
6. `sendMessage()` called with NO `chat_id`, only `therapist_id`
7. Backend creates new chat, saves messages
8. Frontend receives `chat_id` in response
9. Frontend sets `chatId` state and stores in AsyncStorage ✅

### Use Case 2: Subsequent Messages in Same Session

1. User types another message
2. `chatId` is now defined (from state)
3. `sendMessage()` called WITH `chat_id`
4. Backend uses existing chat
5. Messages added to state array
6. Display updates ✅

### Use Case 3: App Restart

1. User closes and reopens app
2. User navigates to therapist chat
3. `loadChatSessions()` calls `getActiveChat(therapist.id)`
4. Active chat exists → returns `chat_id`
5. Frontend sets `chatId` from response
6. `loadMessages()` fetches all previous messages
7. Messages displayed in order ✅

### Use Case 4: Multiple Therapists

1. Each therapist has separate chat sessions
2. AsyncStorage key is `chat_${therapist.id}` - unique per therapist ✅
3. Messages state cleared when switching therapists (on unmount)
4. Each chat maintains separate message list ✅

---

## ⚠️ **Potential Issues Found**

### Issue 1: Message State Management on Chat Switch

**Problem**: When user switches between different therapists' chats via session selector, messages state is not cleared.

**Current Code** (handleSelectChat - line 188-191):

```typescript
const handleSelectChat = (selectedChatId: string) => {
  setChatId(selectedChatId);
  setShowSessionSelector(false);
  // Missing: setMessages([]) to clear previous messages
};
```

**Impact**: If user switches to a different chat, old messages might briefly display before new ones load.

### Issue 2: Race Condition on Initial Load

**Problem**: `loadMessages()` is triggered by `useEffect` watching `chatId`, but `loadChatSessions()` is async and sets `chatId` after API call completes.

**Current Code** (line 51-53):

```typescript
useEffect(() => {
  loadMessages();
}, [chatId]);
```

**Impact**: Generally works, but could have timing issues.

---

## 🔧 **Recommended Fixes**

### Fix 1: Clear messages when switching chats

### Fix 2: Add loading state during active chat check

### Fix 3: Ensure message list doesn't show stale data

---

## ✅ **Overall Assessment**

The implementation **correctly follows** all your requirements:

1. ✅ Only one active chat per therapist
2. ✅ Chat created implicitly on first message
3. ✅ Active chat detection on screen open
4. ✅ chat_id stored and reused
5. ✅ Messages persist across app restarts
6. ✅ Messages displayed correctly (user: right, assistant: left)
7. ✅ Separate message lists per therapist

The flow is **working as designed** with minor UI state management improvements needed.
