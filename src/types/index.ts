export interface User {
  id: string;
  username: string;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  encryptedContent: string;
  iv: string;
  salt: string;
  ttlMinutes: number;
  createdAt: string;
  decryptedContent?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {}

export interface SendMessageRequest {
  recipientUsername: string;
  plaintext: string;
  ttlMinutes?: number;
}

export interface DecryptMessageRequest {
  messageId: string;
  password: string;
}
