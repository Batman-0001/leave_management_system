import { ValidationResult } from "./common";

export type LeaveRequestStatus = "PENDING" | "APPROVED" | "REJECTED";

export function validateLeaveRequestStatus(status: string): ValidationResult {
  const validStatuses: LeaveRequestStatus[] = [
    "PENDING",
    "APPROVED",
    "REJECTED",
  ];

  if (!validStatuses.includes(status as LeaveRequestStatus)) {
    return {
      isValid: false,
      error: "Invalid status. Must be APPROVED or REJECTED",
    };
  }

  return { isValid: true };
}

export function validateStatusUpdateEligibility(
  currentStatus: LeaveRequestStatus,
): ValidationResult {
  if (currentStatus !== "PENDING") {
    return {
      isValid: false,
      error: "Can only update pending leave requests",
    };
  }

  return { isValid: true };
}
