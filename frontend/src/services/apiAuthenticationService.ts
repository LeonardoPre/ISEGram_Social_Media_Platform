import {
  NewUserCredentials,
  RegistrationResponse,
  LoginCredentials,
  VerificationResponse,
  AccessToken,
} from '../types/authenticationService';

const API_BASE_URL_AUTH = 'http://localhost:5001/user';

export async function registerUser(credentials: NewUserCredentials): Promise<RegistrationResponse> {
  try {
    const response = await fetch(`${API_BASE_URL_AUTH}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: RegistrationResponse = await response.json();

    return data;
  } catch (error) {
    // TODO: Return error response

    console.error('Error during the POST request:', error);
    throw error;
  }
}

// TODO: Add error when user doesn't exist.

export async function loginUser(credentials: LoginCredentials): Promise<AccessToken> {
  try {
    const response = await fetch(`${API_BASE_URL_AUTH}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const accessToken: AccessToken = await response.json();
    console.log(accessToken);

    return accessToken;
  } catch (error) {
    console.error('Error during the POST request:', error);
    throw error;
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
