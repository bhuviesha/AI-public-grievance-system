import { Complaint } from "@/types"
import { getStatusColor } from "@/utils/helpers"

interface Props {
  complaints: Complaint[]
}

export default function ComplaintTable({ complaints }: Props) {
  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h2 className="text-xl font-semibold mb-4">
        Complaints
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">ID</th>
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((complaint) => (
              <tr key={complaint.id} className="border-t">

                <td className="p-3">{complaint.id}</td>

                <td className="p-3">{complaint.title}</td>

                <td className="p-3">{complaint.category}</td>

                <td className="p-3">

                  <span
                    className={`px-2 py-1 text-sm rounded ${getStatusColor(
                      complaint.status
                    )}`}
                  >
                    {complaint.status}
                  </span>

                </td>

                <td className="p-3">{complaint.date}</td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  )
}