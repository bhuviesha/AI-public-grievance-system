import { Complaint } from "@/types"
import { getStatusColor } from "@/utils/helpers"

interface Props {
  complaint: Complaint
}

export default function ComplaintCard({ complaint }: Props) {
  return (
    <div className="bg-white shadow rounded-lg p-4 border">

      <h3 className="text-lg font-semibold">
        {complaint.title}
      </h3>

      <p className="text-sm text-gray-600 mt-1">
        {complaint.location}
      </p>

      <p className="text-sm mt-2">
        Category: {complaint.category}
      </p>

      <span
        className={`inline-block mt-3 px-2 py-1 text-xs rounded ${getStatusColor(
          complaint.status
        )}`}
      >
        {complaint.status}
      </span>

    </div>
  )
}