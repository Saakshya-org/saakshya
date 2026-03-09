"use client";
import {useState} from "react";
export default function LoginPage(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[role,setRole]=useState("STUDENT");
    const[message,setMessage]=useState("");

    const handleSubmit=async(e:React.FormEvent)=>{
        e.preventDefault();

        const response=await fetch("/api/login",{
            method:"POST",
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify({
                email,password,role,}),
        });
        if(response.ok)
        {
            setMessage("Login Successful");
        }
        else{
            setMessage("Login Failed");
        }
    }
    return (    
        <div className="min-h-screen bg-gray-200 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-[400px]">
                <h1 className="text-2xl font-bold text-center">
                    Welcome Back
                </h1>
                <p className="text-gray-500 text-center mt-2">
                    Sign in to your SAAKSHYA account
                </p>
                <form className="mt-6" onSubmit={handleSubmit}>
                    <label className="block text-sm font-medium">
                        Email Address
                    </label>
                    <input
                        type="email"
                        placeholder="you@university.edu"
                        className="w-full mt-1 p-2 border rounded-lg"
                        value={email}
                        onChange={(e)=> setEmail(e.target.value)}
                        />
                    <label className="block text-sm font-medium mt-4">
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="******"
                        className="w-full mt-1 p-2 border rounded-lg"
                        value={password}
                        onChange={(e)=> setPassword(e.target.value)}
                        />
                    <label className="block text-sm font-medium mt-4">
                        Role
                    </label>
                    <select className="w-full mt-1 p-2 border rounded-lg"
                            value={role}
                            onChange={(e)=> setRole(e.target.value)}
                            >
                        <option value="STUDENT">Student</option>
                        <option value="MENTOR">Mentor</option>
                        <option value= "CLUB">Club</option>
                    </select>
                    <button
                        type="submit"
                        className="w-full mt-6 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition">
                            Sign In
                        </button>
                </form>
                {message && (
                    <p className="mt-4 text-center text-sm text-red-500">
                        {message}
                    </p>
                )}
            </div>
            
        </div>
    );
}