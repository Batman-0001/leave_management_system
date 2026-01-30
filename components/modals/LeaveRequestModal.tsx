"use client";

import { LeaveRequest } from "@/types/leave";

type LeaveRequestModalProps = {
  request: LeaveRequest | null;
  isOpen: boolean;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
};

export default function LeaveRequestModal({
  request,
  isOpen,
  onClose,
  onApprove,
  onReject,
}: LeaveRequestModalProps) {
  if (!isOpen || !request) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold">Leave Request Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div className="border-b pb-4">
            <h3 className="text-lg font-semibold mb-2">Employee Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-medium">{request.userName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium">{request.userEmail}</p>
              </div>
            </div>
          </div>

          <div className="border-b pb-4">
            <h3 className="text-lg font-semibold mb-2">Leave Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Leave Type</p>
                <p className="font-medium">{request.leaveTypeName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-medium">
                  {request.days} day{request.days > 1 ? "s" : ""}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Start Date</p>
                <p className="font-medium">{request.startDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">End Date</p>
                <p className="font-medium">{request.endDate}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-600">Reason</p>
                <p className="font-medium">
                  {request.reason || "No reason provided"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span
                  className={`inline-block px-3 py-1 rounded font-medium ${
                    request.status === "PENDING" ?
                      "bg-yellow-100 text-yellow-800"
                    : request.status === "APPROVED" ?
                      "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                  }`}
                >
                  {request.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Submitted On</p>
                <p className="font-medium">
                  {new Date(request.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {request.status === "PENDING" && (
            <div className="flex gap-3 justify-end pt-4">
              <button
                onClick={() => onReject(request.id)}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Reject
              </button>
              <button
                onClick={() => onApprove(request.id)}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Approve
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
