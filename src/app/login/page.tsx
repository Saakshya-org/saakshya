"use client";
import {useState} from "react";
export default function LoginPage(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[role,setRole]=useState("STUDENT");
    const[message,setMessage]=useState("");
    const [messageType, setMessageType] = useState("");
    const[loading,setLoading]=useState(false);

    const handleSubmit=async(e:React.FormEvent)=>{
        e.preventDefault();
        setLoading(true);

        const response=await fetch("/api/login",{
            method:"POST",
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify({
                email,password,role,}),
        });
        setLoading(false);
        const data=await response.json();
        if(response.ok)
        {
            setMessage("Login Successful");
            setMessageType("success");
        }
        else{
            setMessage("Login Failed");
            setMessageType("error");
        }
    }
    return (    
        <div className="min-h-screen bg-gray-200 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-[400px]">
                <a href="/" className="text-sm text-blue-600 hover:underline mb-4 inline-block">
                Back to Home</a>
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
                        disabled={loading}
                        className="w-full mt-6 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition">
                            {loading ? "Signing In...": "Sign In"}
                        </button>
                </form>
                {message && (
                    <p className={`mt-4 text-center text-sm font-medium ${
                    messageType === "success"
                    ? "text-green-600"
                    : "text-red-600"}`}
                    >
                        {message}
                    </p>
                )}
            </div>
            
        </div>
    );
}