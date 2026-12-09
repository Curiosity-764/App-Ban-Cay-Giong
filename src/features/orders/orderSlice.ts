import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../cart/cartSlice';
import { getItem, setItem } from '../../utils/storage';

export interface Order {
    id: string;
    ownerKey: string;
    createdAt: string;
    status: 'Mới đặt' | 'Đang giao' | 'Hoàn thành';
    customer: { fullName: string; address: string; phone: string; note: string };
    items: CartItem[];
    subtotal: number;
    shipping: number;
    total: number;
}

interface OrderState { items: Order[] }

const initialState: OrderState = { items: getItem('orders') || [] };

const orderSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        addOrder: (state, action: PayloadAction<Order>) => {
            state.items.unshift(action.payload);
            setItem('orders', state.items);
        },
        clearOrders: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((order) => order.ownerKey !== action.payload);
            setItem('orders', state.items);
        },
    },
});

export const { addOrder, clearOrders } = orderSlice.actions;
export default orderSlice.reducer;
