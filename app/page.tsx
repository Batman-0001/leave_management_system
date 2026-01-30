import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    if (session.user.role === "MANAGER") {
      redirect("/manager");
    } else {
      redirect("/employee");
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <div className="max-w-md w-full space-y-8 px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-black mb-2">LeaveMan</h1>
          <p className="text-gray-600">The Exquisite Leave Management System</p>
        </div>
        <div className="flex flex-col gap-4">
          <Link
            href="/login"
            className="w-full bg-black text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors text-center"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
