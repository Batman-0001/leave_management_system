"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface LeaveEvent {
  id: string;
  userName: string;
  startDate: string;
  endDate: string;
  leaveTypeName: string;
  status: string;
}

interface LeaveCalendarProps {
  leaveRequests: LeaveEvent[];
}

export default function LeaveCalendar({ leaveRequests }: LeaveCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Filter approved leave requests
  const approvedLeaves = leaveRequests.filter(
    (leave) => leave.status === "APPROVED",
  );

  // Check if a date has any leave
  const getLeavesForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return approvedLeaves.filter((leave) => {
      return dateStr >= leave.startDate && dateStr <= leave.endDate;
    });
  };

  // Generate calendar days
  const calendarDays = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const today = new Date();
  const isToday = (day: number | null) => {
    if (!day) return false;
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  return (
    <div className="border rounded-lg p-4 bg-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Leave Calendar</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={goToToday}
            className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
          >
            Today
          </button>
          <button
            onClick={goToPreviousMonth}
            className="p-1 border rounded hover:bg-gray-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-semibold min-w-50 text-center">
            {monthNames[month]} {year}
          </span>
          <button
            onClick={goToNextMonth}
            className="p-1 border rounded hover:bg-gray-100"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div
            key={day}
            className="text-center font-semibold text-sm py-2 text-gray-700"
          >
            {day}
          </div>
        ))}

        {calendarDays.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const leavesOnThisDay = getLeavesForDate(day);
          const hasLeaves = leavesOnThisDay.length > 0;

          return (
            <div
              key={day}
              className={`aspect-square border rounded p-1 text-sm relative group ${
                isToday(day) ? "bg-blue-100 border-blue-500 font-bold"
                : hasLeaves ? "bg-orange-50 border-orange-300"
                : "hover:bg-gray-50"
              }`}
            >
              <div className="text-right">{day}</div>
              {hasLeaves && (
                <>
                  <div className="mt-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mx-auto"></div>
                  </div>
                  {/* Tooltip on hover */}
                  <div className="absolute z-10 hidden group-hover:block bg-gray-900 text-white text-xs rounded p-2 bottom-full left-1/2 transform -translate-x-1/2 mb-1 w-48 shadow-lg">
                    <div className="font-semibold mb-1">
                      {leavesOnThisDay.length} employee
                      {leavesOnThisDay.length > 1 ? "s" : ""} on leave
                    </div>
                    {leavesOnThisDay.slice(0, 3).map((leave) => (
                      <div
                        key={leave.id}
                        className="text-xs py-1 border-t border-gray-700"
                      >
                        <div className="font-medium">{leave.userName}</div>
                        <div className="text-gray-300">
                          {leave.leaveTypeName}
                        </div>
                      </div>
                    ))}
                    {leavesOnThisDay.length > 3 && (
                      <div className="text-xs text-gray-400 mt-1">
                        +{leavesOnThisDay.length - 3} more
                      </div>
                    )}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-100 border border-blue-500 rounded"></div>
          <span>Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-50 border border-orange-300 rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
          </div>
          <span>Employee(s) on leave</span>
        </div>
      </div>
    </div>
  );
}
