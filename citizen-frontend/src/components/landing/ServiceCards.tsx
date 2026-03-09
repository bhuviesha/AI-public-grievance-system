export default function ServiceCards() {

const services = [
  {
    icon: "📝",
    title: "Submit Complaint",
    desc: "Register grievances related to public services, infrastructure, or administrative issues."
  },
  {
    icon: "🔍",
    title: "Track Complaint",
    desc: "Track the current status of your complaint and view updates from the responsible department."
  },
  {
    icon: "🏛️",
    title: "Department Handling",
    desc: "Complaints are automatically routed to the appropriate government department."
  }
];

  return (
    <section className="py-16 bg-white">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {services.map((s) => (

          <div
            key={s.title}
            className="bg-white border border-gray-200 border-t-4 border-t-blue-700 p-6 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition"
          >

            <div className="text-4xl mb-4">
              {s.icon}
            </div>

            <h3 className="text-xl font-semibold mb-2 text-blue-900">
              {s.title}
            </h3>

            <p className="text-gray-600 text-sm">
              {s.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}