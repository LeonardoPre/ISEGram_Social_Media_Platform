import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  AuthenticatedUser,
  NewUserCredentials,
  RegistrationResponse,
  LoginCredentials,
  VerificationResponse,
  AccessToken,
} from '../../types/authenticationService';
import { registerUser, loginUser, verifyUser } from '../../services/apiAuthenticationService';
import { AppDispatch } from '../store';

// Initialize the state.

type AuthenticationState = AuthenticatedUser;

const initialState: AuthenticationState = {
  email: null,
  username: null,
  message: null,
  error: null,
  isTokenVerified: false,
  accessToken: null,
};

// Create the slice.

const authenticationSlice = createSlice({
  name: 'authentication',
  initialState,
  reducers: {
    setMessage(state, action: PayloadAction<string>) {
      state.message = action.payload;
      state.error = null;
    },

    setError(state, action) {
      state.error = action.payload;
      state.message = null;
    },

    setRegistrationSuccess(state, action: PayloadAction<RegistrationResponse>) {
      state.username = action.payload.account.username;
      state.message = action.payload.message;
      localStorage.setItem('createProfileForAccountId', String(action.payload.account.id));
    },

    setVerification(state, action: PayloadAction<VerificationResponse>) {
      state.email = action.payload.user.email;
      state.username = action.payload.user.username;
      state.message = action.payload.message;
      state.isTokenVerified = true;
      state.error = null;
    },

    setAccessToken(state, action: PayloadAction<string>) {
      state.accessToken = action.payload;
      localStorage.setItem('accessToken', action.payload);
    },

    logoutUser(state) {
      state.email = null;
      state.username = null;
      state.message = null;
      state.error = null;
      state.isTokenVerified = false;
      state.accessToken = null;
      localStorage.removeItem('accessToken');
    },
  },
});

export const { setMessage, setError, setVerification, setAccessToken, logoutUser } =
  authenticationSlice.actions;

// Custom thunk action creators

export function registerNewUser(newUserCredentials: NewUserCredentials) {
  return async function (dispatch: AppDispatch) {
    try {
      const registrationResponse: RegistrationResponse = await registerUser(newUserCredentials);

      // TODO: Show success message in UI.

      dispatch({ type: 'authentication/setRegistrationSuccess', payload: registrationResponse });

      return true;
    } catch (error: unknown) {
      let errorMessage = 'Registration failed!';

      if (error instanceof Error) errorMessage = error.message;

      dispatch({
        type: 'authentication/setError',
        payload: errorMessage,
      });

      return false;
    }
  };
}

export function authenticateUser(credentials: LoginCredentials) {
  return async function (dispatch: AppDispatch) {
    try {
      const { access_token }: AccessToken = await loginUser(credentials);
      dispatch({ type: 'authentication/setAccessToken', payload: access_token });
      dispatch(verifyTokenFromStorage());

      // TODO: Dispatch succes message.
    } catch (error: unknown) {
      let errorMessage = 'Login failed!';

      if (error instanceof Error) errorMessage = error.message;

      // TODO: If login fails, catch the "Unauthorized" error.

      dispatch({
        type: 'authentication/setError',
        payload: errorMessage,
      });
    }
  };
}

export function verifyTokenFromStorage() {
  return async function (dispatch: AppDispatch) {
    const token = localStorage.getItem('accessToken');
    if (!token) return;

    try {
      const verificationResponse: VerificationResponse = await verifyUser({ access_token: token });
      dispatch({ type: 'authentication/setVerification', payload: verificationResponse });
    } catch (error) {
      console.error('Failed to verify user:', error);

      dispatch({ type: 'authentication/logoutUser' });
    }
  };
}

export default authenticationSlice.reducer;
