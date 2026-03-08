"use client";
export default function LoginPage(){
    return (    
        <div className="min-h-screen bg-gray-200 flex items-center justify-center">
            <div className="bg-white p-8 rounded-xl shadow-md w-[400px]">
                <h1 className="text-2xl font-bold text-center">
                    Welcome Back
                </h1>
                <p className="text-gray-500 text-center mt-2">
                    Sign in to your SAAKSHYA account
                </p>
                <form className="mt-6">
                    <label className="block text-sm font-medium">
                        Email Address
                    </label>
                    <input
                        type="email"
                        placeholder="you@university.edu"
                        className="w-full mt-1 p-2 border rounded-lg"
                        />
                    <label className="block text-sm font-medium mt-4">
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="******"
                        className="w-full mt-1 p-2 border rounded-lg"
                        />
                    <label className="block text-sm font-medium mt-4">
                        Role
                    </label>
                    <select className="w=full mt-1 p-2 border rounded-lg">
                        <option>Student</option>
                        <option>Mentor</option>
                        <option>Club</option>
                    </select>
                    <button
                        type="submit"
                        className="w-full mt-6 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition">
                            Sign In
                        </button>
                </form>
            </div>
            
        </div>
    );
}