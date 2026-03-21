import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <h1 className="text-lg font-bold">Saakshya</h1>

        <Link href="/login">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Login
          </button>
        </Link>
      </nav>

      
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 max-w-6xl mx-auto">
       
        <div className="max-w-xl">
        
          <div className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm mb-6 w-fit">
            Trusted by Universities Across India
          </div>

          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
            Centralized University <br />
            <span className="text-blue-600">Service Tracking</span>
          </h1>

          
          <p className="text-gray-600 mt-6">
            Track, manage, and participate in university events seamlessly.
          </p>

         
          <div className="flex gap-4 mt-8">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Get Started →
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>

      
        <div className="mt-10 md:mt-0">
          <Image
            src="/logo.png" 
            alt="Saakshya Logo"
            width={400}
            height={400}
            className="rounded-xl"
          />
        </div>
      </section>

      
      <section className="px-8 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">
          Role-Based Access
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
          <div className="p-6 rounded-xl shadow bg-gray-50">
            <h3 className="font-bold text-lg mb-2">Student</h3>
            <p className="text-gray-600 mb-4">
              Track your CS hours and manage your progress easily.
            </p>
            <Link href="/login">
              <span className="text-blue-600 cursor-pointer">
                Login as Student →
              </span>
            </Link>
          </div>

        
          <div className="p-6 rounded-xl shadow bg-gray-50">
            <h3 className="font-bold text-lg mb-2">Club / Organization</h3>
            <p className="text-gray-600 mb-4">
              Create and manage events and track participation.
            </p>
            <Link href="/login">
              <span className="text-blue-600 cursor-pointer">
                Login as Club →
              </span>
            </Link>
          </div>

        
          <div className="p-6 rounded-xl shadow bg-gray-50">
            <h3 className="font-bold text-lg mb-2">Mentor / Faculty</h3>
            <p className="text-gray-600 mb-4">
              Review student progress and approve certificates.
            </p>
            <Link href="/login">
              <span className="text-blue-600 cursor-pointer">
                Login as Mentor →
              </span>
            </Link>
          </div>
        </div>
      </section>

     
      <footer className="text-center py-6 text-gray-500">
        © 2026 Saakshya. All rights reserved.
      </footer>
    </main>
  );
}
