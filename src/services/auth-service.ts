import { apiClient } from "../lib/api-client";
import { API_ENDPOINTS } from "../lib/api-config";
import { LoginInput, RegisterInput } from "../lib/validation";

export type LoginCredentials = LoginInput;
export type RegisterData = RegisterInput;

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  created: string;
  updated: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.auth.login.url,
      credentials
    );
    apiClient.setToken(response.token);
    return response;
  }

  static async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.auth.register.url,
      data
    );
    apiClient.setToken(response.token);
    return response;
  }

  static async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.auth.logout.url);
    } finally {
      apiClient.clearToken();
    }
  }

  static async getProfile(): Promise<User> {
    return apiClient.get<User>(API_ENDPOINTS.auth.profile.url);
  }

  static isAuthenticated(): boolean {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem("auth_token");
    }
    return false;
  }
}
