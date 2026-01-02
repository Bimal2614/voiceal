import * as AuthSession from 'expo-auth-session';
import { User, AuthResult } from '../types';

export class AuthService {
  private static readonly GOOGLE_CLIENT_ID = '279618319050-8l0s8rh11e3vh4oe6v6vnec6q0p84g98.apps.googleusercontent.com';
  private static redirectUri = AuthSession.makeRedirectUri({
    scheme: 'mindai',
    path: 'auth',
  });

  static async signInWithGoogle(): Promise<AuthResult> {
    try {
      const request = new AuthSession.AuthRequest({
        clientId: this.GOOGLE_CLIENT_ID,
        scopes: ['openid', 'profile', 'email'],
        redirectUri: this.redirectUri,
        responseType: AuthSession.ResponseType.Code,
        extraParams: {},
      });

      const result = await request.promptAsync({
        authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
      });

      if (result.type === 'success') {
        // Exchange the code for tokens
        const tokenResponse = await AuthSession.exchangeCodeAsync(
          {
            clientId: this.GOOGLE_CLIENT_ID,
            code: result.params.code,
            extraParams: {
              code_verifier: request.codeVerifier || '',
            },
            redirectUri: this.redirectUri,
          },
          {
            tokenEndpoint: 'https://oauth2.googleapis.com/token',
          }
        );

        // Get user info from Google
        const userInfoResponse = await fetch(
          `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokenResponse.accessToken}`
        );
        const userInfo = await userInfoResponse.json();

        const user: User = {
          id: userInfo.id,
          email: userInfo.email,
          name: userInfo.name,
          avatar: userInfo.picture,
          googleId: userInfo.id,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        return {
          success: true,
          user,
          token: tokenResponse.accessToken,
        };
      } else {
        return {
          success: false,
          error: 'Authentication was cancelled',
        };
      }
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      return {
        success: false,
        error: 'Failed to authenticate with Google',
      };
    }
  }

  static async refreshToken(refreshToken: string): Promise<AuthResult> {
    try {
      const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id: this.GOOGLE_CLIENT_ID,
          refresh_token: refreshToken,
          grant_type: 'refresh_token',
        }).toString(),
      });

      const data = await response.json();

      if (response.ok) {
        return {
          success: true,
          token: data.access_token,
        };
      } else {
        return {
          success: false,
          error: data.error_description || 'Failed to refresh token',
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'Network error while refreshing token',
      };
    }
  }
}

export default AuthService;