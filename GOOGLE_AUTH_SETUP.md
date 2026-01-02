# Google Authentication Setup Guide

## Current Status
✅ **Mock Authentication**: Currently working with demo users for development  
🔄 **Google OAuth**: Ready to configure with your credentials

## Required Dependencies
The following packages are already included in your project:
- `expo-auth-session`: For handling OAuth flows
- `expo-web-browser`: For secure authentication browser
- `@react-native-async-storage/async-storage`: For storing user data

## Google OAuth Setup Steps

### 1. Google Console Configuration
1. Go to [Google Cloud Console](https://console.developers.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Google+ API
   - Google OAuth2 API
   - People API (recommended)

### 2. Create OAuth Credentials
1. Navigate to **Credentials** → **Create Credentials** → **OAuth 2.0 Client IDs**
2. Create separate credentials for each platform:

#### For Web (Expo Development)
- **Application type**: Web application
- **Authorized JavaScript origins**: 
  - `https://auth.expo.io`
  - `http://localhost:19000` (for local development)
- **Authorized redirect URIs**:
  - `https://auth.expo.io/@your-expo-username/your-app-slug`

#### For Android
- **Application type**: Android
- **Package name**: Your app's package name (from app.json)
- **SHA-1 certificate fingerprint**: 
  ```bash
  # For development (use Expo's certificate)
  keytool -keystore ~/.android/debug.keystore -list -v
  
  # For production
  keytool -keystore your-release-key.keystore -list -v
  ```

#### For iOS
- **Application type**: iOS
- **Bundle ID**: Your app's bundle identifier (from app.json)

### 3. Configure Your App

#### Update app.json
Add your scheme for deep linking:
```json
{
  "expo": {
    "scheme": "mindcare",
    "android": {
      "googleServicesFile": "./google-services.json"
    },
    "ios": {
      "googleServicesFile": "./GoogleService-Info.plist"
    }
  }
}
```

#### Update authService.ts
Replace the placeholder in `src/services/authService.ts`:
```typescript
// Replace this line:
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID';

// With your actual client ID:
const GOOGLE_CLIENT_ID = 'your-actual-google-client-id.apps.googleusercontent.com';
```

### 4. Platform-Specific Files

#### Android: google-services.json
1. Download from Google Console → Project Settings → General
2. Place in your project root
3. Ensure it's referenced in app.json

#### iOS: GoogleService-Info.plist
1. Download from Google Console → Project Settings → General  
2. Place in your project root
3. Ensure it's referenced in app.json

### 5. Testing Authentication

#### Development Mode
- Currently uses mock authentication for easy testing
- Shows demo users with realistic data
- No actual API calls are made

#### Production Mode  
Once configured:
1. Set `GOOGLE_CLIENT_ID` to your actual client ID
2. The app will automatically use real Google OAuth
3. Users will see the actual Google sign-in flow

## Security Considerations

### Client ID Security
- Client IDs for mobile apps are not considered secrets
- They can be safely included in your app bundle
- However, always use separate client IDs for different environments

### User Data
- User data is stored locally using AsyncStorage
- Consider implementing server-side authentication for production
- Add refresh token handling for long-lived sessions

## Troubleshooting

### Common Issues
1. **"Invalid client ID"**: Ensure the client ID matches your platform
2. **"Unauthorized redirect URI"**: Check your redirect URI configuration
3. **"Access blocked"**: Ensure APIs are enabled in Google Console

### Debug Mode
Enable additional logging by adding to `authService.ts`:
```typescript
// Add this for debugging
console.log('Auth redirect URI:', AuthSession.makeRedirectUri({ useProxy: true }));
```

## Next Steps
1. Configure Google OAuth credentials following the steps above
2. Update the `GOOGLE_CLIENT_ID` in authService.ts
3. Test authentication flow
4. Consider implementing server-side user management
5. Add refresh token handling for production use

---

**Note**: The current implementation provides a fully functional demo mode, so you can continue development while setting up Google authentication.