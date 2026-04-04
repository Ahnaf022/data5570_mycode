import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://3.139.99.103:8000/api";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const response = await fetch(`${API_URL}/tasks/`);
  return await response.json();
});

export const addTask = createAsyncThunk("tasks/addTask", async (title: string) => {
  const response = await fetch(`${API_URL}/tasks/create/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });

  return await response.json();
});

const counterSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [] as any[],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload);
      });
  },
});

export default counterSlice.reducer;
