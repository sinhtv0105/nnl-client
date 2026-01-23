"use client";

import { useState } from "react";

export default function AdminDashboard() {
  const [viewStartDate, setViewStartDate] = useState("2026-01");
  const [viewEndDate, setViewEndDate] = useState("2026-12");
  const [userStartDate, setUserStartDate] = useState("2026-01");
  const [userEndDate, setUserEndDate] = useState("2026-12");
  const [hoveredOrderIndex, setHoveredOrderIndex] = useState<number | null>(null);
  const [hoveredUserIndex, setHoveredUserIndex] = useState<number | null>(null);

  // Mock data
  const stats = [
    { label: "Tổng số người dùng", value: "12" },
    { label: "Tổng số đơn hàng", value: "23" },
    { label: "Tổng số liên hệ", value: "15" },
  ];

  // Mock chart data - simplified version
  const months = ["1/2026", "2/2026", "3/2026", "4/2026", "5/2026", "6/2026", "7/2026", "8/2026", "9/2026", "10/2026", "11/2026", "12/2026"];
  const ordersData = [320, 285, 350, 410, 380, 295, 450, 420, 390, 365, 340, 375];
  const usersData = [45, 52, 38, 61, 55, 48, 67, 59, 64, 51, 58, 63];

  return (
    <div className="space-y-6">
      {/* Title */}
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Tổng quan</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
          >
            <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Orders Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Số lượng đơn hàng từ {viewStartDate} - {viewEndDate}
          </h3>
          <div className="flex items-center gap-2">
            <input
              type="month"
              value={viewStartDate}
              onChange={(e) => setViewStartDate(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <span className="text-gray-500">-</span>
            <input
              type="month"
              value={viewEndDate}
              onChange={(e) => setViewEndDate(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Simple Chart Representation */}
        <div className="relative h-64 mt-6">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2 w-12">
            <span>500</span>
            <span>400</span>
            <span>300</span>
            <span>200</span>
            <span>100</span>
            <span>0</span>
          </div>

          {/* Chart bars container */}
          <div className="ml-12 pr-4 h-full flex items-end justify-between gap-1">
            {ordersData.map((value, index) => {
              const maxValue = Math.max(...ordersData);
              const height = (value / maxValue) * 100;
              const isHovered = hoveredOrderIndex === index;
              return (
                <div 
                  key={index} 
                  className="flex-1 flex flex-col items-center justify-end h-full relative group"
                  onMouseEnter={() => setHoveredOrderIndex(index)}
                  onMouseLeave={() => setHoveredOrderIndex(null)}
                >
                  {/* Tooltip */}
                  {isHovered && (
                    <div className="absolute bottom-full mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded shadow-lg z-10 whitespace-nowrap">
                      {months[index]}: {value} đơn hàng
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
                    </div>
                  )}
                  <div
                    className={`w-full rounded-t transition-all cursor-pointer ${isHovered ? 'bg-blue-700' : 'bg-blue-600'}`}
                    style={{
                      height: `${height}%`,
                      minHeight: value > 0 ? "8px" : "0",
                    }}
                  />
                  <span className="text-xs text-gray-500 mt-1 transform -rotate-45 origin-left whitespace-nowrap">
                    {months[index].split("/")[0]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="absolute bottom-0 left-12 right-0 flex gap-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-blue-600"></div>
              <span className="text-xs text-gray-600">Tổng số đơn hàng</span>
            </div>
          </div>
        </div>
      </div>

      {/* New Registered Users Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Người dùng đăng ký mới từ {userStartDate} - {userEndDate}
          </h3>
          <div className="flex items-center gap-2">
            <input
              type="month"
              value={userStartDate}
              onChange={(e) => setUserStartDate(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <span className="text-gray-500">-</span>
            <input
              type="month"
              value={userEndDate}
              onChange={(e) => setUserEndDate(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Simple Chart Representation */}
        <div className="relative h-64 mt-6">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2 w-12">
            <span>70</span>
            <span>60</span>
            <span>50</span>
            <span>40</span>
            <span>30</span>
            <span>20</span>
            <span>10</span>
            <span>0</span>
          </div>

          {/* Chart bars container */}
          <div className="ml-12 pr-4 h-full flex items-end justify-between gap-1">
            {usersData.map((value, index) => {
              const maxValue = Math.max(...usersData);
              const height = (value / maxValue) * 100;
              const isHovered = hoveredUserIndex === index;
              return (
                <div 
                  key={index} 
                  className="flex-1 flex flex-col items-center justify-end h-full relative group"
                  onMouseEnter={() => setHoveredUserIndex(index)}
                  onMouseLeave={() => setHoveredUserIndex(null)}
                >
                  {/* Tooltip */}
                  {isHovered && (
                    <div className="absolute bottom-full mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded shadow-lg z-10 whitespace-nowrap">
                      {months[index]}: {value} người dùng
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
                    </div>
                  )}
                  <div
                    className={`w-full rounded-t transition-all cursor-pointer ${isHovered ? 'bg-green-700' : 'bg-green-600'}`}
                    style={{
                      height: `${height}%`,
                      minHeight: value > 0 ? "8px" : "0",
                    }}
                  />
                  <span className="text-xs text-gray-500 mt-1 transform -rotate-45 origin-left whitespace-nowrap">
                    {months[index].split("/")[0]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="absolute bottom-0 left-12 right-0 flex gap-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-green-600"></div>
              <span className="text-xs text-gray-600">Người dùng đăng ký mới</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
