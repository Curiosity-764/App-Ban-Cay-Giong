import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface Post {
    id: string;
    title: string;
    content: string;
    author: string;
    date: string;
}

const initialPosts: Post[] = [
    {
        id: '1',
        title: 'Cách chăm sóc hoa hồng mùa nắng',
        content: 'Hoa hồng cần rất nhiều nước vào mùa nắng...',
        author: 'Admin',
        date: '2026-11-28'
    },
    {
        id: '2',
        title: 'Tại sao lá cây bị vàng?',
        content: 'Có rất nhiều nguyên nhân khiến lá cây bị vàng...',
        author: 'Admin',
        date: '2026-11-27'
    }
];

export const fetchPosts = createAsyncThunk('blog/fetchPosts', async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return initialPosts;
});

export const addNewPost = createAsyncThunk('blog/addNewPost', async (postData: Omit<Post, 'id'>) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newPost = { ...postData, id: Date.now().toString() };
    return newPost;
});

interface BlogState {
    posts: Post[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: BlogState = {
    posts: [],
    status: 'idle',
};

const blogSlice = createSlice({
    name: 'blog',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => { state.status = 'loading'; })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.posts = action.payload;
            })
            .addCase(fetchPosts.rejected, (state) => { state.status = 'failed'; })
            .addCase(addNewPost.fulfilled, (state, action) => {
                state.posts.unshift(action.payload);
            });
    },
});

export default blogSlice.reducer;