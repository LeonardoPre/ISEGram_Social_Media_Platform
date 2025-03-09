import {
  RegistrationCredentials,
  RegistrationResponse,
  LoginCredentials,
  VerificationResponse,
  AccessToken,
  LoginResponse,
  RegistrationSuccess,
  RegistrationError,
  LoginError,
  LoginSuccess,
} from '../types/authenticationService';

const API_BASE_URL_AUTH: string = import.meta.env.VITE_API_BASE_URL_AUTH;

export async function registerUser(
  credentials: RegistrationCredentials
): Promise<RegistrationResponse> {
  try {
    const response = await fetch(`${API_BASE_URL_AUTH}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const { error } = await response.json();
      const registrationResponse: RegistrationError = { type: 'error', error };
      return registrationResponse;
    }

    const { account, message } = await response.json();
    const registrationResponse: RegistrationSuccess = { type: 'success', account, message };

    return registrationResponse;
  } catch (error) {
    let errorMessage = 'An unknown error occurred';

    if (error instanceof Error && error.name === 'TypeError')
      errorMessage = 'Unable to reach the server.';

    const loginResponse: RegistrationError = { type: 'error', error: errorMessage };

    return loginResponse;
  }
}

export async function loginUser(credentials: LoginCredentials): Promise<LoginResponse> {
  try {
    const response = await fetch(`${API_BASE_URL_AUTH}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const { error } = await response.json();
      const loginResponse: LoginError = { type: 'error', error };
      return loginResponse;
    }

    const { access_token: accessToken } = await response.json();
    const loginResponse: LoginSuccess = { type: 'success', accessToken };

    return loginResponse;
  } catch (error) {
    let errorMessage = 'An unknown error occurred';

    if (error instanceof Error && error.name === 'TypeError')
      errorMessage = 'Unable to reach the server.';

    const loginResponse: LoginError = { type: 'error', error: errorMessage };

    return loginResponse;
  }
}

export async function verifyUser(accessToken: AccessToken): Promise<VerificationResponse> {
  try {
    const response = await fetch(`${API_BASE_URL_AUTH}/verify`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken.access_token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const verificationResponse: VerificationResponse = await response.json();

    return verificationResponse;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}
