// Types for the authentication state slice

import { Account } from './userService';

export type AuthenticatedUser = {
  email: string | null;
  username: string | null;
  message: string | null;
  error: string | null;
  isTokenVerified: boolean;
  accessToken: string | null;
};

export type NewUserCredentials = {
  email: string;
  password: string;
  username: string;
};

export type RegistrationResponse = {
  account: Account;
  message: string;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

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
