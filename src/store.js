import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "./Chat/chatSlice";

export const store = configureStore({
  reducer: {
    chat: chatReducer,
  },
});
