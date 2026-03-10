import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

const API_URL = "http://localhost:3001";

interface Message {
    id: string;
    username: string;
    body: string;
}

interface ChatState {
    messages: Message[];
    loading: boolean;
    error: string | null;
}

const initialState: ChatState = {
    messages: [],
    loading: false,
    error: null,
};

export const fetchChats = createAsyncThunk(
    "chat/fetchChats",
    async (_, { getState, rejectWithValue }) => {
        const state = getState() as RootState;
        const token = state.auth.token;

        const response = await fetch(`${API_URL}/chats`, {
            headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();

        if (!response.ok) {
            return rejectWithValue("ошибка загрузки сообщений...");
        }
        return data;
    }
);

export const sendMessage = createAsyncThunk(
    "chat/sendMessage",
    async (text: string, { getState, rejectWithValue, dispatch }) => {
        const state = getState() as RootState;
        const token = state.auth.token;

        const response = await fetch(`${API_URL}/chats`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ body: text }),
        });

        const data = await response.json();

        if (!response.ok) {
            return rejectWithValue("ошибка отправки");
        }

        dispatch(fetchChats());
        return data;
    }
);

const chatSlice = createSlice({
    name: "chat",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchChats.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchChats.fulfilled, (state, action) => {
                state.loading = false;
                state.messages = action.payload;
            })

            .addCase(fetchChats.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            .addCase(sendMessage.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(sendMessage.fulfilled, (state) => {
                state.loading = false;
            })
            
            .addCase(sendMessage.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export default chatSlice.reducer;