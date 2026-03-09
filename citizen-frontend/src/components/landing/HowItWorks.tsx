export default function HowItWorks() {

  const steps = [
    "Citizen submits complaint through portal",
    "Complaint categorized and assigned to department",
    "Government officer reviews the issue",
    "Resolution update provided to citizen"
  ];

  return (
    <section className="py-16 bg-white text-center">

      <h2 className="text-3xl font-bold text-blue-900 mb-12">
        Complaint Resolution Process
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-6">

        {steps.map((step, i) => (

          <div key={i} className="flex flex-col items-center">

            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-800 text-white text-xl font-bold mb-4">
              {i + 1}
            </div>

            <p className="text-gray-600 text-sm text-center">
              {step}
            </p>

          </div>

        ))}

      </div>
    </section>
  );
}