"use client";

import { useRouter } from 'next/navigation';

export default function ClubDashboard() {

    const router = useRouter();

  return (
    <main style={{ textAlign: 'center', padding: '80px' }}>
        <h1>Club Dashboard</h1>

        <div style={{ marginTop: '40px' }}>
            <button
                onClick={() => router.push('/dashboard/club/post-event')}
                style={{ marginRight: "20px" }}
            > 
            Post Event 
            </button>

            <button
                onClick={() => router.push('/dashboard/club/event')}
                style={{ marginRight: "20px" }}
            >
            View My Events
            </button>

            <button
                onClick={() => router.push('/dashboard/club/attendance')}
            >
            Mark Attendance
            </button>

        </div>
    </main>
  );
}