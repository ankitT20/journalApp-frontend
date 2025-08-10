// API configuration and client
const API_BASE_URL = '/api/proxy';  // Use Next.js API proxy to avoid CORS

// Use live API as requested - no more mock API
const USE_MOCK_API = false;

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  sentiment?: string;
}

export interface User {
  id: string;
  userName: string;
  email?: string;
  password: string;
  journalEntries: JournalEntry[];
  roles: string[];
  sentimentAnalysis?: boolean;
}

export interface LoginCredentials {
  userName: string;
  password: string;
}

export interface SignupData {
  userName: string;
  password: string;
  email?: string;
  sentimentAnalysis?: boolean;
}

export interface CreateJournalData {
  title: string;
  content: string;
  sentiment?: string;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      // Handle different response types
      const contentType = response.headers.get('Content-Type') || '';
      
      let data: T;
      
      // For login endpoint, return the text as token
      if (endpoint === '/public/login') {
        const token = await response.text();
        return { data: token as T };
      }

      // For health check, return text
      if (endpoint === '/public/health-check') {
        const text = await response.text();
        return { data: text as T };
      }

      // Try to parse JSON, fallback to text
      if (contentType.includes('application/json')) {
        try {
          data = await response.json();
        } catch {
          const text = await response.text();
          data = text as T;
        }
      } else {
        const text = await response.text();
        data = text as T;
      }

      return { data };
    } catch (error) {
      console.error('API Error:', error);
      return { 
        error: error instanceof Error ? error.message : 'Unknown error occurred' 
      };
    }
  }

  // Authentication APIs
  async login(credentials: LoginCredentials): Promise<ApiResponse<string>> {
    return this.makeRequest<string>('/public/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async signup(data: SignupData): Promise<ApiResponse<void>> {
    return this.makeRequest<void>('/public/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async healthCheck(): Promise<ApiResponse<string>> {
    return this.makeRequest<string>('/public/health-check');
  }

  // Journal APIs
  async getJournalEntries(token: string): Promise<ApiResponse<JournalEntry[]>> {
    return this.makeRequest<JournalEntry[]>('/journal', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async createJournalEntry(
    token: string,
    data: CreateJournalData
  ): Promise<ApiResponse<JournalEntry>> {
    return this.makeRequest<JournalEntry>('/journal', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  }

  async getJournalById(
    token: string,
    id: string
  ): Promise<ApiResponse<JournalEntry>> {
    return this.makeRequest<JournalEntry>(`/journal/id/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async updateJournalEntry(
    token: string,
    id: string,
    data: CreateJournalData
  ): Promise<ApiResponse<JournalEntry>> {
    return this.makeRequest<JournalEntry>(`/journal/id/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  }

  async deleteJournalEntry(
    token: string,
    id: string
  ): Promise<ApiResponse<void>> {
    return this.makeRequest<void>(`/journal/id/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // User APIs
  async getUserGreeting(token: string): Promise<ApiResponse<string>> {
    return this.makeRequest<string>('/user', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async getUserProfile(token: string): Promise<ApiResponse<User>> {
    return this.makeRequest<User>('/user', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async updateUserProfile(
    token: string,
    data: Partial<User>
  ): Promise<ApiResponse<User>> {
    return this.makeRequest<User>('/user', {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  }

  async deleteUser(token: string): Promise<ApiResponse<void>> {
    return this.makeRequest<void>('/user', {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // Admin APIs
  async getAllUsers(token: string): Promise<ApiResponse<User[]>> {
    return this.makeRequest<User[]>('/admin/all-users', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  async createAdminUser(
    token: string,
    data: SignupData
  ): Promise<ApiResponse<void>> {
    return this.makeRequest<void>('/admin/create-admin-user', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  }
}

// Export the live API client
export const apiClient = new ApiClient(API_BASE_URL);