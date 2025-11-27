import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const fakeLoginApi = ({ email, password }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // dummy check
      if (email == "test@gmail.com" && password == "password123") {
        resolve({
          id: 1,
          name: "vicky",
          email,
        });
      } else {
        reject(new Error("Invalid email or password"));
      }
    }, 1000); // 1 sec delay
  });
};
     // async thunk for login
export const loginUser = createAsyncThunk(
  "auth/loginuser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const user = await fakeLoginApi({ email, password });
      return user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    status: "idle", // nothing happening idel means
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },


extraReducers: (builder) => {
  builder
    .addCase(loginUser.pending, (state) => {
      (state.status = "loading"), 
      (state.error = null);
    })
    .addCase(loginUser.fulfilled, (state,action) => {
      (state.status = "succeeded"),
       (state.user = action.payload);
    })
    .addCase(loginUser.rejected, (state,action) => {
      state.status = "failed";
      state.error = action.payload || "Login failed";
    });
},
});

export  const { logout } = authSlice.actions;
export default authSlice.reducer;
