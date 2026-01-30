"use client";

import { useState } from "react";
import { useEmployeeFormValidation } from "@/lib/hooks/useValidation";

type AddEmployeeModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: {
    email: string;
    username: string;
    password: string;
  }) => Promise<void>;
};

export default function AddEmployeeModal({
  isOpen,
  onClose,
  onAdd,
}: AddEmployeeModalProps) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    emailError,
    usernameError,
    passwordError,
    handleEmailValidation,
    handleUsernameValidation,
    handlePasswordValidation,
    validateAll,
    clearErrors,
  } = useEmployeeFormValidation();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!validateAll(email, username, password)) {
      return;
    }

    setLoading(true);

    try {
      await onAdd({
        email: email.trim(),
        username: username.trim(),
        password,
      });

      setEmail("");
      setUsername("");
      setPassword("");
      clearErrors();
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to add employee");
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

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
          <h2 className="text-2xl font-bold">Add New Employee</h2>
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
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (usernameError) handleUsernameValidation(e.target.value);
              }}
              onBlur={(e) => handleUsernameValidation(e.target.value)}
              required
              className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 ${
                usernameError ?
                  "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-600"
              }`}
              placeholder="Enter employee name"
            />
            {usernameError && (
              <p className="text-red-500 text-sm mt-1">{usernameError}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) handleEmailValidation(e.target.value);
              }}
              onBlur={(e) => handleEmailValidation(e.target.value)}
              required
              className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 ${
                emailError ?
                  "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-600"
              }`}
              placeholder="Enter email address"
            />
            {emailError && (
              <p className="text-red-500 text-sm mt-1">{emailError}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) handlePasswordValidation(e.target.value);
              }}
              onBlur={(e) => handlePasswordValidation(e.target.value)}
              required
              minLength={6}
              className={`w-full p-2 border rounded-lg focus:outline-none focus:ring-2 ${
                passwordError ?
                  "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-600"
              }`}
              placeholder="Enter password (min 6 characters)"
            />
            {passwordError && (
              <p className="text-red-500 text-sm mt-1">{passwordError}</p>
            )}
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
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            >
              {loading ? "Adding..." : "Add Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
