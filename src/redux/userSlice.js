import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/users";

// Fetch initial users
export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await axios.get(API);
  return res.data;
});

// Add user (local override)
export const addUser = createAsyncThunk("users/add", async (user) => {
  await axios.post(API, user); // fake call
  return user; // return your own data
});

// Delete user (local only)
export const deleteUser = createAsyncThunk("users/delete", async (id) => {
  await axios.delete(`${API}/${id}`); // fake call
  return id;
});

const userSlice = createSlice({
  name: "users",
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        const newUser = {
          ...action.payload,
          id: Date.now(), // unique local ID
        };
        state.list.push(newUser);
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.list = state.list.filter((u) => u.id !== action.payload);
      });
  },
});

export default userSlice.reducer;
