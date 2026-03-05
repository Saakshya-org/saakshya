"use client";

import { useState, useEffect } from "react";
import {useRouter} from "next/navigation";

// Define a User type to represent the logged user data
type User = {
    id: number;
    name: string;
    email: string;
    role: string;
}

export default function LoginPage() {
    // State variables for form inputs and error message
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("STUDENT"); // Default role
    const[loggedUser, setLoggedUser] = useState<User | null>(null); // State to store logged user data

    const router = useRouter();

    // Check if user data exists in local storage on component mount
    useEffect(() => {
        const savedUser = localStorage.getItem("user");

        if (savedUser) {
            setLoggedUser(JSON.parse(savedUser)); // Set the logged user state if data exists
        }
    }, []);

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault(); // Prevent form submission

        const res = await fetch("/api/login", { // API endpoint for login
            method: "POST",
            headers: {
                "Content-Type": "application/json", // Set content type to JSON
            },
            body: JSON.stringify({ email, password, role }), // Send email, password, and role in the request body
        });

        const data = await res.json(); // Parse the response as JSON

        if (res.ok) {
            // Handle successful login (e.g., store token, redirect)
            localStorage.setItem("token", data.token); // Store the token in local storage
            localStorage.setItem("user", JSON.stringify(data.user)); // Store the user data in local storage

            setLoggedUser(data.user); // Update the logged user state

            // Redirect to the appropriate dashboard based on user role
            if (data.user.role === "STUDENT") {
                router.push("/dashboard/student");
            } else if (data.user.role === "CLUB") {
                router.push("/dashboard/club"); 
            } else if (data.user.role === "MENTOR") {
                router.push("/dashboard/mentor");
            }
        } else {
            // Handle login error (e.g., display error message)
            alert(data.error || "Login failed");
        }
    }

    return (
        <main style={{textAlign: "center", marginTop: "100px"}}>
            <h1> Login </h1>

            <form onSubmit={handleLogin}>
                <div>
                    <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div>
                    <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <div>
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="STUDENT">Student</option>
                        <option value="CLUB">Teacher</option>
                        <option value="MENTOR">Admin</option>
                    </select>
                </div>

                <button type="submit"> Login </button>
            </form>

            {loggedUser && (
                <div style={{ marginTop: "20px" }}>
                    <h2>Welcome, {loggedUser.name}!</h2>
                    <p>Role: {loggedUser.role}</p>
                </div>
             )
            }
        </main>

        
    );
}