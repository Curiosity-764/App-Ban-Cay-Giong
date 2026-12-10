import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './products/productsSlice';
import wishlistReducer from './wishlist/wishlistSlice';
import cartReducer from './cart/cartSlice';
import userReducer from './user/userSlice';
import blogReducer from './blog/blogSlice';
import orderReducer from './orders/orderSlice';
import { setItem } from '../utils/storage';

export const store = configureStore({
    reducer: {
        products: productsReducer,
        wishlist: wishlistReducer,
        cart: cartReducer,
        user: userReducer,
        blog: blogReducer,
        orders: orderReducer,
    },
});

let prevCart = store.getState().cart.items;
let prevUser = store.getState().user;
let prevWishlist = store.getState().wishlist.byUser;

store.subscribe(() => {
    const { cart, user, wishlist } = store.getState();
    if (cart.items !== prevCart) {
        setItem('cart', cart.items);
        prevCart = cart.items;
    }
    if (user !== prevUser) {
        setItem('user', user);
        prevUser = user;
    }
    if (wishlist.byUser !== prevWishlist) {
        setItem('wishlist', wishlist.byUser);
        prevWishlist = wishlist.byUser;
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;