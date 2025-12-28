
'use client';

// This is a simple beta access control mechanism.
// In a real production app, this should be handled by a secure backend service.

const BETA_ACCESS_KEY = 'beta-access-granted';
const VALID_CODES = ['DREAMER01', 'VALIDATE02', 'EARLYBIRD03'];

/**
 * Checks if the user has already been granted beta access.
 * @returns boolean - True if access is granted, false otherwise.
 */
export const hasBetaAccess = (): boolean => {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return localStorage.getItem(BETA_ACCESS_KEY) === 'true';
  } catch (error) {
    console.error("Could not check beta access:", error);
    return false;
  }
};

/**
 * Validates an access code.
 * @param code The code entered by the user.
 * @returns boolean - True if the code is valid, false otherwise.
 */
export const validateBetaCode = (code: string): boolean => {
  return VALID_CODES.includes(code.trim().toUpperCase());
};

/**
 * Grants beta access to the user by setting a flag in localStorage.
 */
export const grantBetaAccess = (): void => {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    localStorage.setItem(BETA_ACCESS_KEY, 'true');
    // Dispatch a storage event to notify other parts of the app if needed
    window.dispatchEvent(new Event('storage'));
  } catch (error) {
    console.error("Could not grant beta access:", error);
    throw new Error("No se pudo guardar el acceso.");
  }
};
