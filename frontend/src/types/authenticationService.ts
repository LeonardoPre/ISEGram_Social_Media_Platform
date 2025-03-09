import { Account } from './userService';

export type AuthenticatedUser = {
  email: string | null;
  username: string | null;
  message: string | null;
  error: string | null;
  isTokenVerified: boolean;
  accessToken: string | null;
};

// Login types

export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginSuccess = {
  type: 'success';
  accessToken: string;
};

export type LoginError = {
  type: 'error';
  error: string;
};

export type LoginResponse = LoginSuccess | LoginError;

// Registration types

export type RegistrationCredentials = {
  email: string;
  password: string;
  username: string;
};

export type RegistrationSuccess = {
  type: 'success';
  account: Account;
  message: string;
};

export type RegistrationError = { type: 'error'; error: string };

export type RegistrationResponse = RegistrationSuccess | RegistrationError;

// Verification types

export type AccessToken = {
  access_token: string;
};

export type VerificationResponse = {
  message: string;
  user: {
    email: string;
    username: string;
  };
};
