import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
    const { data } = await axios.get('/posts');
    return data;
});

export const fetchPostsPag = createAsyncThunk(
    'posts/fetchPostsPag',
    async ({ page = 1, limit = 5 }) => {
        const { data } = await axios.get(
            `/posts/pag?page=${page}&limit=${limit}`
        );
        return data;
    }
);

export const fetchPopularPosts = createAsyncThunk(
    'posts/fetchPopularPosts',
    async () => {
        const { data } = await axios.get('/posts/popular');
        return data;
    }
);

export const fetchPopularPostsPag = createAsyncThunk(
    'posts/fetchPopularPostsPag',
    async ({ page = 1, limit = 5 }) => {
        const { data } = await axios.get(
            `/posts/popular/pag?page=${page}&limit=${limit}`
        );
        return data;
    }
);

export const fetchTags = createAsyncThunk('posts/fetchTags', async () => {
    const { data } = await axios.get('/tags');
    return data;
});

export const fetchReviews = createAsyncThunk('posts/fetchReviews', async () => {
    const { data } = await axios.get('/reviews');
    return data;
});

export const fetchRemovePost = createAsyncThunk(
    'posts/fetchRemovePost',
    async (id) => {
        axios.delete(`/posts/${id}`);
    }
);

export const fetchRemoveReviewsByPost = createAsyncThunk(
    'posts/fetchRemoveReviewsByPost',
    async (id) => {
        axios.delete(`/reviews/post/${id}`);
    }
);

const initialState = {
    posts: { items: [], status: 'loading' },
    tags: { items: [], status: 'loading' },
    reviews: { items: [], status: 'loading' },
};

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {},
    extraReducers: {
        //Получение статей
        [fetchPosts.pending]: (state) => {
            state.posts.status = 'loading';
        },
        [fetchPosts.fulfilled]: (state, action) => {
            state.posts.items = action.payload;
            state.posts.status = 'loaded';
        },
        [fetchPosts.rejected]: (state) => {
            state.posts.items = [];
            state.posts.status = 'error';
        },
        //Получение статей pag
        [fetchPostsPag.pending]: (state) => {
            state.posts.status = 'loading';
        },
        [fetchPostsPag.fulfilled]: (state, action) => {
            state.posts.items = action.payload;
            state.posts.status = 'loaded';
        },
        [fetchPostsPag.rejected]: (state) => {
            state.posts.items = [];
            state.posts.status = 'error';
        },
        //Получение тегов
        [fetchTags.pending]: (state) => {
            state.tags.status = 'loading';
        },
        [fetchTags.fulfilled]: (state, action) => {
            state.tags.items = action.payload;
            state.tags.status = 'loaded';
        },
        [fetchTags.rejected]: (state) => {
            state.tags.items = [];
            state.tags.status = 'error';
        },
        //Получение статей
        [fetchReviews.pending]: (state) => {
            state.reviews.status = 'loading';
        },
        [fetchReviews.fulfilled]: (state, action) => {
            state.reviews.items = action.payload;
            state.reviews.status = 'loaded';
        },
        [fetchReviews.rejected]: (state) => {
            state.reviews.items = [];
            state.reviews.status = 'error';
        },
        //Удаление статей
        [fetchRemovePost.pending]: (state, action) => {
            state.posts.items = state.posts.items.filter(
                (obj) => obj._id !== action.meta.arg
            );
        },
        //Удаление отзывов по postId
        [fetchRemoveReviewsByPost.fulfilled]: (state, action) => {
            const postId = action.meta.arg;
            state.reviews.items = state.reviews.items.filter(
                (obj) => obj.post !== postId
            );
        },

        //
        [fetchPopularPosts.pending]: (state) => {
            state.posts.status = 'loading';
        },
        [fetchPopularPosts.fulfilled]: (state, action) => {
            state.posts.items = action.payload;
            state.posts.status = 'loaded';
        },
        [fetchPopularPosts.rejected]: (state) => {
            state.posts.items = [];
            state.posts.status = 'error';
        },
        //
        [fetchPopularPostsPag.pending]: (state) => {
            state.posts.status = 'loading';
        },
        [fetchPopularPostsPag.fulfilled]: (state, action) => {
            state.posts.items = action.payload;
            state.posts.status = 'loaded';
        },
        [fetchPopularPostsPag.rejected]: (state) => {
            state.posts.items = [];
            state.posts.status = 'error';
        },
    },
});

export const postsReducer = postsSlice.reducer;
