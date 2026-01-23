"use client";

import { useState } from "react";

export default function AdminDashboard() {
  const [viewStartDate, setViewStartDate] = useState("2026-01");
  const [viewEndDate, setViewEndDate] = useState("2026-12");
  const [userStartDate, setUserStartDate] = useState("2026-01");
  const [userEndDate, setUserEndDate] = useState("2026-12");

  // Mock data
  const stats = [
    { label: "Tổng số người dùng", value: "12" },
    { label: "Tổng lượt đặt chỗ", value: "23" },
    { label: "Tổng số tour", value: "23" },
    { label: "Tổng số xe", value: "8" },
    { label: "Tổng số bài viết", value: "8" },
  ];

  // Mock chart data - simplified version
  const months = ["1/2026", "2/2026", "3/2026", "4/2026", "5/2026", "6/2026", "7/2026", "8/2026", "9/2026", "10/2026", "11/2026", "12/2026"];
  const viewsData = [240000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

  return (
    <div className="space-y-6">
      {/* Title */}
      <h2 className="text-3xl font-bold text-[#1e3a5f]">Tổng quan</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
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

      {/* Views Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Lượt xem từ {viewStartDate} - {viewEndDate}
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
          <div className="absolute inset-0 flex items-end justify-between px-4">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500 pr-2">
              <span>240,000</span>
              <span>180,000</span>
              <span>120,000</span>
              <span>60,000</span>
              <span>0</span>
            </div>

            {/* Chart bars */}
            <div className="flex-1 ml-8 flex items-end justify-between">
              {viewsData.map((value, index) => {
                const height = (value / 240000) * 100;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center mr-1">
                    <div
                      className="w-full bg-red-600 rounded-t transition-all"
                      style={{
                        height: `${height}%`,
                        minHeight: value > 0 ? "4px" : "0",
                      }}
                    />
                    <span className="text-xs text-gray-500 mt-1 transform -rotate-45 origin-left whitespace-nowrap">
                      {months[index].split("/")[0]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="absolute bottom-0 left-8 right-0 flex gap-4 mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-red-600"></div>
              <span className="text-xs text-gray-600">Tổng lượt xem</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-blue-400"></div>
              <span className="text-xs text-gray-600">Lượt xem blog</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-green-400"></div>
              <span className="text-xs text-gray-600">Lượt xem tour</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-yellow-400"></div>
              <span className="text-xs text-gray-600">Lượt xem xe</span>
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

        {/* Placeholder for user chart */}
        <div className="h-64 flex items-center justify-center text-gray-400">
          <p>Biểu đồ người dùng đăng ký mới</p>
        </div>
      </div>
    </div>
  );
}
