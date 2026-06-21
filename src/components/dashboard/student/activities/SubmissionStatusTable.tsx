//this one is currently hard coded, will be replaced by actual data from backend once the API is ready
type Submission = {
  eventName: string;
  club: string;
  date: string;
  type: string;
  csHours?: number;
  status: "APPROVED" | "REJECTED" | "PENDING";
};

export default function SubmissionStatusTable({
  submissions,
}: {
  submissions: Submission[];
}) {
 return (
  <div
    id="pending-approvals"
    className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden shadow-sm"
  >
      <div className="px-8 py-6 border-b">
        <h2 className="text-2xl font-bold">
          Submission Status
        </h2>
      </div>

      <table className="w-full">
        <thead className="bg-slate-50">
          <tr>
            <th className="text-left px-8 py-5">Event Name</th>
            <th className="text-left px-8 py-5">Club</th>
            <th className="text-left px-8 py-5">Date</th>
            <th className="text-left px-8 py-5">Type</th>
            <th className="text-left px-8 py-5">CS Hours</th>
            <th className="text-left px-8 py-5">Status</th>
          </tr>
        </thead>

        <tbody>
          {submissions.map((item, index) => (
            <tr key={index} className="border-t hover:bg-slate-50">
              <td className="px-8 py-5">{item.eventName}</td>
              <td className="px-8 py-5">{item.club}</td>
              <td className="px-8 py-5">{item.date}</td>
              <td className="px-8 py-5">{item.type}</td>
              <td className="px-8 py-5">
                {item.type === "CS" ? item.csHours : "—"}
              </td>

              <td className="px-8 py-5">
                {item.status === "APPROVED" && (
                  <span className="text-green-600 font-medium">
                    ✓ Approved
                  </span>
                )}

                {item.status === "REJECTED" && (
                  <span className="text-red-600 font-medium">
                    ✕ Rejected
                  </span>
                )}

                {item.status === "PENDING" && (
                  <span className="text-amber-600 font-medium">
                    ⚠ Awaiting Approval
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}