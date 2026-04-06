"use client";

import { useEffect, useState } from "react";
import {
  Clock,
  Award,
  Calendar,
  FileCheck,
  ArrowUpRight,
  BookOpen,
  Upload,
} from "lucide-react";

export default function StudentDashboard() {
  const [totalCS, setTotalCS] = useState(0);

  useEffect(() => {
    async function fetchCS() {
      const token = localStorage.getItem("token");

      const res = await fetch("/api/student/cs-hours", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setTotalCS(data.totalCS);
      }
    }

    fetchCS();
  }, []);

  return (
    <div className="space-y-6">
      {/* 🔹 TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-5 shadow-sm border">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-600 text-sm">CS Hours Completed</h3>
            <Clock className="text-blue-600" size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-2">{totalCS}</h2>
          <p className="text-sm text-gray-500">of 100 required</p>
          <p className="text-green-600 text-sm mt-1">↑ 12% from last month</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-600 text-sm">GP Certificates</h3>
            <Award className="text-purple-600" size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-2">4</h2>
          <p className="text-sm text-gray-500">of 10 required</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-600 text-sm">Events Attended</h3>
            <Calendar className="text-gray-600" size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-2">12</h2>
          <p className="text-sm text-gray-500">This semester</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border">
          <div className="flex justify-between items-center">
            <h3 className="text-gray-600 text-sm">Pending Reviews</h3>
            <FileCheck className="text-gray-600" size={20} />
          </div>
          <h2 className="text-2xl font-bold mt-2">2</h2>
          <p className="text-sm text-gray-500">Awaiting approval</p>
        </div>
      </div>

      {/* 🔹 MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          {/* CS HOURS PROGRESS */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-semibold">CS Hours Progress</h3>
                <p className="text-sm text-gray-500">Community Service</p>
              </div>
              <ArrowUpRight className="text-blue-600" />
            </div>

            <div className="flex justify-center my-6">
              <div className="relative w-32 h-32">
                <div className="absolute inset-0 rounded-full border-[10px] border-gray-200"></div>
                <div className="absolute inset-0 rounded-full border-[10px] border-blue-600 border-t-transparent rotate-[230deg]"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold">65%</span>
                  <span className="text-sm text-gray-500">Complete</span>
                </div>
              </div>
            </div>

            <div className="border-t pt-4 text-sm">
              <div className="flex justify-between">
                <span>Completed</span>
                <span>65 / 100 hours</span>
              </div>
              <div className="flex justify-between mt-2">
                <span>Remaining</span>
                <span>35 hours</span>
              </div>
            </div>
          </div>

          {/* GP CERTIFICATES */}
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-semibold">GP Certificates</h3>
                <p className="text-sm text-gray-500">General Proficiency</p>
              </div>
              <BookOpen className="text-purple-600" />
            </div>

            <div className="flex justify-center my-6">
              <div className="relative w-32 h-32">
                <div className="absolute inset-0 rounded-full border-[10px] border-gray-200"></div>
                <div className="absolute inset-0 rounded-full border-[10px] border-purple-600 border-t-transparent rotate-[140deg]"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold">40%</span>
                  <span className="text-sm text-gray-500">Complete</span>
                </div>
              </div>
            </div>

            <div className="border-t pt-4 text-sm">
              <div className="flex justify-between">
                <span>Verified</span>
                <span>4 / 10 certificates</span>
              </div>
              <div className="flex justify-between mt-2">
                <span>Pending</span>
                <span>2 certificates</span>
              </div>
            </div>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-5 border-b">
              <h3 className="font-semibold">Recent Activity</h3>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Certificate Submitted</p>
                  <p className="text-sm text-gray-500">
                    NSS Camp Volunteer Certificate uploaded
                  </p>
                  <p className="text-xs text-gray-400">2 hours ago</p>
                </div>
                <span className="text-yellow-600 bg-yellow-100 px-3 py-1 rounded-full text-xs">
                  Pending
                </span>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Event Attended</p>
                  <p className="text-sm text-gray-500">
                    Blood Donation Drive - Red Cross Society
                  </p>
                  <p className="text-xs text-gray-400">1 day ago</p>
                </div>
                <span className="text-green-600 bg-green-100 px-3 py-1 rounded-full text-xs">
                  Approved
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          {/* QUICK ACTIONS */}
          <div className="bg-white rounded-xl p-5 shadow-sm border">
            <h3 className="font-semibold mb-4">Quick Actions</h3>

            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg flex items-center justify-center gap-2">
                <Upload size={18} />
                Upload Certificate
              </button>

              <button className="w-full border py-2 rounded-lg flex items-center justify-center gap-2">
                <Calendar size={18} />
                Browse Events
              </button>

              <button className="w-full border py-2 rounded-lg flex items-center justify-center gap-2">
                <ArrowUpRight size={18} />
                View Full Progress
              </button>
            </div>
          </div>

          {/* UPCOMING EVENTS */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-5 border-b">
              <h3 className="font-semibold">Upcoming Events</h3>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Campus Cleanup Drive</p>
                  <p className="text-sm text-gray-500">Jan 5, 2025</p>
                </div>
                <span className="text-blue-600 text-sm">+3 hrs</span>
              </div>

              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Teaching at Govt. School</p>
                  <p className="text-sm text-gray-500">Jan 8, 2025</p>
                </div>
                <span className="text-blue-600 text-sm">+4 hrs</span>
              </div>

              <div className="flex justify-between">
                <div>
                  <p className="font-medium">Health Awareness Camp</p>
                  <p className="text-sm text-gray-500">Jan 12, 2025</p>
                </div>
                <span className="text-blue-600 text-sm">+5 hrs</span>
              </div>

              <div className="text-center text-blue-600 text-sm cursor-pointer">
                View All Events
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
