export default function FeaturesSection() {

  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Assignment",
      desc: "Complaints are automatically categorized and routed to the appropriate government department."
    },
    {
      icon: "📊",
      title: "Real-Time Tracking",
      desc: "Citizens can monitor the status of their complaints anytime through the online dashboard."
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      desc: "All complaint data is securely stored and protected to ensure privacy and confidentiality."
    },
    {
      icon: "📱",
      title: "Responsive Portal",
      desc: "Access the grievance portal seamlessly from mobile phones, tablets, or desktop devices."
    }
  ];

  return (
    <section className="py-16 bg-gray-100">

      <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
        Portal Features
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-6">

        {features.map((f) => (

          <div
            key={f.title}
            className="bg-white border border-gray-200 p-6 rounded-lg text-center shadow-sm hover:shadow-md transition"
          >

            <div className="text-4xl mb-4">
              {f.icon}
            </div>

            <h3 className="font-semibold text-lg mb-2">
              {f.title}
            </h3>

            <p className="text-gray-600 text-sm">
              {f.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}