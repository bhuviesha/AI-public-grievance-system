export default function CategoriesSection() {

  const categories = [
    { icon: "🛣️", name: "Road & Infrastructure" },
    { icon: "🚰", name: "Water Supply" },
    { icon: "⚡", name: "Electricity Issues" },
    { icon: "🧹", name: "Public Sanitation" },
    { icon: "🚌", name: "Transport Services" },
    { icon: "💡", name: "Street Lighting" },
    { icon: "🌧️", name: "Drainage Problems" },
    { icon: "🏢", name: "Municipal Services" }
  ];

  return (
    <section className="py-16 bg-gray-100">

      <h2 className="text-3xl font-bold text-center text-blue-900">
        Complaint Categories
      </h2>

      <div className="w-20 h-1 bg-blue-700 mx-auto mt-3 mb-10"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 px-6">

        {categories.map((cat, i) => (

          <div
            key={i}
            className="bg-white border border-gray-200 rounded-lg p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition"
          >

            <div className="text-4xl mb-3">
              {cat.icon}
            </div>

            <p className="text-gray-700 font-medium">
              {cat.name}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}