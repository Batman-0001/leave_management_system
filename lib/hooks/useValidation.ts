import { useState, useCallback } from "react";
import {
  validateEmployeeEmail,
  validateUsername,
  validateEmployeePassword,
  validateLeaveDates,
  validateLeaveReason,
  ValidationResult,
} from "@/lib/validations";

export function useEmployeeFormValidation() {
  const [emailError, setEmailError] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleEmailValidation = useCallback((email: string): boolean => {
    const result = validateEmployeeEmail(email);
    setEmailError(result.error || "");
    return result.isValid;
  }, []);

  const handleUsernameValidation = useCallback((username: string): boolean => {
    const result = validateUsername(username);
    setUsernameError(result.error || "");
    return result.isValid;
  }, []);

  const handlePasswordValidation = useCallback((password: string): boolean => {
    const result = validateEmployeePassword(password);
    setPasswordError(result.error || "");
    return result.isValid;
  }, []);

  const validateAll = useCallback(
    (email: string, username: string, password: string): boolean => {
      const isEmailValid = handleEmailValidation(email);
      const isUsernameValid = handleUsernameValidation(username);
      const isPasswordValid = handlePasswordValidation(password);
      return isEmailValid && isUsernameValid && isPasswordValid;
    },
    [handleEmailValidation, handleUsernameValidation, handlePasswordValidation],
  );

  const clearErrors = useCallback(() => {
    setEmailError("");
    setUsernameError("");
    setPasswordError("");
  }, []);

  return {
    emailError,
    usernameError,
    passwordError,
    handleEmailValidation,
    handleUsernameValidation,
    handlePasswordValidation,
    validateAll,
    clearErrors,
  };
}

export function useLeaveRequestFormValidation() {
  const [dateError, setDateError] = useState("");
  const [reasonError, setReasonError] = useState("");

  const handleDateValidation = useCallback(
    (start: string, end: string): boolean => {
      const result = validateLeaveDates(start, end);
      setDateError(result.error || "");
      return result.isValid;
    },
    [],
  );

  const handleReasonValidation = useCallback((reasonText: string): boolean => {
    const result = validateLeaveReason(reasonText);
    setReasonError(result.error || "");
    return result.isValid;
  }, []);

  const validateAll = useCallback(
    (startDate: string, endDate: string, reason: string): boolean => {
      const isDatesValid = handleDateValidation(startDate, endDate);
      const isReasonValid = handleReasonValidation(reason);
      return isDatesValid && isReasonValid;
    },
    [handleDateValidation, handleReasonValidation],
  );

  const clearErrors = useCallback(() => {
    setDateError("");
    setReasonError("");
  }, []);

  return {
    dateError,
    reasonError,
    handleDateValidation,
    handleReasonValidation,
    validateAll,
    clearErrors,
  };
}

export function useValidation<T>(validator: (value: T) => ValidationResult): {
  error: string;
  validate: (value: T) => boolean;
  clearError: () => void;
} {
  const [error, setError] = useState("");

  const validate = useCallback(
    (value: T): boolean => {
      const result = validator(value);
      setError(result.error || "");
      return result.isValid;
    },
    [validator],
  );

  const clearError = useCallback(() => {
    setError("");
  }, []);

  return { error, validate, clearError };
}
