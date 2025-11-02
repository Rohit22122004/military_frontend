import axios, { AxiosError, AxiosInstance } from 'axios';
import { 
  LoginRequest, 
  RegisterRequest, 
  SendMessageRequest, 
  DecryptMessageRequest, 
  AuthResponse, 
  Message 
} from '../types';

const API_BASE_URL = 'http://localhost:8080';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to add auth token to requests
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Add response interceptor to handle 401 errors
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const { data } = await this.api.post<AuthResponse>('/api/auth/login', credentials);
    return data;
  }

  async register(userData: RegisterRequest): Promise<void> {
    await this.api.post('/api/auth/register', userData);
  }

  // Message endpoints
  async getMessages(): Promise<Message[]> {
    const { data } = await this.api.get<Message[]>('/api/messages/');
    return data;
  }

  async sendMessage(messageData: SendMessageRequest): Promise<void> {
    await this.api.post('/api/messages/send', messageData);
  }

  async decryptMessage(decryptData: DecryptMessageRequest): Promise<{ plaintext: string }> {
    const { data } = await this.api.post<{ plaintext: string }>('/api/messages/decrypt', decryptData);
    return data;
  }

  async deleteMessage(messageId: string): Promise<void> {
    await this.api.post(`/api/messages/${messageId}/ack`);
  }
}

export const apiService = new ApiService();
