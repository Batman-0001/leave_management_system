"use client";

import Link from "next/link";

const menuItems = [
  {
    name: "Dashboard",
    href: "/employee",
    icon: "✅",
  },
  {
    name: "Requests",
    href: "/employee/requests",
    icon: "👤",
  },
];

export default function EmployeeSidebar() {
  return (
    <aside>
      <div>Employee Portal</div>
      <nav>
        {menuItems.map((item) => {
          return (
            <Link key={item.href} href={item.href}>
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
