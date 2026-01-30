import { getAllLeaveRequests, getAllEmployees } from "../actions/manager";
import LeaveCalendar from "@/components/LeaveCalendar";

export default async function Manager() {
  const requests = await getAllLeaveRequests();
  const employees = await getAllEmployees();
  const pending = requests.filter((r) => r.status === "PENDING").length;
  const approved = requests.filter((r) => r.status === "APPROVED").length;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Manager Dashboard</h1>
      <div className="grid md:grid-cols-4 gap-4">
        <div className="border rounded p-4 bg-white">
          <h3 className="font-semibold text-gray-600">Total Employees</h3>
          <p className="text-2xl font-bold text-gray-800">{employees.length}</p>
        </div>
        <div className="border rounded p-4 bg-white">
          <h3 className="font-semibold text-gray-600">Pending Requests</h3>
          <p className="text-2xl font-bold text-yellow-600">{pending}</p>
        </div>
        <div className="border rounded p-4 bg-white">
          <h3 className="font-semibold text-gray-600">Approved Leaves</h3>
          <p className="text-2xl font-bold text-green-600">{approved}</p>
        </div>
        <div className="border rounded p-4 bg-white">
          <h3 className="font-semibold text-gray-600">Total Requests</h3>
          <p className="text-2xl font-bold text-gray-800">{requests.length}</p>
        </div>
      </div>

      <LeaveCalendar leaveRequests={requests} />
    </div>
  );
}
