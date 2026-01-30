"use client";

import { useState, useEffect } from "react";
import {
  getAllLeaveRequests,
  updateLeaveRequestStatus,
} from "@/app/actions/manager";
import { LeaveRequest } from "@/types/leave";
import LeaveRequestModal from "@/components/modals/LeaveRequestModal";

export default function Requests() {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadRequests();
  }, []);

  async function loadRequests() {
    const data = await getAllLeaveRequests();
    setRequests(data as LeaveRequest[]);
  }

  async function handleApprove(id: string) {
    await updateLeaveRequestStatus(id, "APPROVED");
    await loadRequests();
    setIsModalOpen(false);
  }

  async function handleReject(id: string) {
    await updateLeaveRequestStatus(id, "REJECTED");
    await loadRequests();
    setIsModalOpen(false);
  }

  function openModal(request: LeaveRequest) {
    setSelectedRequest(request);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setSelectedRequest(null);
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Leave Requests</h1>
      {requests.map((r) => (
        <div
          key={r.id}
          className="border rounded p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => openModal(r)}
        >
          <div>
            <p className="font-semibold">
              {r.startDate} - {r.endDate} ({r.days}d)
            </p>
            <p className="text-sm text-gray-600">
              {r.userName} - {r.leaveTypeName}
            </p>
            <p className="text-sm">{r.reason}</p>
          </div>
          <div className="flex gap-2">
            <span
              className={`px-3 py-1 rounded ${
                r.status === "PENDING" ? "bg-yellow-100 text-yellow-800"
                : r.status === "APPROVED" ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
              }`}
            >
              {r.status}
            </span>
          </div>
        </div>
      ))}

      <LeaveRequestModal
        request={selectedRequest}
        isOpen={isModalOpen}
        onClose={closeModal}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
