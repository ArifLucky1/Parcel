import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    loginRequest(state){
        state.loading = true;
    },

    loginSuccess(state){
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
    },
    
    loginFailed(state){
        state.loading = false;
    },


    getUserRequest(state){
        state.loading = true;
    },

    getUserSuccess(state){
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
    },
    
    getUserFailed(state){
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
    }
  },
});

export default authSlice.reducer;