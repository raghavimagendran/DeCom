const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

export const inputClassName =
  'mb-1 block w-full rounded-md border border-gray-300 px-4 py-2 focus:border-emerald-400 focus:outline-none aria-[invalid=true]:border-red-500';

export const labelClassName = 'mb-2 block text-left font-bold text-gray-700';
export const errorClassName = 'mb-1 min-h-5 text-left text-sm text-red-600';

export const validateName = (value: string) => (value.trim() ? undefined : 'Name is required');

export const validateEmail = (value: string) => {
  if (!value) return 'Email is required';
  if (!EMAIL_PATTERN.test(value)) return 'Enter a valid email address';
  return undefined;
};

export const validateLoginPassword = (value: string) =>
  value ? undefined : 'Password is required';

export const validateSignupPassword = (value: string) => {
  if (!value) return 'Password is required';
  if (value.length < MIN_PASSWORD_LENGTH) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  return undefined;
};

export const validateConfirmPassword = (value: string, password: string) => {
  if (!value) return 'Please confirm your password';
  if (value !== password) return 'Passwords do not match';
  return undefined;
};

export const getAuthErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong. Please try again.';
