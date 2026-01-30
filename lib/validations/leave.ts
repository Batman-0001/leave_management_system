import {
  validateId,
  validateDate,
  validateNumber,
  validateStringField,
  ValidationResult,
} from "./common";

export interface LeaveRequestFormData {
  userId: string;
  leaveTypeId: string;
  startDate: string;
  endDate: string;
  days: number;
  reason?: string;
}

export function validateLeaveDates(
  startDate: string,
  endDate: string,
): ValidationResult {
  const startValidation = validateDate(startDate, "Start date");
  if (!startValidation.isValid) {
    return startValidation;
  }

  const endValidation = validateDate(endDate, "End date");
  if (!endValidation.isValid) {
    return endValidation;
  }

  const startDateObj = new Date(startDate);
  const endDateObj = new Date(endDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (startDateObj < today) {
    return { isValid: false, error: "Start date cannot be in the past" };
  }

  if (endDateObj < startDateObj) {
    return {
      isValid: false,
      error: "End date must be after or equal to start date",
    };
  }

  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);
  if (startDateObj > maxDate || endDateObj > maxDate) {
    return {
      isValid: false,
      error: "Leave dates cannot be more than 1 year in the future",
    };
  }

  return { isValid: true };
}

export function validateLeaveDays(days: number): ValidationResult {
  const validation = validateNumber(days, "Days", {
    min: 1,
    max: 365,
    integer: true,
  });

  if (!validation.isValid) {
    return validation;
  }

  if (days <= 0) {
    return { isValid: false, error: "Number of days must be positive" };
  }

  return { isValid: true };
}

export function validateLeaveReason(
  reason: string | undefined,
): ValidationResult {
  if (!reason) {
    return { isValid: true }; // Reason is optional
  }

  return validateStringField(reason, "Reason", { max: 500, required: false });
}

export function validateLeaveRequestForm(data: LeaveRequestFormData): {
  isValid: boolean;
  errors: {
    userId?: string;
    leaveTypeId?: string;
    dates?: string;
    days?: string;
    reason?: string;
  };
} {
  const errors: {
    userId?: string;
    leaveTypeId?: string;
    dates?: string;
    days?: string;
    reason?: string;
  } = {};

  const userIdValidation = validateId(data.userId, "User ID");
  if (!userIdValidation.isValid) {
    errors.userId = userIdValidation.error;
  }

  const leaveTypeValidation = validateId(data.leaveTypeId, "Leave type ID");
  if (!leaveTypeValidation.isValid) {
    errors.leaveTypeId = leaveTypeValidation.error;
  }

  const datesValidation = validateLeaveDates(data.startDate, data.endDate);
  if (!datesValidation.isValid) {
    errors.dates = datesValidation.error;
  }

  const daysValidation = validateLeaveDays(data.days);
  if (!daysValidation.isValid) {
    errors.days = daysValidation.error;
  }

  const reasonValidation = validateLeaveReason(data.reason);
  if (!reasonValidation.isValid) {
    errors.reason = reasonValidation.error;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateLeaveBalance(
  requestedDays: number,
  availableBalance: number,
): ValidationResult {
  if (availableBalance < requestedDays) {
    return {
      isValid: false,
      error: `Insufficient leave balance. You have ${availableBalance} day${availableBalance !== 1 ? "s" : ""} available but requested ${requestedDays} day${requestedDays !== 1 ? "s" : ""}.`,
    };
  }

  return { isValid: true };
}

export function calculateLeaveDays(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days =
    Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  return days > 0 ? days : 0;
}
