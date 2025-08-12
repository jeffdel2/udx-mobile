import React, { createContext, useContext, useEffect, useState } from 'react';
import * as AuthSession from 'expo-auth-session';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';

interface User {
  sub: string;
  name?: string;
  given_name?: string;
  family_name?: string;
  email?: string;
  picture?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  getUserProfile: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Auth0 configuration
  const auth0Config = {
    domain: process.env.EXPO_PUBLIC_AUTH0_DOMAIN || 'your-domain.auth0.com',
    clientId: process.env.EXPO_PUBLIC_AUTH0_CLIENT_ID || 'your-client-id',
    audience: process.env.EXPO_PUBLIC_AUTH0_AUDIENCE || 'https://api.us1.fga.dev/',
  };

  // Check for existing session on app start
  useEffect(() => {
    checkExistingSession();
  }, []);

  const checkExistingSession = async () => {
    try {
      const accessToken = await SecureStore.getItemAsync('accessToken');
      const userData = await SecureStore.getItemAsync('userData');
      
      if (accessToken && userData) {
        setUser(JSON.parse(userData));
        setIsAuthenticated(true);
        
        // Set axios default header
        axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      }
    } catch (error) {
      console.error('Error checking existing session:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async () => {
    try {
      setIsLoading(true);
      
      const redirectUri = AuthSession.makeRedirectUri({
        scheme: 'universalparksmobile',
        path: 'auth',
      });

      const authUrl = `https://${auth0Config.domain}/authorize?` +
        `client_id=${auth0Config.clientId}&` +
        `redirect_uri=${encodeURIComponent(redirectUri)}&` +
        `response_type=code&` +
        `scope=openid profile email&` +
        `audience=${encodeURIComponent(auth0Config.audience)}`;

      const result = await AuthSession.startAsync({
        authUrl,
        returnUrl: redirectUri,
      });

      if (result.type === 'success' && result.params.code) {
        await exchangeCodeForTokens(result.params.code, redirectUri);
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const exchangeCodeForTokens = async (code: string, redirectUri: string) => {
    try {
      const tokenResponse = await axios.post(`https://${auth0Config.domain}/oauth/token`, {
        grant_type: 'authorization_code',
        client_id: auth0Config.clientId,
        code_verifier: 'your-code-verifier', // In production, use PKCE
        code: code,
        redirect_uri: redirectUri,
      });

      const { access_token, id_token } = tokenResponse.data;

      // Store tokens securely
      await SecureStore.setItemAsync('accessToken', access_token);
      await SecureStore.setItemAsync('idToken', id_token);

      // Set axios default header
      axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

      // Get user profile
      const userProfile = await getUserProfile();
      if (userProfile) {
        setUser(userProfile);
        setIsAuthenticated(true);
        await SecureStore.setItemAsync('userData', JSON.stringify(userProfile));
      }
    } catch (error) {
      console.error('Token exchange error:', error);
      throw error;
    }
  };

  const getUserProfile = async (): Promise<User | null> => {
    try {
      const accessToken = await SecureStore.getItemAsync('accessToken');
      if (!accessToken) return null;

      const response = await axios.get(`https://${auth0Config.domain}/userinfo`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  };

  const logout = async () => {
    try {
      // Clear stored data
      await SecureStore.deleteItemAsync('accessToken');
      await SecureStore.deleteItemAsync('idToken');
      await SecureStore.deleteItemAsync('userData');

      // Clear axios header
      delete axios.defaults.headers.common['Authorization'];

      // Reset state
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    getUserProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 