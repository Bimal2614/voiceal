# MindAI - Full Stack Setup Guide

Complete integration guide for MindAI therapy platform with FastAPI backend and React Native frontend.

## 🏗️ Architecture Overview

- **Backend**: FastAPI with PostgreSQL, JWT authentication, OpenAI integration
- **Frontend**: React Native (Expo) with TypeScript
- **Authentication**: JWT with 1-hour access tokens and non-expiring refresh tokens
- **API**: RESTful API with automatic token refresh

---

## 📦 Backend Setup

### Prerequisites

- Python 3.10+
- PostgreSQL 14+
- OpenAI API key (for chat functionality)

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment

Create `.env` file in the backend directory:

```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/mindai_db

# JWT Secret (Generate a secure random string)
SECRET_KEY=your-super-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key-here
OPENAI_MODEL=gpt-4

# Server
HOST=0.0.0.0
PORT=8000
DEBUG=True
```

### 3. Setup Database

```bash
# Create PostgreSQL database
createdb mindai_db

# Or using psql
psql -U postgres
CREATE DATABASE mindai_db;
\q

# Run migrations
alembic upgrade head

# Seed initial data (therapists)
python seed_data.py
```

### 4. Start Backend Server

```bash
# Development
uvicorn main:app --reload

# Production
uvicorn main:app --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`
API Documentation: `http://localhost:8000/docs`

---

## 📱 Frontend Setup

### Prerequisites

- Node.js 16+
- Expo CLI
- Android Studio / Xcode (for native builds)

### 1. Install Dependencies

```bash
cd ..  # Back to root directory
npm install
# or
yarn install
```

### 2. Configure API Endpoint

The API base URL is configured in `src/services/apiClient.ts`:

```typescript
export const API_BASE_URL = __DEV__
  ? "http://localhost:8000/api/v1" // Development
  : "https://your-production-api.com/api/v1"; // Production
```

**For Android Emulator**: Use `http://10.0.2.2:8000/api/v1`
**For iOS Simulator**: Use `http://localhost:8000/api/v1`
**For Physical Device**: Use your computer's local IP, e.g., `http://192.168.1.100:8000/api/v1`

### 3. Start Development Server

```bash
npm start
# or
expo start
```

### 4. Run on Device/Emulator

```bash
# Android
npm run android

# iOS
npm run ios
```

---

## 🔑 API Endpoints

### Authentication

#### Signup

```http
POST /api/v1/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123",
  "full_name": "John Doe"
}

Response: 201
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "token_type": "bearer"
}
```

#### Login

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "securepassword123"
}

Response: 200
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "token_type": "bearer"
}
```

#### Refresh Token

```http
POST /api/v1/auth/refresh
Content-Type: application/json

{
  "refresh_token": "eyJ..."
}

Response: 200
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "token_type": "bearer"
}
```

#### Get Current User

```http
GET /api/v1/auth/me
Authorization: Bearer {access_token}

Response: 200
{
  "id": 1,
  "email": "user@example.com",
  "full_name": "John Doe",
  ...
}
```

### Therapists

#### List Therapists

```http
GET /api/v1/therapists/?skip=0&limit=100
Authorization: Bearer {access_token}

Response: 200
[
  {
    "id": 1,
    "name": "Dr. Sarah Chen",
    "specialization": "Anxiety & Depression",
    "rating": 4.9,
    ...
  }
]
```

#### Get Therapist Details

```http
GET /api/v1/therapists/{therapist_id}
Authorization: Bearer {access_token}
```

### Chats

#### Create Chat Session

```http
POST /api/v1/chats/
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "therapist_id": 1,
  "title": "Session with Dr. Sarah Chen"
}
```

#### Get Chat History

```http
GET /api/v1/chats/?skip=0&limit=50
Authorization: Bearer {access_token}
```

#### Get Chat Messages

```http
GET /api/v1/chats/{chat_id}/messages
Authorization: Bearer {access_token}
```

#### Send Message (Get AI Response)

```http
POST /api/v1/chats/message
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "message": "I'm feeling anxious today",
  "chat_id": 1,  // Optional, creates new chat if not provided
  "therapist_id": 1
}

Response: 200
{
  "chat_id": 1,
  "user_message": {
    "id": 1,
    "content": "I'm feeling anxious today",
    "role": "user",
    ...
  },
  "assistant_message": {
    "id": 2,
    "content": "I understand...",
    "role": "assistant",
    ...
  }
}
```

### Profile

#### Get Profile

```http
GET /api/v1/profile/me
Authorization: Bearer {access_token}
```

#### Update Profile

```http
PUT /api/v1/profile/me
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "full_name": "John Doe",
  "phone": "+1234567890",
  "bio": "About me...",
  ...
}
```

---

## 🔐 Authentication Flow

### Token Management

1. **Login/Signup**: User receives both access token and refresh token
2. **Access Token**: Valid for 1 hour, used for all API requests
3. **Refresh Token**: Never expires, used to get new access tokens
4. **Auto Refresh**: Frontend automatically refreshes expired access tokens
5. **Interceptor**: Axios interceptor handles 401 errors and token refresh

### Implementation

The frontend handles authentication automatically:

- Tokens stored in AsyncStorage
- Access token added to all requests via interceptor
- Automatic refresh on 401 errors
- Queued requests retry after refresh

---

## 🧪 Testing

### Backend Testing

```bash
cd backend

# Test health endpoint
curl http://localhost:8000/health

# Test signup
curl -X POST http://localhost:8000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass123","full_name":"Test User"}'

# Test therapist listing (requires auth token)
curl -X GET http://localhost:8000/api/v1/therapists/ \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Frontend Testing

1. Start backend server
2. Update API_BASE_URL in `apiClient.ts` to your backend URL
3. Run the app on emulator/device
4. Test signup/login flow
5. Browse therapists
6. Start a chat session

---

## 🚀 Production Deployment

### Backend

1. **Database**: Use managed PostgreSQL (AWS RDS, Heroku Postgres, etc.)
2. **Environment**: Set production environment variables
3. **Secret Key**: Generate secure random string
4. **HTTPS**: Use HTTPS for production API
5. **CORS**: Update CORS origins in `config.py`

```python
BACKEND_CORS_ORIGINS: List[str] = [
    "https://your-app.com",
    "exp://your-expo-app"
]
```

6. **Deploy**: Use Docker, AWS ECS, Heroku, or similar

### Frontend

1. **Update API URL**: Set production API URL in `apiClient.ts`
2. **Build**: Create production builds for iOS/Android
3. **App Stores**: Submit to Apple App Store and Google Play Store

---

## 📝 Key Files

### Backend

- `main.py` - FastAPI application entry point
- `app/api/v1/endpoints/` - API route handlers
- `app/db/models.py` - Database models
- `app/schemas/schemas.py` - Pydantic schemas
- `app/core/security.py` - JWT and password handling
- `seed_data.py` - Database seeding script

### Frontend

- `src/services/apiClient.ts` - Axios instance with interceptors
- `src/services/auth.ts` - Authentication service
- `src/services/therapistService.ts` - Therapist API calls
- `src/services/chatService.ts` - Chat API calls
- `src/context/AuthContext.tsx` - Auth state management
- `src/screens/ChatScreen.tsx` - Chat interface
- `src/screens/TherapistsScreen.tsx` - Therapist listing

---

## 🐛 Troubleshooting

### Backend Issues

**Database Connection Error**

```bash
# Check PostgreSQL is running
pg_isready

# Verify connection string in .env
DATABASE_URL=postgresql://user:pass@host:port/dbname
```

**OpenAI API Error**

- Verify API key in .env
- Check API key has credits
- Fallback responses used if OpenAI unavailable

### Frontend Issues

**Cannot connect to API**

- Check API_BASE_URL in `apiClient.ts`
- For Android emulator, use `10.0.2.2` instead of `localhost`
- For physical device, use computer's local IP
- Ensure backend is running

**Token Refresh Failing**

- Check backend logs for errors
- Verify refresh token is being stored
- Clear app data and re-login

**TypeScript Errors**

```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
```

---

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [OpenAI API Documentation](https://platform.openai.com/docs/)

---

## 🎉 You're All Set!

Your MindAI therapy platform is now fully integrated with:

- ✅ Secure JWT authentication
- ✅ Automatic token refresh
- ✅ Real-time chat with OpenAI
- ✅ Therapist management
- ✅ User profiles
- ✅ Production-ready backend

Start the backend, launch the app, and begin your therapy sessions!
