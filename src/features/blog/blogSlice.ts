import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export interface Post {
    id: string;
    title: string;
    content: string;
    author: string;
    date: string;
}

const API_URL = 'https://6b12b05d346a7b14ea754dd3.mockapi.io/posts';

export const fetchPosts = createAsyncThunk('blog/fetchPosts', async () => {
    const response = await axios.get<Post[]>(API_URL);
    return response.data;
});

export const addNewPost = createAsyncThunk('blog/addNewPost', async (postData: Omit<Post, 'id'>) => {
    const response = await axios.post<Post>(API_URL, postData);
    return response.data;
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