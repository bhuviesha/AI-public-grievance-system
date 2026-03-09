import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white border-b">

      {/* Top Government Bar */}
      <div className="bg-blue-900 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-6 flex justify-between">
          <span>Government Public Service Portal</span>
          <span>Transparent • Citizen-Centric • Digital Governance</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <Image
            src="/images/emblem.png"
            alt="Government Emblem"
            width={50}
            height={50}
          />

          <div>
            <h1 className="font-bold text-lg text-blue-900">
              Public Grievance Portal
            </h1>

            <p className="text-sm text-gray-500">
              Digital Platform for Citizen Complaints
            </p>
          </div>

        </div>

        <nav className="flex gap-8 text-gray-700 font-medium">

          <Link href="/">Home</Link>
          <Link href="/submit-complaint">Submit Complaint</Link>
          <Link href="/track">Track Status</Link>
          <Link href="/departments">Departments</Link>
          <Link href="/login">Login</Link>

        </nav>

      </div>

      {/* Tricolor Strip */}
      <div className="flex h-1 w-full">
        <div className="bg-orange-500 w-1/3"></div>
        <div className="bg-white w-1/3"></div>
        <div className="bg-green-600 w-1/3"></div>
      </div>

    </header>
  );
}