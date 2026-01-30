"use server";

import { db } from "@/db";
import { leaveRequests, users, leaveTypes, leaveBalances } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import {
  validateId,
  validateLeaveRequestStatus,
  validateStatusUpdateEligibility,
  validateLeaveTypeForm,
  sanitizeLeaveTypeData,
  validateEmployeeForm,
  sanitizeEmployeeData,
  validateLeaveTypeId,
} from "@/lib/validations";

export async function getAllLeaveRequests() {
  return await db
    .select({
      id: leaveRequests.id,
      userId: leaveRequests.userId,
      leaveTypeId: leaveRequests.leaveTypeId,
      startDate: leaveRequests.startDate,
      endDate: leaveRequests.endDate,
      days: leaveRequests.days,
      reason: leaveRequests.reason,
      status: leaveRequests.status,
      createdAt: leaveRequests.createdAt,
      userName: users.username,
      userEmail: users.email,
      leaveTypeName: leaveTypes.name,
      departmentId: users.departmentId,
    })
    .from(leaveRequests)
    .leftJoin(users, eq(leaveRequests.userId, users.id))
    .leftJoin(leaveTypes, eq(leaveRequests.leaveTypeId, leaveTypes.id))
    .orderBy(desc(leaveRequests.createdAt));
}

export async function updateLeaveRequestStatus(
  id: string,
  status: "APPROVED" | "REJECTED",
) {
  const idValidation = validateId(id, "Request ID");
  if (!idValidation.isValid) {
    throw new Error(idValidation.error);
  }

  const statusValidation = validateLeaveRequestStatus(status);
  if (!statusValidation.isValid) {
    throw new Error(statusValidation.error);
  }

  const [request] = await db
    .select()
    .from(leaveRequests)
    .where(eq(leaveRequests.id, id));

  if (!request) {
    throw new Error("Leave request not found");
  }

  const eligibilityValidation = validateStatusUpdateEligibility(
    request.status as any,
  );
  if (!eligibilityValidation.isValid) {
    throw new Error(eligibilityValidation.error);
  }

  if (status === "APPROVED") {
    const [balance] = await db
      .select()
      .from(leaveBalances)
      .where(
        and(
          eq(leaveBalances.userId, request.userId),
          eq(leaveBalances.leaveTypeId, request.leaveTypeId),
        ),
      );

    if (balance) {
      await db
        .update(leaveBalances)
        .set({ used: balance.used + request.days })
        .where(eq(leaveBalances.id, balance.id));
    }
  }

  await db
    .update(leaveRequests)
    .set({ status })
    .where(eq(leaveRequests.id, id));
  revalidatePath("/manager/requests");
}

export async function getAllEmployees() {
  return await db.select().from(users).where(eq(users.role, "EMPLOYEE"));
}

export async function getAllLeaveTypes() {
  return await db.select().from(leaveTypes);
}

export async function createLeaveType(name: string, defaultDays: number) {
  const validation = validateLeaveTypeForm({ name, defaultDays });
  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0];
    throw new Error(firstError || "Validation failed");
  }

  const sanitized = sanitizeLeaveTypeData({ name, defaultDays });

  const [leaveType] = await db.insert(leaveTypes).values(sanitized).returning();

  const employees = await db
    .select()
    .from(users)
    .where(eq(users.role, "EMPLOYEE"));
  const year = new Date().getFullYear();

  for (const emp of employees) {
    await db.insert(leaveBalances).values({
      userId: emp.id,
      leaveTypeId: leaveType.id,
      total: defaultDays,
      used: 0,
      year,
    });
  }

  revalidatePath("/manager/leavetypes");
}

export async function deleteLeaveType(id: string) {
  const validation = validateLeaveTypeId(id);
  if (!validation.isValid) {
    throw new Error(validation.error);
  }

  const [existingLeaveType] = await db
    .select()
    .from(leaveTypes)
    .where(eq(leaveTypes.id, id));

  if (!existingLeaveType) {
    throw new Error("Leave type not found");
  }

  await db.delete(leaveTypes).where(eq(leaveTypes.id, id));
  revalidatePath("/manager/leavetypes");
}

export async function createEmployee(data: {
  email: string;
  username: string;
  password: string;
}) {
  const validation = validateEmployeeForm(data);
  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0];
    throw new Error(firstError || "Validation failed");
  }

  const sanitized = sanitizeEmployeeData(data);

  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.email, sanitized.email));

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const bcrypt = await import("bcrypt");
  const hashedPassword = await bcrypt.hash(sanitized.password, 10);

  const [employee] = await db
    .insert(users)
    .values({
      email: sanitized.email,
      username: sanitized.username,
      password: hashedPassword,
      role: "EMPLOYEE",
      departmentId: null,
    })
    .returning();

  const allLeaveTypes = await db.select().from(leaveTypes);
  const year = new Date().getFullYear();

  for (const leaveType of allLeaveTypes) {
    await db.insert(leaveBalances).values({
      userId: employee.id,
      leaveTypeId: leaveType.id,
      total: leaveType.defaultDays,
      used: 0,
      year,
    });
  }

  revalidatePath("/manager/employees");
  return employee;
}

export async function getEmployeeDetails(id: string) {
  const validation = validateId(id, "Employee ID");
  if (!validation.isValid) {
    throw new Error(validation.error);
  }

  const [employee] = await db
    .select()
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  if (!employee) {
    throw new Error("Employee not found");
  }

  return employee;
}
