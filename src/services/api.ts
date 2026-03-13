// API Service for ReWearth Backend Integration

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Types
export interface User {
  id: number;
  email: string;
  username: string;
  avatar_url?: string;
  bio?: string;
  coins: number;
  created_at: string;
}

export interface WardrobeItem {
  id: number;
  user_id: number;
  title: string;
  description?: string;
  category: string;
  size: string;
  condition: string;
  image_url?: string;
  is_available: boolean;
  created_at: string;
}

export interface Swap {
  id: number;
  item_id: number;
  requester_id: number;
  owner_id: number;
  status: 'negotiating' | 'agreed' | 'scheduled' | 'pending_confirmation' | 'completed' | 'cancelled';
  coins_deducted: boolean;
  confirmed_requester: boolean;
  confirmed_owner: boolean;
  created_at: string;
}

export interface ChatMessage {
  id: number;
  swap_id: number;
  sender_id: number;
  message_type: string;
  rendered_text: string;
  created_at: string;
}

export type MessageType =
  | 'ASK_CONDITION'
  | 'ASK_SIZE'
  | 'ASK_MORE_PHOTOS'
  | 'OFFER_SWAP'
  | 'ACCEPT_SWAP'
  | 'REJECT_SWAP'
  | 'PROPOSE_TIME'
  | 'PROPOSE_LOCATION'
  | 'CONFIRM_MEETING'
  | 'READY_TO_SWAP'
  | 'NOT_ELIGIBLE_SWAP';

// API Client
class APIClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
      throw new Error(error.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // User endpoints
  async createUser(data: { email: string; username: string; avatar_url?: string; bio?: string }): Promise<User> {
    return this.request<User>('/users/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getUser(userId: number): Promise<User> {
    return this.request<User>(`/users/${userId}`);
  }

  async listUsers(): Promise<User[]> {
    return this.request<User[]>('/users/');
  }

  // Wardrobe endpoints
  async createWardrobeItem(data: {
    user_id: number;
    title: string;
    description?: string;
    category: string;
    size: string;
    condition: string;
    image_url?: string;
  }): Promise<WardrobeItem> {
    return this.request<WardrobeItem>('/wardrobe/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getWardrobeItem(itemId: number): Promise<WardrobeItem> {
    return this.request<WardrobeItem>(`/wardrobe/${itemId}`);
  }

  async getUserWardrobe(userId: number): Promise<WardrobeItem[]> {
    return this.request<WardrobeItem[]>(`/wardrobe/user/${userId}`);
  }

  async listAvailableItems(): Promise<WardrobeItem[]> {
    return this.request<WardrobeItem[]>('/wardrobe/');
  }

  // Swap endpoints
  async createSwap(data: { item_id: number; requester_id: number }): Promise<Swap> {
    return this.request<Swap>('/swaps/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getSwap(swapId: number): Promise<Swap> {
    return this.request<Swap>(`/swaps/${swapId}`);
  }

  async getUserSwaps(userId: number): Promise<Swap[]> {
    return this.request<Swap[]>(`/swaps/user/${userId}`);
  }

  async generateOTP(data: { swap_id: number; user_id: number }): Promise<{ otp: number; message: string }> {
    return this.request('/swaps/generate-otp', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async verifyOTP(data: { swap_id: number; user_id: number; otp: number }): Promise<{ message: string; swap_completed: boolean }> {
    return this.request('/swaps/verify-otp', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Chat endpoints
  async sendMessage(data: { swap_id: number; sender_id: number; message_type: MessageType }): Promise<ChatMessage> {
    return this.request<ChatMessage>('/chat/send-message', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getSwapMessages(swapId: number): Promise<ChatMessage[]> {
    return this.request<ChatMessage[]>(`/chat/swap/${swapId}`);
  }
}

export const api = new APIClient(API_BASE_URL);
