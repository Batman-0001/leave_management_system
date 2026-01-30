export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export function validateEmail(email: string): ValidationResult {
  if (!email?.trim()) {
    return { isValid: false, error: "Email is required" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { isValid: false, error: "Please enter a valid email address" };
  }

  return { isValid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (!password) {
    return { isValid: false, error: "Password is required" };
  }

  if (password.length < 6) {
    return {
      isValid: false,
      error: "Password must be at least 6 characters long",
    };
  }

  if (password.length > 100) {
    return { isValid: false, error: "Password must not exceed 100 characters" };
  }

  if (!/[A-Za-z]/.test(password)) {
    return {
      isValid: false,
      error: "Password must contain at least one letter",
    };
  }

  if (!/[0-9]/.test(password)) {
    return {
      isValid: false,
      error: "Password must contain at least one number",
    };
  }

  return { isValid: true };
}

export function validateStringField(
  value: string,
  fieldName: string,
  options: { min?: number; max?: number; required?: boolean } = {},
): ValidationResult {
  const { min = 0, max = Infinity, required = true } = options;

  if (required && !value?.trim()) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  if (!required && !value) {
    return { isValid: true };
  }

  const trimmedValue = value.trim();

  if (trimmedValue.length < min) {
    return {
      isValid: false,
      error: `${fieldName} must be at least ${min} characters long`,
    };
  }

  if (trimmedValue.length > max) {
    return {
      isValid: false,
      error: `${fieldName} must not exceed ${max} characters`,
    };
  }

  return { isValid: true };
}

export function validateNumber(
  value: number,
  fieldName: string,
  options: { min?: number; max?: number; integer?: boolean } = {},
): ValidationResult {
  const { min = -Infinity, max = Infinity, integer = false } = options;

  if (typeof value !== "number" || isNaN(value)) {
    return { isValid: false, error: `${fieldName} must be a valid number` };
  }

  if (value < min) {
    return { isValid: false, error: `${fieldName} must be at least ${min}` };
  }

  if (value > max) {
    return { isValid: false, error: `${fieldName} cannot exceed ${max}` };
  }

  if (integer && !Number.isInteger(value)) {
    return { isValid: false, error: `${fieldName} must be a whole number` };
  }

  return { isValid: true };
}

export function validateDate(
  dateString: string,
  fieldName: string,
): ValidationResult {
  if (!dateString?.trim()) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return { isValid: false, error: `${fieldName} must be a valid date` };
  }

  return { isValid: true };
}

export function validateId(
  id: string,
  fieldName: string = "ID",
): ValidationResult {
  if (!id?.trim()) {
    return { isValid: false, error: `${fieldName} is required` };
  }

  return { isValid: true };
}
