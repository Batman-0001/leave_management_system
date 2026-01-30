import ManagerSidebar from "@/components/ManagerSidebar";

export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white">
      <ManagerSidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
