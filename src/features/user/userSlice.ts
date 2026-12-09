import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { getItem } from '../../utils/storage';

interface UserState {
    isAuthenticated: boolean;
    role: 'guest' | 'user' | 'admin';
    username: string | null;
    userId: string | null;
    email: string | null;
}

const initialState: UserState = getItem('user') || {
    isAuthenticated: false,
    role: 'guest',
    username: null,
    userId: null,
    email: null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<{ username: string; role: 'admin' | 'user'; userId?: string; email?: string }>) => {
            state.isAuthenticated = true;
            state.username = action.payload.username;
            state.role = action.payload.role;
            state.userId = action.payload.userId || null;
            state.email = action.payload.email || null;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.username = null;
            state.role = 'guest';
            state.userId = null;
            state.email = null;
        },
    },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;