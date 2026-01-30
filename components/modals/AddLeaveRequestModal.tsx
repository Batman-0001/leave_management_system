"use client";

import { useState } from "react";
import { LeaveType, LeaveBalance } from "@/types/leave";
import { calculateLeaveDays, validateLeaveDays } from "@/lib/validations";
import { useLeaveRequestFormValidation } from "@/lib/hooks/useValidation";

type AddLeaveRequestModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: {
    userId: string;
    leaveTypeId: string;
    startDate: string;
    endDate: string;
    days: number;
    reason?: string;
  }) => Promise<void>;
  leaveTypes: LeaveType[];
  balances: LeaveBalance[];
  userId: string;
};

export default function AddLeaveRequestModal({
  isOpen,
  onClose,
  onAdd,
  leaveTypes,
  balances,
  userId,
}: AddLeaveRequestModalProps) {
  const [selectedType, setSelectedType] = useState(
    leaveTypes.length > 0 ? leaveTypes[0].id : "",
  );
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    dateError,
    reasonError,
    handleDateValidation,
    handleReasonValidation,
    validateAll,
    clearErrors,
  } = useLeaveRequestFormValidation();

  function calculateDays() {
    if (!startDate || !endDate) return 0;
    return calculateLeaveDays(startDate, endDate);
  }

  function getAvailableBalance(leaveTypeId: string) {
    const balance = balances.find((b) => b.leaveTypeId === leaveTypeId);
    if (!balance) return 0;
    return balance.total - balance.used;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!validateAll(startDate, endDate, reason)) {
      return;
    }

    if (!selectedType) {
      setError("Please select a leave type");
      return;
    }

    setLoading(true);

    const days = calculateDays();
    const daysValidation = validateLeaveDays(days);
    if (!daysValidation.isValid) {
      setError(daysValidation.error || "Invalid number of days");
      setLoading(false);
      return;
    }

    const available = getAvailableBalance(selectedType);
    if (available < days) {
      setError(
        `Insufficient leave balance. You have ${available} day${available !== 1 ? "s" : ""} available but requested ${days} day${days !== 1 ? "s" : ""}.`,
      );
      setLoading(false);
      return;
    }

    try {
      await onAdd({
        userId,
        leaveTypeId: selectedType,
        startDate,
        endDate,
        days,
        reason: reason || undefined,
      });

      setStartDate("");
      setEndDate("");
      setReason("");
      setSelectedType(leaveTypes.length > 0 ? leaveTypes[0].id : "");
      setError("");
      clearErrors();
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to create leave request");
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  const requestedDays = calculateDays();
  const availableBalance = selectedType ? getAvailableBalance(selectedType) : 0;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold">Request New Leave</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Leave Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              required
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {leaveTypes.map((t) => {
                const available = getAvailableBalance(t.id);
                return (
                  <option key={t.id} value={t.id} disabled={available <= 0}>
                    {t.name} ({available} day{available !== 1 ? "s" : ""}{" "}
                    available)
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <input
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                if (dateError && endDate)
                  handleDateValidation(e.target.value, endDate);
              }}
              onBlur={(e) => {
                if (endDate) handleDateValidation(e.target.value, endDate);
              }}
              type="date"
              required
              min={new Date().toISOString().split("T")[0]}
              className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 ${
                dateError ?
                  "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-600"
              }`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">End Date</label>
            <input
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                if (dateError && startDate)
                  handleDateValidation(startDate, e.target.value);
              }}
              onBlur={(e) => {
                if (startDate) handleDateValidation(startDate, e.target.value);
              }}
              type="date"
              required
              min={startDate || new Date().toISOString().split("T")[0]}
              className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 ${
                dateError ?
                  "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-600"
              }`}
            />
            {dateError && (
              <p className="text-red-500 text-sm mt-1">{dateError}</p>
            )}
          </div>

          {requestedDays > 0 && (
            <div className="bg-blue-50 p-3 rounded">
              <p className="text-sm">
                <span className="font-medium">Requested:</span> {requestedDays}{" "}
                day
                {requestedDays !== 1 ? "s" : ""}
              </p>
              <p className="text-sm">
                <span className="font-medium">Available:</span>{" "}
                {availableBalance} day{availableBalance !== 1 ? "s" : ""}
              </p>
              {requestedDays > availableBalance && (
                <p className="text-red-600 text-sm mt-1">
                  ⚠ Insufficient balance
                </p>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">
              Reason (Optional)
            </label>
            <textarea
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                if (reasonError) handleReasonValidation(e.target.value);
              }}
              onBlur={(e) => handleReasonValidation(e.target.value)}
              placeholder="Enter reason for leave"
              maxLength={500}
              className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 ${
                reasonError ?
                  "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-600"
              }`}
              rows={3}
            />
            {reasonError && (
              <p className="text-red-500 text-sm mt-1">{reasonError}</p>
            )}
            <p className="text-gray-500 text-xs mt-1">
              {reason.length}/500 characters
            </p>
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                loading ||
                requestedDays <= 0 ||
                requestedDays > availableBalance ||
                availableBalance <= 0
              }
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
