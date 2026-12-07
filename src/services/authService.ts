import { User, UserRole } from '../types';
import { mockUsers } from '../mock-data/users';

const AUTH_STORAGE_KEY = 'gpj_demo_current_user_v3';

export const authService = {
  getCurrentUser: (): User | null => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // ignore parse errors
    }
    return null;
  },

  isAuthenticated: (): boolean => {
    return authService.getCurrentUser() !== null;
  },

  loginWithRole: async (role: UserRole): Promise<User> => {
    await new Promise((res) => setTimeout(res, 150));
    const user = mockUsers[role] || mockUsers.citizen;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    window.dispatchEvent(new Event('gramsetu_auth_change'));
    return user;
  },

  loginWithCredentials: async (mobile: string, _otpOrPass: string): Promise<User> => {
    await new Promise((res) => setTimeout(res, 180));
    const cleaned = mobile.replace(/\D/g, '');
    const matched = Object.values(mockUsers).find((u) => u.mobile.includes(cleaned));
    const user = matched || mockUsers.sarpanch;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    window.dispatchEvent(new Event('gramsetu_auth_change'));
    return user;
  },

  logout: async (): Promise<void> => {
    await new Promise((res) => setTimeout(res, 80));
    localStorage.removeItem(AUTH_STORAGE_KEY);
    window.dispatchEvent(new Event('gramsetu_auth_change'));
  }
};
