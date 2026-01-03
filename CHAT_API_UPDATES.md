# Chat API Updates - Implementation Summary

## Overview

Updated the chat system to enforce proper session management with one active chat per therapist at a time.

## Backend Changes

### 1. New Schemas (schemas.py)

- **ActiveChatResponse**: Response for getting active chat status

  - `has_active_chat`: Boolean indicating if active chat exists
  - `chat_id`: ID of active chat (if exists)
  - `title`: Chat title
  - `started_at`: Chat start time
  - `message_count`: Number of messages in chat

- **ChatCompleteRequest**: Request body for completing a chat
  - `notes`: Optional completion notes

### 2. New Endpoints (chats.py)

#### GET /chats/active/{therapist_id}

- Returns active (non-completed) chat for a specific therapist
- Returns `has_active_chat: false` if no active chat exists
- Used by frontend to load existing chat on screen open

#### POST /chats/{chat_id}/complete

- Marks a chat session as "completed"
- Sets `ended_at` timestamp
- Prevents further messages from being sent to completed chats
- Optional completion notes stored in metadata

### 3. Updated Endpoints

#### POST /chats/message

- Now checks if trying to create new chat with active chat existing
- Returns error if user tries to send message to completed chat
- Prevents multiple active chats with same therapist
- Error messages guide users to complete existing chat first

## Frontend Changes

### 1. ChatService (chatService.ts)

#### New Methods:

- **getActiveChat(therapistId)**: Fetches active chat for a therapist
- **completeChat(chatId, request?)**: Marks a chat as completed

### 2. ChatScreen (ChatScreen.tsx)

#### Updated Flow:

1. **On Screen Open**:

   - Calls `getActiveChat(therapist.id)`
   - If active chat exists, loads that chat
   - Falls back to stored/recent chat if no active chat

2. **Complete Chat Button**:

   - Added checkmark icon button in header (visible when chat is active)
   - Shows confirmation dialog before completing
   - On complete: reloads sessions, clears current chat, removes from storage

3. **Start New Chat**:
   - Updated to check if active chat exists first
   - Shows alert prompting user to complete current chat
   - Only clears chat if no active chat exists

## Data Flow

### Opening Chat with Therapist:

```
1. User clicks chat with therapist
2. Frontend calls GET /chats/active/{therapist_id}
3. If active chat exists:
   - Set chatId to active chat ID
   - Load messages for that chat
4. If no active chat:
   - Allow user to start new conversation
```

### Sending Messages:

```
1. User types message
2. Frontend calls POST /chats/message with chat_id (if exists) or therapist_id
3. Backend checks:
   - If chat_id provided: verify not completed
   - If no chat_id: check no active chat exists with therapist
4. Save user message
5. Generate AI response
6. Return both messages
```

### Completing Chat:

```
1. User clicks complete button
2. Shows confirmation dialog
3. Frontend calls POST /chats/{chat_id}/complete
4. Backend sets status to "completed" and ended_at timestamp
5. Frontend reloads sessions and clears current chat
6. User can now start new session
```

## Key Business Rules

1. **One Active Chat Per Therapist**: Users can only have one active (non-completed) chat session with each therapist at a time

2. **No Messages to Completed Chats**: Once a chat is marked as completed, no more messages can be sent to it

3. **Explicit Completion Required**: Users must explicitly complete a chat before starting a new one with the same therapist

4. **Message Storage**: All messages are stored with proper MessageResponse schema:
   - `id`: Unique message ID (string UUID)
   - `chat_id`: Reference to chat session (string)
   - `user_id`: Reference to user (string)
   - `content`: Message text
   - `role`: "user" or "assistant"
   - `timestamp`: ISO datetime string

## Error Handling

### Backend Errors:

- 404: Chat/Therapist not found
- 400: Cannot send to completed chat
- 400: Active chat already exists with therapist

### Frontend Handling:

- All API errors display user-friendly Alert dialogs
- Input text preserved on send failure
- Loading states shown during API calls
- Proper error messages guide user actions

## Testing Checklist

- [ ] Open chat with therapist (no active chat) → allows sending messages
- [ ] Open chat with therapist (has active chat) → loads active chat
- [ ] Send message without chat_id → creates new chat if no active chat
- [ ] Send message without chat_id → shows error if active chat exists
- [ ] Complete chat → marks as completed and clears UI
- [ ] Try to send to completed chat → shows error
- [ ] Start new chat after completing → works successfully
- [ ] Messages display in correct order with timestamps
- [ ] All message fields stored correctly in database
