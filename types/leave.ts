export type LeaveRequest = {
  id: string;
  userId: string;
  leaveTypeId: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: Date;
  userName: string | null;
  userEmail: string | null;
  leaveTypeName: string | null;
  departmentId: string | null;
};

export type LeaveType = {
  id: string;
  name: string;
  defaultDays: number;
};

export type LeaveBalance = {
  id: string;
  userId: string;
  leaveTypeId: string;
  total: number;
  used: number;
  year: number;
  leaveTypeName: string | null;
};
