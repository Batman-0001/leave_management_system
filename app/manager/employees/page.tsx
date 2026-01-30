"use client";

import { useState, useEffect } from "react";
import { getAllEmployees, createEmployee } from "@/app/actions/manager";
import { Employee } from "@/types/employee";
import EmployeeDetailsModal from "@/components/modals/EmployeeDetailsModal";
import AddEmployeeModal from "@/components/modals/AddEmployeeModal";

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    loadEmployees();
  }, []);

  async function loadEmployees() {
    const data = await getAllEmployees();
    setEmployees(data as Employee[]);
  }

  function openEmployeeDetails(employee: Employee) {
    setSelectedEmployee(employee);
    setIsDetailsModalOpen(true);
  }

  function closeDetailsModal() {
    setIsDetailsModalOpen(false);
    setSelectedEmployee(null);
  }

  async function handleAddEmployee(data: {
    email: string;
    username: string;
    password: string;
    departmentId?: string;
  }) {
    await createEmployee(data);
    await loadEmployees();
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Employees</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add Employee
        </button>
      </div>

      <div className="border rounded">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Joined</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((e) => (
              <tr
                key={e.id}
                className="border-t hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => openEmployeeDetails(e)}
              >
                <td className="p-3">{e.username}</td>
                <td className="p-3">{e.email}</td>
                <td className="p-3">
                  {new Date(e.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EmployeeDetailsModal
        employee={selectedEmployee}
        isOpen={isDetailsModalOpen}
        onClose={closeDetailsModal}
      />

      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddEmployee}
      />
    </div>
  );
}
