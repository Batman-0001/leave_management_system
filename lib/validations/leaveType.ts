import {
  validateId,
  validateStringField,
  validateNumber,
  ValidationResult,
} from "./common";

export interface LeaveTypeFormData {
  name: string;
  defaultDays: number;
}

export function validateLeaveTypeName(name: string): ValidationResult {
  return validateStringField(name, "Leave type name", { min: 2, max: 50 });
}

export function validateLeaveTypeDefaultDays(
  defaultDays: number,
): ValidationResult {
  return validateNumber(defaultDays, "Default days", {
    min: 0,
    max: 365,
    integer: true,
  });
}

export function validateLeaveTypeForm(data: LeaveTypeFormData): {
  isValid: boolean;
  errors: {
    name?: string;
    defaultDays?: string;
  };
} {
  const errors: { name?: string; defaultDays?: string } = {};

  const nameValidation = validateLeaveTypeName(data.name);
  if (!nameValidation.isValid) {
    errors.name = nameValidation.error;
  }

  const daysValidation = validateLeaveTypeDefaultDays(data.defaultDays);
  if (!daysValidation.isValid) {
    errors.defaultDays = daysValidation.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateLeaveTypeId(id: string): ValidationResult {
  return validateId(id, "Leave type ID");
}

export function sanitizeLeaveTypeData(
  data: LeaveTypeFormData,
): LeaveTypeFormData {
  return {
    name: data.name.trim(),
    defaultDays: data.defaultDays,
  };
}
