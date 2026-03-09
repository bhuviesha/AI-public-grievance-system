import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div>

          <h1 className="text-5xl font-bold mb-6">
            Public Grievance Redressal Portal
          </h1>

          <p className="text-lg text-blue-100 mb-8 leading-relaxed">
            A centralized digital platform that empowers citizens to
            report public service issues, track complaint progress,
            and ensure timely resolution by responsible departments.
          </p>

          <div className="flex gap-4">

            <Link
              href="/submit-complaint"
              className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
            >
              Submit Complaint
            </Link>

            <Link
              href="/track"
              className="border border-white px-6 py-3 rounded-lg hover:bg-blue-800"
            >
              Track Status
            </Link>

          </div>

        </div>

        <div className="flex justify-center">

          <Image
            src="/images/emblem.png"
            alt="Government Emblem"
            width={200}
            height={200}
          />

        </div>

      </div>

    </section>
  );
}