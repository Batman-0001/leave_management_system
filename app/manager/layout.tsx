import ManagerSidebar from "@/components/ManagerSidebar";

export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <ManagerSidebar />
      <main>{children}</main>
    </div>
  );
}
