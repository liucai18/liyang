import {
  AdoptionApplication,
  Appointment,
  BootstrapData,
  ChatMessage,
  Conversation,
  HealthStatus,
  ThemeMode,
  UserProfile,
} from '../types';

const USER_ID_STORAGE_KEY = 'nuanzhua_user_id';

export function getStoredUserId(): string | null {
  try {
    return window.localStorage.getItem(USER_ID_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredUserId(userId: string): void {
  try {
    window.localStorage.setItem(USER_ID_STORAGE_KEY, userId);
  } catch {
    // ignore storage errors
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const userId = getStoredUserId();
  const headers = new Headers(options?.headers);
  if (!headers.has('Content-Type') && options?.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (userId) {
    headers.set('x-user-id', userId);
  }

  const res = await fetch(path, {
    ...options,
    headers,
  });

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : null;

  if (!res.ok) {
    throw new Error(data?.error || `请求失败 (${res.status})`);
  }
  return data as T;
}

export const api = {
  getHealth(): Promise<HealthStatus> {
    return request<HealthStatus>('/api/health');
  },

  async getBootstrap(): Promise<BootstrapData> {
    const data = await request<BootstrapData>('/api/bootstrap');
    if (data.user.id) {
      setStoredUserId(data.user.id);
    }
    return data;
  },

  async loginByPhone(phone: string): Promise<BootstrapData> {
    const data = await request<BootstrapData>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ phone }),
    });
    if (data.user.id) {
      setStoredUserId(data.user.id);
    }
    return data;
  },

  async loginWithEmail(email: string, password: string): Promise<BootstrapData> {
    const data = await request<BootstrapData>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.user.id) {
      setStoredUserId(data.user.id);
    }
    return data;
  },

  async loginWithProvider(
    provider: 'google' | 'facebook' | 'apple'
  ): Promise<BootstrapData> {
    const data = await request<BootstrapData>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ provider }),
    });
    if (data.user.id) {
      setStoredUserId(data.user.id);
    }
    return data;
  },

  async registerWithEmail(payload: {
    name: string;
    email: string;
    password: string;
    agreed: boolean;
    theme?: ThemeMode;
  }): Promise<BootstrapData> {
    const data = await request<BootstrapData>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    if (data.user.id) {
      setStoredUserId(data.user.id);
    }
    return data;
  },

  updateProfile(
    patch: Partial<Pick<UserProfile, 'name' | 'bio' | 'city' | 'district' | 'notifyPush'>> & {
      theme?: ThemeMode;
    }
  ): Promise<{ user: UserProfile }> {
    return request<{ user: UserProfile }>('/api/user/profile', {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
  },

  toggleFavorite(
    petId: string,
    desired?: boolean
  ): Promise<{
    petId: string;
    isFavorite: boolean;
    favorites: string[];
  }> {
    return request('/api/favorites/toggle', {
      method: 'POST',
      body: JSON.stringify({ petId, desired }),
    });
  },

  submitApplication(payload: {
    petId: string;
    applicantName: string;
    applicantPhone: string;
    housingType: string;
    experience: string;
    familyConsent: boolean;
    dailyRoutine: string;
    balconySafe: string;
    monthlyBudget: string;
    emergencyPlan?: string;
    visitSlot: string;
    submittedAt: string;
  }): Promise<{
    application: AdoptionApplication;
    appointment: Appointment;
    systemConversation: Conversation | null;
  }> {
    return request('/api/applications', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  confirmAppointment(aptId: string): Promise<{ appointment: Appointment }> {
    return request(`/api/appointments/${encodeURIComponent(aptId)}/confirm`, {
      method: 'PATCH',
    });
  },

  markConversationRead(convId: string): Promise<{ ok: boolean }> {
    return request(`/api/conversations/${encodeURIComponent(convId)}/read`, {
      method: 'POST',
    });
  },

  contactShelter(
    shelterId: string,
    petId: string
  ): Promise<{ conversation: Conversation }> {
    return request('/api/conversations/contact', {
      method: 'POST',
      body: JSON.stringify({ shelterId, petId }),
    });
  },

  sendMessage(
    convId: string,
    text: string
  ): Promise<{
    userMessage: ChatMessage;
    replyMessage: ChatMessage;
    conversation: Conversation;
  }> {
    return request(`/api/conversations/${encodeURIComponent(convId)}/messages`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  },

  submitShelterRequest(
    orgName: string,
    contact: string
  ): Promise<{ ok: boolean }> {
    return request('/api/shelter-requests', {
      method: 'POST',
      body: JSON.stringify({ orgName, contact }),
    });
  },
};
