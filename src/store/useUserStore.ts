import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserType = 'Student' | 'Member';

export interface UserData {
  userType: UserType;
  name: string;
  code: string;
  gmail: string;
  phoneNumber: string;
  whatsappNumber: string;
  trackId: string;
}

interface UserState {
  isRegistered: boolean;
  userData: UserData | null;
  selectedTrack: string | null;
  register: (data: UserData) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      isRegistered: false,
      userData: null,
      selectedTrack: null,
      register: (data) =>
        set({
          isRegistered: true,
          userData: data,
          selectedTrack: data.trackId,
        }),
      logout: () =>
        set({
          isRegistered: false,
          userData: null,
          selectedTrack: null,
        }),
    }),
    {
      name: 'msc-oi-user-storage',
    }
  )
);
