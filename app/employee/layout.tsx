import EmployeeSidebar from "@/components/EmployeeSidebar";

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <EmployeeSidebar />
      <main>{children}</main>
    </div>
  );
}
