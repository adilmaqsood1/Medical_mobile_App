import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ChatbotState, ChatMessage } from '../../types';
import { sendChatMessage } from '../../services/api';

const initialState: ChatbotState = {
  messages: [],
  loading: false,
  error: null,
};

export const sendMessage = createAsyncThunk(
  'chatbot/sendMessage',
  async (message: string) => {
    const response = await sendChatMessage(message);
    return response;
  }
);

const chatbotSlice = createSlice({
  name: 'chatbot',
  initialState,
  reducers: {
    addUserMessage: (state, action: PayloadAction<string>) => {
      state.messages.push({
        id: Date.now().toString(),
        text: action.payload,
        isUser: true,
        timestamp: new Date().toISOString(),
      });
    },
    addBotMessage: (state, action: PayloadAction<string>) => {
      state.messages.push({
        id: Date.now().toString(),
        text: action.payload,
        isUser: false,
        timestamp: new Date().toISOString(),
      });
    },
    clearMessages: (state) => {
      state.messages = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.loading = false;
        const botMessage: ChatMessage = {
          id: Date.now().toString(),
          text: action.payload,
          isUser: false,
          timestamp: new Date().toISOString(),
        };
        state.messages.push(botMessage);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to send message';
      });
  },
});

export const { addUserMessage, addBotMessage, clearMessages, clearError } = chatbotSlice.actions;
export default chatbotSlice.reducer;