type EventSchedule = {
    date: Date;
    startTime: string;
    endTime: string;
};

export function isScheduleActive(
    schedules: EventSchedule[],
    now = new Date(),
) {
    return schedules.some((schedule) => {
    // PostgreSQL DATE values are represented as UTC dates.
    const year = schedule.date.getUTCFullYear();
    const month = String(schedule.date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(schedule.date.getUTCDate()).padStart(2, "0");

    // Interpret schedule times as Indian Standard Time.
    const start = new Date(
        `${year}-${month}-${day}T${schedule.startTime}:00+05:30`,
    );

    const end = new Date(
        `${year}-${month}-${day}T${schedule.endTime}:00+05:30`,
    );

    return now >= start && now <= end;
    });
}