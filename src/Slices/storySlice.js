import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../Config/axios";

export const fetchStories = createAsyncThunk(
  "/story/fetchStories",
  async (undefined, { rejectWithValue }) => {
    try {
      const response = await axios.get("/api/stories", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchStory = createAsyncThunk(
  "/story/fetchStory",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/api/stories/${id}`, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const createStory = createAsyncThunk(
  "/story/createStory",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post("/api/stories", formData, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || err.message);
    }
  }
);

const storySlice = createSlice({
  name: "story",
  initialState: {
    data: [],
    favorites: [],
    story: null,
    errors: null,
    isLoading: false,
  },
  reducers: {
    favoriteStory: (state, action) => {
      const story = action.payload;
      const storyExists = state.favorites.find((fav) => fav._id === story._id);

      if (storyExists) {
        state.favorites = state.favorites.filter((fav) => fav._id !== story._id);
      } else {
        state.favorites.push(story);
      }
    },
    resetStory: (state) => {
      state.data = [];
      state.errors = "";
      state.isLoading = false;
    },

  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStories.pending, (state) => {
        state.isLoading = true;
        state.data = [];
        state.errors = "";
      })
      .addCase(fetchStories.fulfilled, (state, action) => {
        state.data = action.payload;
        state.errors = "";
        state.isLoading = false;
      })
      .addCase(fetchStories.rejected, (state, action) => {
        state.errors = action.payload;
        state.data = [];
        state.isLoading = false;
      })
      .addCase(fetchStory.pending, (state) => {
        state.isLoading = true;
        state.data = [];
        state.errors = "";
        state.story = null;
      })
      .addCase(fetchStory.fulfilled, (state, action) => {
        state.story = action.payload;
        state.errors = "";
        state.isLoading = false;
      })
      .addCase(fetchStory.rejected, (state, action) => {
        state.errors = action.payload;
        state.data = [];
        state.story = null;
        state.isLoading = false;
      })
      .addCase(createStory.fulfilled, (state, action) => {
        state.data.push(action.payload);
        state.errors = null;
      })
      .addCase(createStory.rejected, (state, action) => {
        state.errors = action.payload;
      });
  },
});

export const { resetStory, favoriteStory } = storySlice.actions;
export default storySlice.reducer;