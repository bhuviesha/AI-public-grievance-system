export default function StatsSection() {

  const stats = [
    { label: "Total Complaints Registered", value: "12,540" },
    { label: "Complaints Successfully Resolved", value: "10,210" },
    { label: "Cases Currently Under Review", value: "1,340" },
    { label: "Government Departments Integrated", value: "24" }
  ]

  return (
    <section className="bg-blue-800 text-white py-20">

      <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto text-center">

        {stats.map((stat, i) => (
          <div key={i}>

            <div className="text-4xl font-bold">
              {stat.value}
            </div>

            <p className="text-blue-100 mt-2 text-sm">
              {stat.label}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}