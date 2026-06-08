/*"use client";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 relative overflow-hidden">
      <nav className="flex items-center justify-between px-8 py-4 max-w-6xl mx-auto">
        <h1 className="text-lg font-bold">SAAKSHYA</h1>
        <div className="hidden md:flex gap-8 text-gray-600">
          <p className="cursor-pointer hover:text-black">
            <a href="#about">About</a>
          </p>
          <p className="cursor-pointer hover:text-black">
            <a href="#features">Features</a>
          </p>
          <p className="cursor-pointer hover:text-black">
            <a href="#contact">Contact</a>
          </p>
        </div>
        <Link href="/login">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Login
          </button>
        </Link>
      </nav>
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 max-w-6xl mx-auto">
        <div className="max-w-xl w-full">
          <div className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm mb-6 w-fit">
            UNIVERSITY SERVICE PLATFORM
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
            Track Every Hour.
            <br />
            <span className="text-blue-600">Verify Every Certificate.</span>
          </h1>
          <p className="text-gray-600 mt-6">
            SAAKSHYA gives universities a single source of truth for Community
            Service hours and General Proficiency certificates.
          </p>
          <ul className="mt-6 space-y-2 text-gray-600">
            <li>✔ Role-based dashboards for students, clubs & faculty</li>
            <li>✔ Real-time certificate verification</li>
            <li>✔ Institution-verified accounts</li>
          </ul>
          <div className="flex gap-4 mt-8">
            <Link href="/login">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Access Portal →
              </button>
            </Link>

            <a href="#features">
              <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-200 transition">
                See How It Works
              </button>
            </a>
          </div>
        </div>
        <div className="w-full flex justify-center md:justify-end mt-10 md:mt-0 mix-blend-multiply">
          <Image src="/logo.png" alt="Saakshya" width={400} height={400} />
        </div>
      </section>

      <ScrollReveal>
        <section id="about">
          <p className="text-center text-blue-600 text-sm font-semibold tracking-wide">
            WHO IT’S FOR
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-center mt-4">
            One Platform, <span className="text-blue-600">Three Roles</span>
          </h2>
          <p className="text-gray-600 text-center mt-4 max-w-2xl mx-auto">
            Tailored dashboards and workflows for every stakeholder in your
            university.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-blue-600 text-2xl mb-4">🎓</div>

              <h3 className="text-lg font-bold">Student</h3>

              <p className="text-gray-600 mt-2 text-sm">
                Track your CS hours, upload certificates, and monitor graduation
                requirements in real time.
              </p>

              <Link href="/login?>role=STUDENT">
                <p className="text-blue-600 mt-4 cursor-pointer hover:text-blue-800">
                  Login as Student →
                </p>
              </Link>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-blue-600 text-2xl mb-4">🎓</div>

              <h3 className="text-lg font-bold">Club / Organization</h3>

              <p className="text-gray-600 mt-2 text-sm">
                Create events, record attendance, and issue verified service
                hours automatically.
              </p>

              <Link href="/login?>role=CLUB">
                <p className="text-blue-600 mt-4 cursor-pointer hover:text-blue-800">
                  Login as Club →
                </p>
              </Link>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <div className="text-blue-600 text-2xl mb-4">🎓</div>

              <h3 className="text-lg font-bold">Mentor</h3>

              <p className="text-gray-600 mt-2 text-sm">
                Review submissions, approve certificates, and access analytics
                from one dashboard.
              </p>

              <Link href="/login?>role=MENTOR">
                <p className="text-blue-600 mt-4 cursor-pointer hover:text-blue-800">
                  Login as Mentor →
                </p>
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section id="features" className="py-20 px-8 ">
          <div className="max-w-6xl mx-auto">
            <p className="text-blue-600 text-xl font-semibold tracking-wide">
              CAPABILITIES
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              Everything You Need to{" "}
              <span className="text-blue-600">Manage Service Tracking</span>
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl">
              A purpose-built toolkit for transparent, accountable university
              operations.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                <div className="text-blue-600 text-xl mb-4">📅</div>

                <h3 className="font-semibold text-lg">Event Management</h3>

                <p className="text-gray-600 text-sm mt-2">
                  Create, schedule, and manage community service events with
                  automated attendance tracking.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                <div className="text-blue-600 text-xl mb-4">📄</div>

                <h3 className="font-semibold text-lg">
                  Certificate Verification
                </h3>

                <p className="text-gray-600 text-sm mt-2">
                  Upload documents for mentor review. Approvals and revisions
                  tracked end-to-end.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                <div className="text-blue-600 text-xl mb-4">📊</div>

                <h3 className="font-semibold text-lg">Role-Based Dashboards</h3>

                <p className="text-gray-600 text-sm mt-2">
                  Personalized views for students, clubs, and faculty — every
                  role sees what matters.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                <div className="text-blue-600 text-xl mb-4">📈</div>

                <h3 className="font-semibold text-lg">CS & GP Progress</h3>

                <p className="text-gray-600 text-sm mt-2">
                  Visual progress tracking toward graduation requirements,
                  always up to date.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                <div className="text-blue-600 text-xl mb-4">🛡️</div>

                <h3 className="font-semibold text-lg">Institution Verified</h3>

                <p className="text-gray-600 text-sm mt-2">
                  Only verified educational accounts can access the platform. No
                  anonymous submissions.
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition">
                <div className="text-blue-600 text-xl mb-4">⏱️</div>

                <h3 className="font-semibold text-lg">Real-Time Pipeline</h3>

                <p className="text-gray-600 text-sm mt-2">
                  Instant notifications when certificates are reviewed or
                  service hours approved.
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <footer
  id="contact"
  className="border-t py-10 px-8 backdrop-blur-md bg-white/10 dark:bg-white/5"
>
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">

    {/* LEFT *//*}
    <div>
      <h2 className="text-xl font-bold">SAAKSHYA</h2>
      <p className="text-gray-600 mt-2 max-w-sm">
        Empowering universities with transparent, role-based tracking
        for community service and academic growth.
      </p>
    </div>

    {/* RIGHT SIDE *//*}
    <div className="ml-auto flex flex-col items-end gap-4 text-gray-600">

      <div className="flex flex-col gap-2 items-end">
        <div>
          <h3 className="font-semibold mb-2">
            Contact No: 987654321
          </h3>
        </div>

        <div>
          <h3 className="font-semibold mb-2">
            Email: saakshya@gmail.com
          </h3>
        </div>
      </div>

      <div className="text-gray-500 text-sm">
        © 2026 SAAKSHYA. All rights reserved.
      </div>

    </div>

  </div>
</footer>
      </ScrollReveal>
    </main>
  );
}*/
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import RolesSection from "@/components/home/RolesSection";
import WorkflowSection from "@/components/home/WorkflowSection";
import FeatureSection from "@/components/home/FeatureSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <RolesSection />
      <WorkflowSection />
      <FeatureSection />
      <Footer />
    </>
  );
}
