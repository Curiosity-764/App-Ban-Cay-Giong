import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { getItem } from '../../utils/storage';

interface WishlistUser {
    isAuthenticated: boolean;
    userId: string | null;
    email: string | null;
    username: string | null;
}

interface WishlistState {
    byUser: Record<string, string[]>;
}

interface ToggleWishlistPayload {
    userKey: string;
    productId: string;
}

export function getWishlistUserKey(user: WishlistUser): string | null {
    if (!user.isAuthenticated) return null;
    return user.userId || user.email || user.username || null;
}

const savedWishlist = getItem('wishlist') as Record<string, string[]> | undefined;

const initialState: WishlistState = {
    // Không chuyển wishlist cũ dạng mảng sang user hiện tại,
    // vì không xác định được danh sách đó thuộc về tài khoản nào.
    byUser: savedWishlist && !Array.isArray(savedWishlist) ? savedWishlist : {},
};

const wishlistSlice = createSlice({
    name: 'wishlist',
    initialState,
    reducers: {
        toggleWishlist: (state, action: PayloadAction<ToggleWishlistPayload>) => {
            const { userKey, productId } = action.payload;
            const items = state.byUser[userKey] ?? [];

            state.byUser[userKey] = items.includes(productId)
                ? items.filter((id) => id !== productId)
                : [...items, productId];
        },
        clearWishlist: (state, action: PayloadAction<string>) => {
            state.byUser[action.payload] = [];
        },
    },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;