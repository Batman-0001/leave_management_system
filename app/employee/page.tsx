import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import {
  getEmployeeLeaveBalances,
  getEmployeeLeaveRequests,
} from "../actions/employee";
import { redirect } from "next/navigation";

export default async function Employee() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const balances = await getEmployeeLeaveBalances(session.user.id);
  const requests = await getEmployeeLeaveRequests(session.user.id);
  const pending = requests.filter((r) => r.status === "PENDING").length;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {balances.map((b) => {
          const available = b.total - b.used;
          return (
            <div key={b.id} className="border rounded p-4">
              <h3 className="font-semibold">{b.leaveTypeName}</h3>
              <p className="text-2xl">
                {available}/{b.total}
              </p>
              <p className="text-sm text-gray-600">
                {available} day{available !== 1 ? "s" : ""} available
              </p>
            </div>
          );
        })}
        <div className="border rounded p-4">
          <h3 className="font-semibold">Pending Requests</h3>
          <p className="text-2xl">{pending}</p>
        </div>
      </div>
    </div>
  );
}
