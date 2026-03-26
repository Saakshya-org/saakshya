"use client";

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-white border-r p-4 flex flex-col">
      {/* Logo / Title */}
      <h1 className="text-xl font-bold mb-8">Saakshya</h1>

      {/* Menu */}
      <nav className="flex flex-col gap-2">
        <div className="p-2 rounded-md hover:bg-gray-100 cursor-pointer">
          Dashboard
        </div>
        <div className="p-2 rounded-md hover:bg-gray-100 cursor-pointer">
          My Events
        </div>
        <div className="p-2 rounded-md hover:bg-gray-100 cursor-pointer">
          Certificates
        </div>
        <div className="p-2 rounded-md hover:bg-gray-100 cursor-pointer">
          Profile
        </div>
      </nav>
    </div>
  );
}
