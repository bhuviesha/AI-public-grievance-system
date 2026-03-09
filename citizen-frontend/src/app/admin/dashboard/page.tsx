"use client";

export default function AdminDashboard() {
  const complaints = [
    {
      id: "CMP001",
      title: "Water leakage near main road",
      category: "Water Supply",
      status: "Submitted",
      officer: "Not Assigned",
    },
    {
      id: "CMP002",
      title: "Garbage not collected",
      category: "Waste",
      status: "In Progress",
      officer: "Officer Kumar",
    },
    {
      id: "CMP003",
      title: "Streetlight not working",
      category: "Electricity",
      status: "Resolved",
      officer: "Officer Ravi",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">

      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <h1 className="text-3xl font-bold text-blue-900 mb-8">
          Admin Dashboard
        </h1>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-gray-600">Total Complaints</h3>
            <p className="text-3xl font-bold text-blue-900">3</p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-gray-600">Pending Complaints</h3>
            <p className="text-3xl font-bold text-orange-500">1</p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-gray-600">Resolved Complaints</h3>
            <p className="text-3xl font-bold text-green-600">1</p>
          </div>

        </div>

        {/* Complaints Table */}
        <div className="bg-white shadow rounded-xl p-6">

          <h2 className="text-xl font-semibold mb-4">
            Complaint Management
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full border-collapse">

              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3">Complaint ID</th>
                  <th className="p-3">Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Officer</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>

              <tbody>

                {complaints.map((complaint) => (
                  <tr key={complaint.id} className="border-t">

                    <td className="p-3">{complaint.id}</td>

                    <td className="p-3">{complaint.title}</td>

                    <td className="p-3">{complaint.category}</td>

                    <td className="p-3">{complaint.status}</td>

                    <td className="p-3">{complaint.officer}</td>

                    <td className="p-3">
                      <button className="bg-blue-900 text-white px-3 py-1 rounded hover:bg-blue-800">
                        Assign
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}