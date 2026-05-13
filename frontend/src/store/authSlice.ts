import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  isAutenticated: boolean;
  userName: string;
  userRol: string;
}


const initialAuthState: AuthState = {
  isAutenticated: false,
  userName: '',
  userRol: '',
};


interface LoginPayload {
  name: string;
  rol: string;
}

const authSlice = createSlice({
  name: 'authentication',
  initialState: initialAuthState,
  reducers: {
    login: (state, action: PayloadAction<LoginPayload>) => {
      state.isAutenticated = true;
      state.userName = action.payload.name;
      state.userRol = action.payload.rol;
    },
    logout: (state) => {
      state.isAutenticated = false;
      state.userName = '';
      state.userRol = '';
    },
  },
});

export const authActions = authSlice.actions;
export default authSlice.reducer;
