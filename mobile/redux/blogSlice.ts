import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { BlogPost } from "../types/Blogs";

interface BlogState {
  posts: BlogPost[];
  loading: boolean;
  error: string | null;
  searchTerm: string;
  activeCategory: string | null;
}

const initialState: BlogState = {
  posts: [],
  loading: false,
  error: null,
  searchTerm: "",
  activeCategory: null,
};

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setBlogPosts: (state, action: PayloadAction<BlogPost[]>) => {
      state.posts = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setActiveCategory: (state, action: PayloadAction<string | null>) => {
      state.activeCategory = action.payload;
    },
  },
});

export const {
  setBlogPosts,
  setLoading,
  setError,
  setSearchTerm,
  setActiveCategory,
} = blogSlice.actions;

export default blogSlice.reducer;
