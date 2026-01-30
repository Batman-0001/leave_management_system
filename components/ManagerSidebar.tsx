"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { Users, ClipboardList, FileCheck, LogOut } from "lucide-react";

const menuItems = [
  {
    name: "Employee List",
    href: "/manager/employees",
    icon: Users,
  },
  {
    name: "Leave Types",
    href: "/manager/leavetypes",
    icon: ClipboardList,
  },
  {
    name: "Leave Requests",
    href: "/manager/requests",
    icon: FileCheck,
  },
];

export default function ManagerSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-black text-white min-h-screen p-6 border-r border-gray-800 flex flex-col">
      <Link
        href="/manager"
        className="text-2xl font-bold mb-8 pb-4 border-b border-gray-800 hover:text-blue-400 transition-colors cursor-pointer"
      >
        Manager Portal
      </Link>
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ?
                  "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-900 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-6 border-t border-gray-800">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-gray-300 hover:bg-red-600 hover:text-white w-full"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
