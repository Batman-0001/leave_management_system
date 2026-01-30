export type Employee = {
  id: string;
  email: string;
  username: string;
  role: "EMPLOYEE" | "MANAGER";
  departmentId: string | null;
  createdAt: Date;
};
