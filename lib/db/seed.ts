import { db } from "@/db";
import { users, leaveTypes, leaveBalances } from "@/db/schema";
import bcrypt from "bcrypt";

async function seed() {
  console.log("Seeding database...");

  const managerPassword = await bcrypt.hash("manager123", 10);
  const [manager] = await db
    .insert(users)
    .values({
      email: "manager@example.com",
      password: managerPassword,
      username: "Manager",
      role: "MANAGER",
    })
    .returning();

  console.log("Manager created:", manager.email);

  const employeePassword = await bcrypt.hash("employee123", 10);
  const [employee] = await db
    .insert(users)
    .values({
      email: "employee@example.com",
      password: employeePassword,
      username: "John Doe",
      role: "EMPLOYEE",
    })
    .returning();

  console.log("Employee created:", employee.email);

  const [casual] = await db
    .insert(leaveTypes)
    .values({ name: "Casual Leave", defaultDays: 12 })
    .returning();

  const [sick] = await db
    .insert(leaveTypes)
    .values({ name: "Sick Leave", defaultDays: 10 })
    .returning();

  console.log("Leave types created");

  const year = new Date().getFullYear();
  await db.insert(leaveBalances).values([
    {
      userId: employee.id,
      leaveTypeId: casual.id,
      total: 12,
      used: 0,
      year,
    },
    {
      userId: employee.id,
      leaveTypeId: sick.id,
      total: 10,
      used: 0,
      year,
    },
  ]);

  console.log("Leave balances created");
  console.log("\nLogin credentials:");
  console.log("Manager: manager@example.com / manager123");
  console.log("Employee: employee@example.com / employee123");
}

seed()
  .then(() => {
    console.log("\nSeeding completed!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  });
