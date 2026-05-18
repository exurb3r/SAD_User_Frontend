import { create } from 'zustand';

const useAuthStore = create((set) => ({
    user: null,
    game: null,
    isAuthenticated: false,
    isLoading: true,

    setAuthData: ({ user, game }) =>
        set({ user, game, isAuthenticated: !!user, isLoading: false }),

    setGame: (game) => set({ game }), 

    clearUser: () =>
        set({ user: null, game: null, isAuthenticated: false, isLoading: false }),

    setLoading: (val) => set({ isLoading: val }),
}));

export default useAuthStore;