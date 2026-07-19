// src/api/auth.js

const AUTH_URL = 'https://serverless-api-teal.vercel.app/api/auth/signin';

/**
 * Calls the sign-in API with email/password.
 * Always resolves (never throws) — returns the parsed response body,
 * which includes { success, message, data? } so callers can branch on it.
 */
export async function signIn(email, password) {
  try {
    const response = await fetch(AUTH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const body = await response.json();
    return body;
  } catch (err) {
    // Network failure, CORS issue, etc.
    return {
      success: false,
      message: 'Unable to reach the server. Please try again.',
    };
  }
}