"use client";

import ScrollReveal from "@/components/ScrollReveal";

export default function StudentDashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-200 p-8">

      {/* Title */}
      <h1 className="text-3xl font-bold mb-6">
        Student Dashboard
      </h1>

      {/* Progress cards */}
      <ScrollReveal>
        
       <div className="bg-white p-6 rounded-xl shadow">
  <h2 className="text-gray-500">CS Hours</h2>

  <p className="text-2xl font-bold text-blue-600">
    24 / 140
  </p>

  <div className="flex gap-2 mt-4">

    <div className="flex-1 bg-green-100 text-green-700 rounded-lg px-3 py-1 text-sm">
      Approved: 18
    </div>

    <div className="flex-1 bg-yellow-100 text-yellow-700 rounded-lg px-3 py-1 text-sm">
      Pending: 6
    </div>

  </div>
</div>

          <div className="bg-white p-6 rounded-xl shadow">
  <h2 className="text-gray-500">GP Certificates</h2>

  <p className="text-2xl font-bold text-blue-600">
    6
  </p>

  {/* small blocks */}
  <div className="flex gap-2 mt-4">

    <div className="flex-1 bg-green-100 text-green-700 rounded-lg px-3 py-1 text-sm">
      Approved: 4
    </div>

    <div className="flex-1 bg-yellow-100 text-yellow-700 rounded-lg px-3 py-1 text-sm">
      Pending: 2
    </div>

  </div>
</div>
      </ScrollReveal>


      {/* Buttons */}
      <ScrollReveal>
        <div className="flex gap-4 mt-8">

          <button className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition">
            Upload Certificate
          </button>

          <button className="border px-5 py-3 rounded-lg hover:bg-gray-200 transition">
            Submit NGO Work
          </button>

        </div>
      </ScrollReveal>


      {/* Event History */}
      <ScrollReveal>
        <div className="mt-10 bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-semibold mb-4">
            Event History
          </h2>

          <table className="w-full text-left">

            <thead>
              <tr className="text-gray-500 border-b">
                <th className="py-2">Event</th>
                <th>Hours</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-b">
                <td className="py-2">Cleanliness Drive</td>
                <td>4</td>
                <td className="text-green-600">Approved</td>
              </tr>

              <tr className="border-b">
                <td className="py-2">NGO Visit</td>
                <td>3</td>
                <td className="text-yellow-600">Pending</td>
              </tr>

            </tbody>

          </table>

        </div>
      </ScrollReveal>

    </main>
  );
}