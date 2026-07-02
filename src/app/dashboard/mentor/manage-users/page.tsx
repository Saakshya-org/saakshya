"use client";

import { useEffect, useMemo, useState } from "react";

type Role = "STUDENT" | "CLUB" | "MENTOR";

type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
  mentorId?: number | null;
  createdAt?: string;
  mentor?: {
    id: number;
    name: string;
    email: string;
  } | null;
  mentees?: {
    id: number;
    name: string;
    email: string;
  }[];
};

export default function ManageUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | Role>("ALL");
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [message, setMessage] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await fetch("/api/users", {
        method: "GET",
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Failed to fetch users");
        return;
      }

      setUsers(data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      setMessage("Something went wrong while fetching users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const students = users.filter((user) => user.role === "STUDENT");
  const mentors = users.filter((user) => user.role === "MENTOR");
  const clubs = users.filter((user) => user.role === "CLUB");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole = roleFilter === "ALL" || user.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const assignMentor = async (studentId: number, mentorId: number) => {
    try {
      setAssigning(true);
      setMessage("");

      const res = await fetch("/api/users/assign-mentor", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId,
          mentorId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Failed to assign mentor");
        return;
      }

      setMessage("Mentor assigned successfully");
      await fetchUsers();
    } catch (error) {
      console.error("Failed to assign mentor:", error);
      setMessage("Something went wrong while assigning mentor");
    } finally {
      setAssigning(false);
    }
  };

  if (loading) {
    return (
      <main style={{ padding: "32px" }}>
        <h1>User Management</h1>
        <p>Loading users...</p>
      </main>
    );
  }

  return (
    <main style={{ padding: "32px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
        User Management
      </h1>

      <p style={{ marginBottom: "24px", color: "#555" }}>
        View users, filter by role, and assign mentors to students.
      </p>

      {message && (
        <div
          style={{
            padding: "12px",
            marginBottom: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            background: "#f8f8f8",
          }}
        >
          {message}
        </div>
      )}

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            minWidth: "260px",
          }}
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as "ALL" | Role)}
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <option value="ALL">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="CLUB">Clubs</option>
          <option value="MENTOR">Mentors</option>
        </select>
      </div>

      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <SummaryCard label="Total Users" value={users.length} />
        <SummaryCard label="Students" value={students.length} />
        <SummaryCard label="Mentors" value={mentors.length} />
        <SummaryCard label="Clubs" value={clubs.length} />
      </div>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            border: "1px solid #ddd",
          }}
        >
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Role</th>
              <th style={thStyle}>Assigned Mentor</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  style={{ padding: "16px", textAlign: "center" }}
                >
                  No users found.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td style={tdStyle}>{user.id}</td>
                  <td style={tdStyle}>{user.name}</td>
                  <td style={tdStyle}>{user.email}</td>
                  <td style={tdStyle}>{user.role}</td>
                  <td style={tdStyle}>
                    {user.role === "STUDENT"
                      ? user.mentor?.name || "Not assigned"
                      : "-"}
                  </td>
                  <td style={tdStyle}>
                    {user.role === "STUDENT" ? (
                      <select
                        disabled={assigning || mentors.length === 0}
                        value={user.mentorId || ""}
                        onChange={(e) => {
                          const mentorId = Number(e.target.value);

                          if (!mentorId) return;

                          assignMentor(user.id, mentorId);
                        }}
                        style={{
                          padding: "8px",
                          border: "1px solid #ccc",
                          borderRadius: "6px",
                        }}
                      >
                        <option value="">Assign mentor</option>
                        {mentors.map((mentor) => (
                          <option key={mentor.id} value={mentor.id}>
                            {mentor.name}
                          </option>
                        ))}
                      </select>
                    ) : user.role === "MENTOR" ? (
                      <span>{user.mentees?.length || 0} mentees</span>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <div
      style={{
        padding: "16px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        minWidth: "160px",
        background: "#fafafa",
      }}
    >
      <p style={{ margin: 0, color: "#666" }}>{label}</p>
      <h2 style={{ margin: "8px 0 0" }}>{value}</h2>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: "12px",
  border: "1px solid #ddd",
  textAlign: "left",
};

const tdStyle: React.CSSProperties = {
  padding: "12px",
  border: "1px solid #ddd",
};