import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const fetchGeminiResponse = createAsyncThunk(
  "chat/fetchResponse",
  async (prompt, { rejectWithValue }) => {
    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return text;
    } catch (error) {
      console.error("Gemini API Error:", error);

      return rejectWithValue(error.message);
    }
  },
);

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    prompt: "",
    response: "",
    isLoading: false,
    error: null,
  },
  reducers: {
    setPrompt: (state, action) => {
      state.prompt = action.payload;
    },
    clearChat: (state) => {
      state.response = "";
      state.prompt = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGeminiResponse.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        state.prompt = action.meta.arg;
      })
      .addCase(fetchGeminiResponse.fulfilled, (state, action) => {
        state.isLoading = false;
        state.response = action.payload;
      })
      .addCase(fetchGeminiResponse.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setPrompt, clearChat } = chatSlice.actions;
export default chatSlice.reducer;
