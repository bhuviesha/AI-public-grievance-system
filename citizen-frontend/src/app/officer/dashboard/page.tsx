"use client"

import { useEffect, useState } from "react"
import {
  getOfficerComplaints,
  updateComplaintStatus,
} from "@/services/api"
import { Complaint } from "@/types"

export default function OfficerDashboard() {

  const [complaints, setComplaints] = useState<Complaint[]>([])

  const officerId = "OFF123"

  const loadComplaints = async () => {

    const data = await getOfficerComplaints(officerId)

    setComplaints(data)

  }

  useEffect(() => {
    loadComplaints()
  }, [])

  const handleStatusChange = async (
    id: string,
    status: string
  ) => {

    await updateComplaintStatus(id, status)

    loadComplaints()

  }

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Officer Dashboard
      </h1>

      {complaints.map((c) => (

        <div
          key={c._id}
          className="bg-white p-6 rounded shadow mb-4"
        >

          <h2 className="text-xl font-semibold">
            {c.title}
          </h2>

          <p className="text-gray-600 mb-3">
            {c.description}
          </p>

          <select
            className="border p-2 rounded"
            value={c.status}
            onChange={(e) =>
              handleStatusChange(c._id, e.target.value)
            }
          >

            <option>Submitted</option>
            <option>Assigned</option>
            <option>In Progress</option>
            <option>Reviewing</option>
            <option>Resolved</option>

          </select>

        </div>

      ))}

    </div>

  )
}