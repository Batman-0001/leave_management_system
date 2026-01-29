import Link from "next/link";

const menuItems = [
  {
    name: "Departments",
    href: "/manager/departments",
    icon: "",
  },
  {
    name: "Employee List",
    href: "/manager/employees",
    icon: "",
  },
  {
    name: "Leave Types",
    href: "/manager/leavetypes",
    icon: "",
  },
  {
    name: "Leave Requests",
    href: "/manager/requests",
    icon: "",
  },
];

export default function ManagerSidebar() {
  return (
    <aside>
      <div>Manager Portal</div>
      <nav>
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
