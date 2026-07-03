type HistoryEvent = {
  eventId: number;
  title: string;
  club: string;
  date: string;
  type: string;
  csHours?: number;
};

export default function EventHistoryTable({
  events,
}: {
  events: HistoryEvent[];
}) {
  return (
  <div
    id="activity-history"
    className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden shadow-sm"
  >
      <div className="px-8 py-6 border-b">
        <h2 className="text-2xl font-bold">
          Event History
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
          </tr>
        </thead>

        <tbody>
          {events.map((event) => (
            <tr
              key={event.eventId}
              className="border-t hover:bg-slate-50 transition"
            >
              <td className="px-8 py-5 font-medium">
                {event.title}
              </td>

              <td className="px-8 py-5">
                {event.club}
              </td>

              <td className="px-8 py-5">
                {new Date(event.date).toLocaleDateString()}
              </td>

              <td className="px-8 py-5">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    event.type === "CS"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-purple-100 text-purple-600"
                  }`}
                >
                  {event.type}
                </span>
              </td>

              <td className="px-8 py-5">
                {event.type === "CS"
                  ? event.csHours
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}