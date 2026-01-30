"use server";

import { db } from "@/db";
import { leaveRequests, leaveBalances, users } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { validateLeaveRequestForm } from "@/lib/validations";

export async function createLeaveRequest(data: {
  userId: string;
  leaveTypeId: string;
  startDate: string;
  endDate: string;
  days: number;
  reason?: string;
}) {
  const validation = validateLeaveRequestForm(data);
  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0];
    throw new Error(firstError || "Validation failed");
  }

  const [balance] = await db
    .select()
    .from(leaveBalances)
    .where(
      and(
        eq(leaveBalances.userId, data.userId),
        eq(leaveBalances.leaveTypeId, data.leaveTypeId),
      ),
    );

  if (!balance) {
    throw new Error("Leave balance not found");
  }

  const available = balance.total - balance.used;
  if (available < data.days) {
    throw new Error(
      `Insufficient leave balance. Available: ${available} days, Requested: ${data.days} days`,
    );
  }

  await db.insert(leaveRequests).values(data);
  revalidatePath("/employee/requests");
}

export async function getEmployeeLeaveRequests(userId: string) {
  return await db
    .select()
    .from(leaveRequests)
    .where(eq(leaveRequests.userId, userId))
    .orderBy(desc(leaveRequests.createdAt));
}

export async function getEmployeeLeaveBalances(userId: string) {
  const { leaveTypes } = await import("@/db/schema");
  return await db
    .select({
      id: leaveBalances.id,
      userId: leaveBalances.userId,
      leaveTypeId: leaveBalances.leaveTypeId,
      total: leaveBalances.total,
      used: leaveBalances.used,
      year: leaveBalances.year,
      leaveTypeName: leaveTypes.name,
    })
    .from(leaveBalances)
    .leftJoin(leaveTypes, eq(leaveBalances.leaveTypeId, leaveTypes.id))
    .where(eq(leaveBalances.userId, userId));
}
