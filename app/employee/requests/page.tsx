"use client";

import { useState, useEffect } from "react";
import {
  getEmployeeLeaveRequests,
  getEmployeeLeaveBalances,
  createLeaveRequest,
} from "@/app/actions/employee";
import { getLeaveTypes } from "@/app/actions/leave";
import { useSession } from "next-auth/react";
import AddLeaveRequestModal from "@/components/modals/AddLeaveRequestModal";
import { LeaveType, LeaveBalance, LeaveRequest } from "@/types/leave";

export default function Requests() {
  const { data: session } = useSession();
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([]);
  const [balances, setBalances] = useState<LeaveBalance[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (session?.user?.id) {
      loadData();
    }
  }, [session]);

  async function loadData() {
    if (!session?.user?.id) return;
    const [reqData, typeData, balanceData] = await Promise.all([
      getEmployeeLeaveRequests(session.user.id),
      getLeaveTypes(),
      getEmployeeLeaveBalances(session.user.id),
    ]);
    setRequests(reqData as LeaveRequest[]);
    setLeaveTypes(typeData as LeaveType[]);
    setBalances(balanceData as LeaveBalance[]);
  }

  async function handleAddRequest(data: {
    userId: string;
    leaveTypeId: string;
    startDate: string;
    endDate: string;
    days: number;
    reason?: string;
  }) {
    await createLeaveRequest(data);
    await loadData();
  }

  if (!session) return null;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Leave Requests</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Request Leave
        </button>
      </div>

      <div className="space-y-2">
        <h2 className="font-semibold text-lg">My Leave Requests</h2>
        {requests.length === 0 ?
          <p className="text-gray-500 text-center py-8">
            No leave requests yet
          </p>
        : requests.map((r) => (
            <div key={r.id} className="border rounded p-3 flex justify-between">
              <div>
                <p>
                  {r.startDate} - {r.endDate} ({r.days}d)
                </p>
                <p className="text-sm text-gray-600">{r.reason}</p>
              </div>
              <span
                className={`px-3 py-1 rounded h-fit ${
                  r.status === "APPROVED" ? "bg-green-100 text-green-800"
                  : r.status === "REJECTED" ? "bg-red-100 text-red-800"
                  : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {r.status}
              </span>
            </div>
          ))
        }
      </div>

      <AddLeaveRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddRequest}
        leaveTypes={leaveTypes}
        balances={balances}
        userId={session.user.id}
      />
    </div>
  );
}
