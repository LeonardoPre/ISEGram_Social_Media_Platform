import {
  Account,
  ProfileRequest,
  Profile,
  ProfileCreationResponse,
  ProfileCreationError,
  ProfileCreationSuccess,
} from '../types/userService';

const API_BASE_URL_ACCOUNTS: string = import.meta.env.VITE_API_BASE_URL_ACCOUNTS;
const API_BASE_URL_PROFILES: string = import.meta.env.VITE_API_BASE_URL_PROFILES;

// Accounts

export async function getAllAccounts(): Promise<Account[]> {
  try {
    const response = await fetch(API_BASE_URL_ACCOUNTS);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Account[] = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}

export async function getAccountById(accountId: number): Promise<Account> {
  try {
    const response = await fetch(`${API_BASE_URL_ACCOUNTS}/${accountId}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Account = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}

export async function getAccountByEmail(accountIdEmail: string): Promise<Account> {
  try {
    const response = await fetch(`${API_BASE_URL_ACCOUNTS}/by-email?email=${accountIdEmail}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Account = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}

export async function updateAccountById(
  updatedAccount: Account,
  accountId: number
): Promise<Account> {
  try {
    const response = await fetch(`${API_BASE_URL_ACCOUNTS}/${accountId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedAccount),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Account = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the PUT request:', error);
    throw error;
  }
}

// Profiles

export async function getAllProfiles(): Promise<Profile[]> {
  try {
    const response = await fetch(API_BASE_URL_PROFILES);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Profile[] = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}

export async function getProfileById(profileId: number): Promise<Profile> {
  try {
    const response = await fetch(`${API_BASE_URL_PROFILES}/${profileId}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Profile = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the GET request:', error);
    throw error;
  }
}

export async function postProfile(newProfile: ProfileRequest): Promise<ProfileCreationResponse> {
  try {
    const response = await fetch(`${API_BASE_URL_PROFILES}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProfile),
    });
    if (!response.ok) {
      const { error } = await response.json();
      const profileCreationResponse: ProfileCreationError = { type: 'error', error };
      return profileCreationResponse;
    }

    const profile: Profile = await response.json();
    const profileCreationResponse: ProfileCreationSuccess = { type: 'success', profile };

    return profileCreationResponse;
  } catch (error) {
    let errorMessage = 'An unknown error occurred';

    if (error instanceof Error && error.name === 'TypeError')
      errorMessage = 'Unable to reach the server.';

    const profileCreationResponse: ProfileCreationError = { type: 'error', error: errorMessage };

    return profileCreationResponse;
  }
}

export async function updateProfileById(
  updatedProfile: Profile,
  profileId: number
): Promise<Profile> {
  try {
    const response = await fetch(`${API_BASE_URL_PROFILES}/${profileId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProfile),
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data: Profile = await response.json();

    return data;
  } catch (error) {
    console.error('Error during the PUT request:', error);
    throw error;
  }
}
