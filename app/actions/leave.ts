"use server";

import { db } from "@/db";
import { leaveTypes } from "@/db/schema";

export async function getLeaveTypes() {
  return await db.select().from(leaveTypes);
}
