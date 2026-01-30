import {
  validateEmail,
  validatePassword,
  validateStringField,
  ValidationResult,
} from "./common";

export interface EmployeeFormData {
  email: string;
  username: string;
  password: string;
}

export function validateUsername(username: string): ValidationResult {
  return validateStringField(username, "Name", { min: 2, max: 50 });
}

export function validateEmployeeEmail(email: string): ValidationResult {
  return validateEmail(email);
}

export function validateEmployeePassword(password: string): ValidationResult {
  return validatePassword(password);
}

export function validateEmployeeForm(data: EmployeeFormData): {
  isValid: boolean;
  errors: {
    email?: string;
    username?: string;
    password?: string;
  };
} {
  const errors: { email?: string; username?: string; password?: string } = {};

  const emailValidation = validateEmployeeEmail(data.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error;
  }

  const usernameValidation = validateUsername(data.username);
  if (!usernameValidation.isValid) {
    errors.username = usernameValidation.error;
  }

  const passwordValidation = validateEmployeePassword(data.password);
  if (!passwordValidation.isValid) {
    errors.password = passwordValidation.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function sanitizeEmployeeData(data: EmployeeFormData): EmployeeFormData {
  return {
    email: data.email.trim(),
    username: data.username.trim(),
    password: data.password,
  };
}
